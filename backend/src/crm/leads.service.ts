import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { Paginated } from '../common/dto/paginated.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { isValidTimeZone } from '../common/transformers/text.transformers.js';
import type { Prisma } from '../generated/prisma/client.js';
import { ConsultationStatus, UserStatus, UserType } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  ConsultationDto, LeadDetailDto, LeadListQueryDto, LeadSummaryDto, UpdateConsultationDto, UpdateLeadDto,
} from './dto/leads.dto.js';

const summarySelect = {
  id: true, name: true, email: true, phone: true, company: true, source: true, status: true,
  createdAt: true, updatedAt: true,
  service: { select: { id: true, name: true, slug: true } },
  assignedTo: { select: { id: true, firstName: true, lastName: true } },
} satisfies Prisma.LeadSelect;

type SummaryRow = Prisma.LeadGetPayload<{ select: typeof summarySelect }>;

const iso = (d: Date | null) => d?.toISOString() ?? null;

const toSummary = (row: SummaryRow): LeadSummaryDto => ({
  ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt.toISOString(),
});

const toConsultation = (c: Prisma.ConsultationGetPayload<object>): ConsultationDto => ({
  id: c.id, topic: c.topic, status: c.status, timezone: c.timezone, notes: c.notes,
  preferredAt: iso(c.preferredAt), scheduledAt: iso(c.scheduledAt), createdAt: c.createdAt.toISOString(),
});

const notFound = (what: string, code: string) => new AppException(HttpStatus.NOT_FOUND, code, `${what} not found`);

@Injectable()
export class LeadsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async list(query: LeadListQueryDto): Promise<Paginated<LeadSummaryDto>> {
    const where: Prisma.LeadWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.source ? { source: query.source } : {}),
      ...(query.assignedToId ? { assignedToId: query.assignedToId } : {}),
      ...(query.serviceId ? { serviceId: query.serviceId } : {}),
      ...(query.q
        ? {
            OR: [
              { name: { contains: query.q, mode: 'insensitive' } },
              { email: { contains: query.q, mode: 'insensitive' } },
              { company: { contains: query.q, mode: 'insensitive' } },
            ],
          }
        : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.lead.findMany({
        where, select: summarySelect, orderBy: { createdAt: 'desc' }, skip: query.skip, take: query.limit,
      }),
      this.prisma.lead.count({ where }),
    ]);
    return Paginated.of(rows.map(toSummary), total, query.page, query.limit);
  }

  async get(id: string): Promise<LeadDetailDto> {
    const row = await this.prisma.lead.findUnique({
      where: { id },
      select: {
        ...summarySelect, message: true, internalNotes: true,
        consultations: { orderBy: { createdAt: 'desc' } },
      },
    });
    if (!row) throw notFound('Lead', 'LEAD_NOT_FOUND');
    const { consultations, message, internalNotes, ...summary } = row;
    return { ...toSummary(summary), message, internalNotes, consultations: consultations.map(toConsultation) };
  }

  async update(id: string, dto: UpdateLeadDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<LeadDetailDto> {
    const before = await this.prisma.lead.findUnique({ where: { id } });
    if (!before) throw notFound('Lead', 'LEAD_NOT_FOUND');

    if (dto.assignedToId) {
      const assignee = await this.prisma.user.findFirst({
        where: { id: dto.assignedToId, type: UserType.STAFF, status: UserStatus.ACTIVE },
        select: { id: true },
      });
      if (!assignee) {
        throw new AppException(HttpStatus.UNPROCESSABLE_ENTITY, 'ASSIGNEE_INVALID', 'Assignee must be an active staff member');
      }
    }

    const data: Prisma.LeadUncheckedUpdateInput = {};
    const changes: Record<string, { from: unknown; to: unknown }> = {};
    if (dto.status !== undefined && dto.status !== before.status) {
      data.status = dto.status;
      changes.status = { from: before.status, to: dto.status };
    }
    if (dto.assignedToId !== undefined && dto.assignedToId !== before.assignedToId) {
      data.assignedToId = dto.assignedToId;
      changes.assignedToId = { from: before.assignedToId, to: dto.assignedToId };
    }
    if (dto.internalNotes !== undefined && dto.internalNotes !== (before.internalNotes ?? '')) {
      data.internalNotes = dto.internalNotes;
      changes.internalNotes = { from: '(not logged)', to: '(changed)' }; // notes can be long and private
    }

    if (Object.keys(changes).length > 0) {
      await this.prisma.$transaction(async (tx) => {
        await tx.lead.update({ where: { id }, data });
        await this.audit.record({
          action: 'lead.updated', entityType: 'Lead', entityId: id,
          actorId: actor.id, actorLabel: actor.email, after: changes, ...ctx,
        }, tx);
      });
    }
    return this.get(id);
  }

  async updateConsultation(
    id: string, dto: UpdateConsultationDto, actor: AuthenticatedUser, ctx: RequestContext,
  ): Promise<ConsultationDto> {
    const before = await this.prisma.consultation.findUnique({ where: { id } });
    if (!before) throw notFound('Consultation', 'CONSULTATION_NOT_FOUND');

    const issues: { field: string; messages: string[] }[] = [];
    if (dto.timezone && !isValidTimeZone(dto.timezone)) {
      issues.push({ field: 'timezone', messages: ['timezone must be a valid IANA time zone'] });
    }
    const nextStatus = dto.status ?? before.status;
    const nextScheduled = dto.scheduledAt ? new Date(dto.scheduledAt) : before.scheduledAt;
    if (nextStatus === ConsultationStatus.SCHEDULED && !nextScheduled) {
      issues.push({ field: 'scheduledAt', messages: ['scheduledAt is required when status is SCHEDULED'] });
    }
    if (issues.length) throw new ValidationException(issues);

    const updated = await this.prisma.$transaction(async (tx) => {
      const row = await tx.consultation.update({
        where: { id },
        data: {
          ...(dto.status ? { status: dto.status } : {}),
          ...(dto.scheduledAt ? { scheduledAt: new Date(dto.scheduledAt) } : {}),
          ...(dto.timezone ? { timezone: dto.timezone } : {}),
          ...(dto.notes !== undefined ? { notes: dto.notes } : {}),
        },
      });
      await this.audit.record({
        action: 'consultation.updated', entityType: 'Consultation', entityId: id,
        actorId: actor.id, actorLabel: actor.email,
        before: { status: before.status, scheduledAt: before.scheduledAt },
        after: { status: row.status, scheduledAt: row.scheduledAt }, ...ctx,
      }, tx);
      return row;
    });
    return toConsultation(updated);
  }
}
