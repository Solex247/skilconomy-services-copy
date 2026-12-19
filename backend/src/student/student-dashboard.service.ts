import { HttpStatus, Injectable, StreamableFile } from '@nestjs/common';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { Paginated } from '../common/dto/paginated.js';
import type { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { AppException } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import type { Prisma } from '../generated/prisma/client.js';
import { EnrollmentStatus, FileStatus, OrderStatus, PublishStatus, ResourceKind } from '../generated/prisma/enums.js';
import { OrderExpiryService } from '../payments/order-expiry.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { StorageService } from '../storage/storage.service.js';
import type { AnnouncementDto, DashboardDto, EnrollmentCardDto, MySessionDto, ResourceDto, SessionInfoDto } from './dto/dashboard.dto.js';

/** A student keeps access to course material while enrolled and after completing. Withdrawn or cancelled loses it. */
const ACCESS: EnrollmentStatus[] = [EnrollmentStatus.ACTIVE, EnrollmentStatus.COMPLETED];
const day = (d: Date) => d.toISOString().slice(0, 10);

const toSessionInfo = (s: { id: string; title: string; description: string | null; startsAt: Date; endsAt: Date; location: string | null; joinUrl: string | null }): SessionInfoDto => ({
  id: s.id, title: s.title, description: s.description, startsAt: s.startsAt.toISOString(), endsAt: s.endsAt.toISOString(),
  location: s.location, joinUrl: s.joinUrl,
});

@Injectable()
export class StudentDashboardService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: StorageService,
    private readonly expiry: OrderExpiryService,
  ) {}

  private enrollments(userId: string) {
    return this.prisma.enrollment.findMany({
      where: { userId, status: { in: ACCESS } },
      orderBy: { enrolledAt: 'desc' },
      include: {
        cohort: { include: { programme: true } },
        payment: { include: { order: { select: { reference: true, amount: true, currency: true, paidAt: true } } } },
      },
    });
  }

  private resourceWhere(list: { cohortId: string; cohort: { programmeId: string } }[]): Prisma.ResourceWhereInput {
    return {
      status: PublishStatus.PUBLISHED,
      // No enrolment = no material. (An empty OR would be easy to misread, so say it outright.)
      OR: list.length
        ? list.map((e) => ({ programmeId: e.cohort.programmeId, OR: [{ cohortId: null }, { cohortId: e.cohortId }] }))
        : [{ id: '00000000-0000-0000-0000-000000000000' }],
    };
  }

  private announcementWhere(list: { cohortId: string; cohort: { programmeId: string } }[]): Prisma.AnnouncementWhereInput {
    const now = new Date();
    return {
      status: PublishStatus.PUBLISHED,
      publishedAt: { lte: now },
      AND: [
        { OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
        {
          OR: list.length
            ? [
                { programmeId: null, cohortId: null }, // everyone enrolled
                ...list.flatMap((e) => [{ cohortId: e.cohortId }, { programmeId: e.cohort.programmeId, cohortId: null }]),
              ]
            : [{ id: '00000000-0000-0000-0000-000000000000' }],
        },
      ],
    };
  }

  private toAnnouncement = (a: { id: string; title: string; body: string; publishedAt: Date | null }): AnnouncementDto => ({
    id: a.id, title: a.title, body: a.body, publishedAt: a.publishedAt!.toISOString(),
  });

  async dashboard(user: AuthenticatedUser): Promise<DashboardDto> {
    await this.expiry.expireOverdue({ userId: user.id });
    const [list, pending] = await Promise.all([
      this.enrollments(user.id),
      this.prisma.order.findMany({
        where: { userId: user.id, status: { in: [OrderStatus.PENDING_PAYMENT, OrderStatus.EXPIRED] } },
        orderBy: { createdAt: 'desc' },
        select: { reference: true, status: true, dueAt: true, cohort: { select: { name: true } }, payment: { select: { status: true } } },
      }),
    ]);
    const [announcements, resourceCount] = await Promise.all([
      this.prisma.announcement.findMany({ where: this.announcementWhere(list), orderBy: { publishedAt: 'desc' }, take: 5 }),
      this.prisma.resource.count({ where: this.resourceWhere(list) }),
    ]);

    const upcoming = list.length
      ? await this.prisma.cohortSession.findMany({
          where: { cohortId: { in: list.map((e) => e.cohortId) }, endsAt: { gt: new Date() } }, orderBy: { startsAt: 'asc' },
        })
      : [];
    const nextFor = (cohortId: string): SessionInfoDto | null => {
      const s = upcoming.find((u) => u.cohortId === cohortId);
      return s ? toSessionInfo(s) : null;
    };

    const today = day(new Date());
    const cards: EnrollmentCardDto[] = list.map((e) => ({
      enrollmentId: e.id, status: e.status, enrolledAt: e.enrolledAt.toISOString(),
      programme: {
        name: e.cohort.programme.name, summary: e.cohort.programme.summary,
        deliveryMode: e.cohort.programme.deliveryMode, durationLabel: e.cohort.programme.durationLabel,
      },
      cohort: { name: e.cohort.name, code: e.cohort.code },
      schedule: {
        nextSession: nextFor(e.cohortId),
        startDate: day(e.cohort.startDate), endDate: e.cohort.endDate ? day(e.cohort.endDate) : null,
        durationLabel: e.cohort.programme.durationLabel, deliveryMode: e.cohort.programme.deliveryMode,
        hasStarted: day(e.cohort.startDate) <= today,
      },
      payment: {
        orderReference: e.payment.order.reference, status: e.payment.status, amount: formatMoney(e.payment.order.amount)!,
        currency: e.payment.order.currency, paidAt: e.payment.order.paidAt?.toISOString() ?? null,
      },
    }));

    return {
      enrollments: cards,
      pendingPayments: pending.map((o) => ({
        reference: o.reference, status: o.status, dueAt: o.dueAt?.toISOString() ?? null,
        cohort: o.cohort.name, paymentStatus: o.payment?.status ?? 'AWAITING_PROOF',
      })),
      announcements: announcements.map(this.toAnnouncement),
      resourceCount,
    };
  }

  /** Every session of my cohorts, in date order. The join link is only ever shown to enrolled students. */
  async schedule(user: AuthenticatedUser): Promise<MySessionDto[]> {
    const list = await this.enrollments(user.id);
    if (!list.length) return [];
    const rows = await this.prisma.cohortSession.findMany({
      where: { cohortId: { in: list.map((e) => e.cohortId) } }, orderBy: { startsAt: 'asc' },
      include: { cohort: { select: { name: true } } },
    });
    const now = Date.now();
    return rows.map((r) => ({ ...toSessionInfo(r), cohort: r.cohort.name, isPast: r.endsAt.getTime() <= now }));
  }

  async resources(user: AuthenticatedUser): Promise<ResourceDto[]> {
    const rows = await this.prisma.resource.findMany({
      where: this.resourceWhere(await this.enrollments(user.id)),
      orderBy: [{ sortOrder: 'asc' }, { publishedAt: 'desc' }],
      include: { file: { select: { originalName: true, sizeBytes: true, mimeType: true, status: true } } },
    });
    return rows.map((r) => ({
      id: r.id, title: r.title, description: r.description, kind: r.kind,
      linkUrl: r.kind === ResourceKind.LINK ? r.linkUrl : null,
      fileName: r.file?.originalName ?? null, sizeBytes: r.file?.sizeBytes ?? null, mimeType: r.file?.mimeType ?? null,
      publishedAt: (r.publishedAt ?? r.createdAt).toISOString(),
    }));
  }

  async openResource(user: AuthenticatedUser, id: string): Promise<{ stream: StreamableFile; fileName: string; mimeType: string }> {
    // Same visibility rule as the list, so a guessed id from another programme is simply "not found".
    const resource = await this.prisma.resource.findFirst({
      where: { id, kind: ResourceKind.FILE, ...this.resourceWhere(await this.enrollments(user.id)) },
      include: { file: true },
    });
    if (!resource?.file || resource.file.status !== FileStatus.READY) {
      throw new AppException(HttpStatus.NOT_FOUND, 'RESOURCE_NOT_FOUND', 'Resource not found');
    }
    let source;
    try {
      source = await this.storage.getStream(resource.file.storageKey);
    } catch {
      throw new AppException(HttpStatus.NOT_FOUND, 'RESOURCE_NOT_FOUND', 'The file is not available');
    }
    return { stream: new StreamableFile(source), fileName: resource.file.originalName, mimeType: resource.file.mimeType };
  }

  async announcements(user: AuthenticatedUser, query: PaginationQueryDto): Promise<Paginated<AnnouncementDto>> {
    const where = this.announcementWhere(await this.enrollments(user.id));
    const [rows, total] = await Promise.all([
      this.prisma.announcement.findMany({ where, orderBy: { publishedAt: 'desc' }, skip: query.skip, take: query.limit }),
      this.prisma.announcement.count({ where }),
    ]);
    return Paginated.of(rows.map(this.toAnnouncement), total, query.page, query.limit);
  }
}
