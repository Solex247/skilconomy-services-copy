import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateSessionDto, SessionDto, UpdateSessionDto } from './dto/sessions.dto.js';

type Row = Prisma.CohortSessionGetPayload<object>;

export const toSessionDto = (r: Row): SessionDto => ({
  id: r.id, cohortId: r.cohortId, title: r.title, description: r.description,
  startsAt: r.startsAt.toISOString(), endsAt: r.endsAt.toISOString(), location: r.location, joinUrl: r.joinUrl,
});

const mustEndAfterStart = (startsAt: Date, endsAt: Date) => {
  if (!(endsAt.getTime() > startsAt.getTime())) {
    throw new ValidationException([{ field: 'endsAt', messages: ['endsAt must be after startsAt'] }]);
  }
};

@Injectable()
export class SessionsAdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  private async requireCohort(id: string): Promise<void> {
    const cohort = await this.prisma.cohort.findUnique({ where: { id }, select: { id: true } });
    if (!cohort) throw new AppException(HttpStatus.NOT_FOUND, 'COHORT_NOT_FOUND', 'Cohort not found');
  }

  async list(cohortId: string): Promise<SessionDto[]> {
    await this.requireCohort(cohortId);
    return (await this.prisma.cohortSession.findMany({ where: { cohortId }, orderBy: { startsAt: 'asc' } })).map(toSessionDto);
  }

  async create(cohortId: string, dto: CreateSessionDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<SessionDto> {
    await this.requireCohort(cohortId);
    const startsAt = new Date(dto.startsAt);
    const endsAt = new Date(dto.endsAt);
    mustEndAfterStart(startsAt, endsAt);
    const row = await this.prisma.$transaction(async (tx) => {
      const created = await tx.cohortSession.create({
        data: {
          cohortId, title: dto.title, description: dto.description ?? null, startsAt, endsAt,
          location: dto.location ?? null, joinUrl: dto.joinUrl ?? null, createdById: actor.id,
        },
      });
      await this.audit.record({
        action: 'cohort_session.created', entityType: 'CohortSession', entityId: created.id,
        actorId: actor.id, actorLabel: actor.email, after: { cohortId, title: created.title, startsAt: dto.startsAt }, ...ctx,
      }, tx);
      return created;
    });
    return toSessionDto(row);
  }

  async update(id: string, dto: UpdateSessionDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<SessionDto> {
    const existing = await this.prisma.cohortSession.findUnique({ where: { id } });
    if (!existing) throw new AppException(HttpStatus.NOT_FOUND, 'SESSION_NOT_FOUND', 'Session not found');
    const startsAt = dto.startsAt ? new Date(dto.startsAt) : existing.startsAt;
    const endsAt = dto.endsAt ? new Date(dto.endsAt) : existing.endsAt;
    mustEndAfterStart(startsAt, endsAt);

    const row = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.cohortSession.update({
        where: { id },
        data: {
          ...(dto.title !== undefined ? { title: dto.title } : {}),
          ...(dto.description !== undefined ? { description: dto.description } : {}),
          ...(dto.location !== undefined ? { location: dto.location } : {}),
          ...(dto.joinUrl !== undefined ? { joinUrl: dto.joinUrl } : {}),
          startsAt, endsAt,
        },
      });
      await this.audit.record({
        action: 'cohort_session.updated', entityType: 'CohortSession', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { title: existing.title, startsAt: existing.startsAt.toISOString(), endsAt: existing.endsAt.toISOString() },
        after: { title: updated.title, startsAt: updated.startsAt.toISOString(), endsAt: updated.endsAt.toISOString() }, ...ctx,
      }, tx);
      return updated;
    });
    return toSessionDto(row);
  }

  async remove(id: string, actor: AuthenticatedUser, ctx: RequestContext): Promise<void> {
    const existing = await this.prisma.cohortSession.findUnique({ where: { id } });
    if (!existing) throw new AppException(HttpStatus.NOT_FOUND, 'SESSION_NOT_FOUND', 'Session not found');
    await this.prisma.$transaction(async (tx) => {
      await tx.cohortSession.delete({ where: { id } });
      await this.audit.record({
        action: 'cohort_session.deleted', entityType: 'CohortSession', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { cohortId: existing.cohortId, title: existing.title, startsAt: existing.startsAt.toISOString() }, ...ctx,
      }, tx);
    });
  }
}
