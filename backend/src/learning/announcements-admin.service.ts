import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { Paginated } from '../common/dto/paginated.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PublishStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  AnnouncementAdminDto, AnnouncementListQueryDto, CreateAnnouncementDto, UpdateAnnouncementDto,
} from './dto/announcements-admin.dto.js';

type Row = Prisma.AnnouncementGetPayload<object>;

const toDto = (r: Row): AnnouncementAdminDto => {
  const now = Date.now();
  return {
    id: r.id, title: r.title, body: r.body, programmeId: r.programmeId, cohortId: r.cohortId, status: r.status,
    publishedAt: r.publishedAt?.toISOString() ?? null, expiresAt: r.expiresAt?.toISOString() ?? null,
    isLive: r.status === PublishStatus.PUBLISHED && !!r.publishedAt && r.publishedAt.getTime() <= now
      && (!r.expiresAt || r.expiresAt.getTime() > now),
    createdAt: r.createdAt.toISOString(),
  };
};

const invalid = (field: string, message: string) => new ValidationException([{ field, messages: [message] }]);

@Injectable()
export class AnnouncementsAdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  /** A cohort audience implies its programme; a given programme must match. */
  private async resolveAudience(programmeId: string | null | undefined, cohortId: string | null | undefined) {
    if (cohortId) {
      const cohort = await this.prisma.cohort.findUnique({ where: { id: cohortId }, select: { programmeId: true } });
      if (!cohort) throw new AppException(HttpStatus.NOT_FOUND, 'COHORT_NOT_FOUND', 'Cohort not found');
      if (programmeId && programmeId !== cohort.programmeId) throw invalid('programmeId', 'programmeId does not match the cohort');
      return { programmeId: cohort.programmeId, cohortId };
    }
    if (programmeId) {
      const programme = await this.prisma.programme.findUnique({ where: { id: programmeId }, select: { id: true } });
      if (!programme) throw new AppException(HttpStatus.NOT_FOUND, 'PROGRAMME_NOT_FOUND', 'Programme not found');
    }
    return { programmeId: programmeId ?? null, cohortId: null };
  }

  async list(query: AnnouncementListQueryDto): Promise<Paginated<AnnouncementAdminDto>> {
    const where: Prisma.AnnouncementWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.programmeId ? { programmeId: query.programmeId } : {}),
      ...(query.cohortId ? { cohortId: query.cohortId } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.announcement.findMany({ where, orderBy: { createdAt: 'desc' }, skip: query.skip, take: query.limit }),
      this.prisma.announcement.count({ where }),
    ]);
    return Paginated.of(rows.map(toDto), total, query.page, query.limit);
  }

  async create(dto: CreateAnnouncementDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<AnnouncementAdminDto> {
    const audience = await this.resolveAudience(dto.programmeId, dto.cohortId);
    const status = dto.status ?? PublishStatus.DRAFT;
    const publishedAt = status === PublishStatus.PUBLISHED ? (dto.publishAt ? new Date(dto.publishAt) : new Date()) : null;
    const expiresAt = dto.expiresAt ? new Date(dto.expiresAt) : null;
    if (expiresAt && expiresAt.getTime() <= (publishedAt ?? new Date()).getTime()) throw invalid('expiresAt', 'expiresAt must be after the publish time');

    const row = await this.prisma.$transaction(async (tx) => {
      const created = await tx.announcement.create({
        data: { title: dto.title, body: dto.body, ...audience, status, publishedAt, expiresAt, createdById: actor.id },
      });
      await this.audit.record({
        action: 'announcement.created', entityType: 'Announcement', entityId: created.id, actorId: actor.id, actorLabel: actor.email,
        after: { title: created.title, status, programmeId: audience.programmeId, cohortId: audience.cohortId }, ...ctx,
      }, tx);
      return created;
    });
    return toDto(row);
  }

  async update(id: string, dto: UpdateAnnouncementDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<AnnouncementAdminDto> {
    const existing = await this.prisma.announcement.findUnique({ where: { id } });
    if (!existing) throw new AppException(HttpStatus.NOT_FOUND, 'ANNOUNCEMENT_NOT_FOUND', 'Announcement not found');

    const touchesAudience = dto.programmeId !== undefined || dto.cohortId !== undefined;
    const audience = touchesAudience
      ? await this.resolveAudience(
          dto.programmeId !== undefined ? dto.programmeId : existing.programmeId,
          dto.cohortId !== undefined ? dto.cohortId : existing.cohortId,
        )
      : null;

    const status = dto.status ?? existing.status;
    let publishedAt = existing.publishedAt;
    if (dto.publishAt) publishedAt = new Date(dto.publishAt);
    else if (status === PublishStatus.PUBLISHED && !publishedAt) publishedAt = new Date();
    const expiresAt = dto.expiresAt !== undefined ? (dto.expiresAt ? new Date(dto.expiresAt) : null) : existing.expiresAt;
    if (expiresAt && publishedAt && expiresAt.getTime() <= publishedAt.getTime()) throw invalid('expiresAt', 'expiresAt must be after the publish time');

    const row = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.announcement.update({
        where: { id },
        data: {
          ...(dto.title !== undefined ? { title: dto.title } : {}),
          ...(dto.body !== undefined ? { body: dto.body } : {}),
          ...(audience ?? {}),
          status, publishedAt, expiresAt,
        },
      });
      await this.audit.record({
        action: 'announcement.updated', entityType: 'Announcement', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { title: existing.title, status: existing.status, programmeId: existing.programmeId, cohortId: existing.cohortId },
        after: { title: updated.title, status: updated.status, programmeId: updated.programmeId, cohortId: updated.cohortId }, ...ctx,
      }, tx);
      return updated;
    });
    return toDto(row);
  }

  async remove(id: string, actor: AuthenticatedUser, ctx: RequestContext): Promise<void> {
    const existing = await this.prisma.announcement.findUnique({ where: { id } });
    if (!existing) throw new AppException(HttpStatus.NOT_FOUND, 'ANNOUNCEMENT_NOT_FOUND', 'Announcement not found');
    await this.prisma.$transaction(async (tx) => {
      await tx.announcement.delete({ where: { id } });
      await this.audit.record({
        action: 'announcement.deleted', entityType: 'Announcement', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { title: existing.title, status: existing.status }, ...ctx,
      }, tx);
    });
  }
}
