import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { Paginated } from '../common/dto/paginated.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import type { ValidationIssue } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import type { Prisma } from '../generated/prisma/client.js';
import { CohortStatus, PublishStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { computeAdmissionStatus } from '../training/cohort-status.js';
import type { CohortAdminDto, CohortListQueryDto, CreateCohortDto, UpdateCohortDto } from './dto/catalogue-admin.dto.js';
import { uniqueGuard } from './unique.js';

const include = { programme: { select: { name: true, feeAmount: true, status: true } }, _count: { select: { applications: true } } } as const;
type Row = Prisma.CohortGetPayload<{ include: typeof include }>;

const FINAL: CohortStatus[] = [CohortStatus.COMPLETED, CohortStatus.CANCELLED];
const day = (d: Date | null): string | null => (d ? d.toISOString().slice(0, 10) : null);

export const toCohortAdminDto = (r: Row): CohortAdminDto => ({
  id: r.id, programmeId: r.programmeId, programmeName: r.programme.name, code: r.code, name: r.name,
  startDate: day(r.startDate)!, endDate: day(r.endDate),
  applicationOpensAt: r.applicationOpensAt?.toISOString() ?? null, applicationClosesAt: r.applicationClosesAt?.toISOString() ?? null,
  capacity: r.capacity, seatsTaken: r.seatsTaken, feeAmount: formatMoney(r.feeAmount),
  effectiveFee: formatMoney(r.feeAmount ?? r.programme.feeAmount)!, status: r.status, waitlistEnabled: r.waitlistEnabled,
  admissionStatus: computeAdmissionStatus(r), applicationCount: r._count.applications, updatedAt: r.updatedAt.toISOString(),
});

function checkDates(v: { startDate: Date; endDate: Date | null; opens: Date | null; closes: Date | null }): void {
  const issues: ValidationIssue[] = [];
  if (v.endDate && v.endDate < v.startDate) issues.push({ field: 'endDate', messages: ['endDate cannot be before startDate'] });
  if (v.opens && v.closes && v.closes <= v.opens) issues.push({ field: 'applicationClosesAt', messages: ['applicationClosesAt must be after applicationOpensAt'] });
  if (issues.length) throw new ValidationException(issues);
}

const CODE_TAKEN = ['COHORT_CODE_TAKEN', 'This programme already has a cohort with that code'] as const;

@Injectable()
export class CohortsAdminService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  async list(query: CohortListQueryDto): Promise<Paginated<CohortAdminDto>> {
    const where: Prisma.CohortWhereInput = {
      ...(query.programmeId ? { programmeId: query.programmeId } : {}),
      ...(query.status ? { status: query.status } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.cohort.findMany({ where, include, orderBy: [{ startDate: 'desc' }, { code: 'asc' }], skip: query.skip, take: query.limit }),
      this.prisma.cohort.count({ where }),
    ]);
    return Paginated.of(rows.map(toCohortAdminDto), total, query.page, query.limit);
  }

  async get(id: string): Promise<CohortAdminDto> {
    return toCohortAdminDto(await this.require(id));
  }

  async create(dto: CreateCohortDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<CohortAdminDto> {
    const programme = await this.prisma.programme.findUnique({ where: { id: dto.programmeId }, select: { status: true } });
    if (!programme) throw new ValidationException([{ field: 'programmeId', messages: ['Programme not found'] }]);
    const status = dto.status ?? CohortStatus.DRAFT;
    this.checkOpenable(status, programme.status);
    const startDate = new Date(dto.startDate);
    const endDate = dto.endDate ? new Date(dto.endDate) : null;
    const opens = dto.applicationOpensAt ? new Date(dto.applicationOpensAt) : null;
    const closes = dto.applicationClosesAt ? new Date(dto.applicationClosesAt) : null;
    checkDates({ startDate, endDate, opens, closes });

    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      const created = await tx.cohort.create({
        include,
        data: {
          programmeId: dto.programmeId, code: dto.code, name: dto.name, startDate, endDate, applicationOpensAt: opens, applicationClosesAt: closes,
          capacity: dto.capacity, feeAmount: dto.feeAmount ? Number(dto.feeAmount).toFixed(2) : null, status, waitlistEnabled: dto.waitlistEnabled ?? true,
        },
      });
      await this.audit.record({
        action: 'cohort.created', entityType: 'Cohort', entityId: created.id, actorId: actor.id, actorLabel: actor.email,
        after: { programmeId: dto.programmeId, code: created.code, status, capacity: created.capacity }, ...ctx,
      }, tx);
      return created;
    }), ...CODE_TAKEN);
    return toCohortAdminDto(row);
  }

  async update(id: string, dto: UpdateCohortDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<CohortAdminDto> {
    const existing = await this.require(id);
    if (FINAL.includes(existing.status) && dto.status !== undefined && dto.status !== existing.status) {
      throw new AppException(HttpStatus.CONFLICT, 'COHORT_FINAL', `A ${existing.status.toLowerCase()} cohort cannot change status`);
    }
    const status = dto.status ?? existing.status;
    if (status !== existing.status) this.checkOpenable(status, existing.programme.status);

    const startDate = dto.startDate ? new Date(dto.startDate) : existing.startDate;
    const endDate = dto.endDate === undefined ? existing.endDate : dto.endDate ? new Date(dto.endDate) : null;
    const opens = dto.applicationOpensAt === undefined ? existing.applicationOpensAt : dto.applicationOpensAt ? new Date(dto.applicationOpensAt) : null;
    const closes = dto.applicationClosesAt === undefined ? existing.applicationClosesAt : dto.applicationClosesAt ? new Date(dto.applicationClosesAt) : null;
    checkDates({ startDate, endDate, opens, closes });
    const capacity = dto.capacity ?? existing.capacity;

    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      // Guarded write: capacity can never drop below the seats taken, even if an enrolment lands at the same moment.
      const changed = await tx.cohort.updateMany({
        where: { id, seatsTaken: { lte: capacity } },
        data: {
          ...(dto.code !== undefined ? { code: dto.code } : {}),
          ...(dto.name !== undefined ? { name: dto.name } : {}),
          startDate, endDate, applicationOpensAt: opens, applicationClosesAt: closes, capacity, status,
          ...(dto.feeAmount !== undefined ? { feeAmount: dto.feeAmount === null ? null : Number(dto.feeAmount).toFixed(2) } : {}),
          ...(dto.waitlistEnabled !== undefined ? { waitlistEnabled: dto.waitlistEnabled } : {}),
        },
      });
      if (changed.count !== 1) {
        throw new AppException(HttpStatus.CONFLICT, 'CAPACITY_BELOW_SEATS_TAKEN', 'Capacity cannot be lower than the number of seats already taken');
      }
      const updated = await tx.cohort.findUniqueOrThrow({ where: { id }, include });
      await this.audit.record({
        action: 'cohort.updated', entityType: 'Cohort', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { code: existing.code, status: existing.status, capacity: existing.capacity, fee: formatMoney(existing.feeAmount) },
        after: { code: updated.code, status: updated.status, capacity: updated.capacity, fee: formatMoney(updated.feeAmount) }, ...ctx,
      }, tx);
      return updated;
    }), ...CODE_TAKEN);
    return toCohortAdminDto(row);
  }

  /** Only a cohort that nobody has applied to can be deleted; otherwise cancel it. */
  async remove(id: string, actor: AuthenticatedUser, ctx: RequestContext): Promise<void> {
    const existing = await this.require(id);
    const [orders, enrollments, waitlist] = await Promise.all([
      this.prisma.order.count({ where: { cohortId: id } }),
      this.prisma.enrollment.count({ where: { cohortId: id } }),
      this.prisma.waitlistEntry.count({ where: { cohortId: id } }),
    ]);
    if (existing._count.applications + orders + enrollments + waitlist > 0) {
      throw new AppException(HttpStatus.CONFLICT, 'COHORT_NOT_EMPTY', 'This cohort has applications or enrolments. Set its status to CANCELLED instead.');
    }
    await this.prisma.$transaction(async (tx) => {
      await tx.cohort.delete({ where: { id } });
      await this.audit.record({
        action: 'cohort.deleted', entityType: 'Cohort', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { programmeId: existing.programmeId, code: existing.code, name: existing.name }, ...ctx,
      }, tx);
    });
  }

  private checkOpenable(status: CohortStatus, programmeStatus: PublishStatus): void {
    if (status === CohortStatus.OPEN && programmeStatus !== PublishStatus.PUBLISHED) {
      throw new AppException(HttpStatus.CONFLICT, 'PROGRAMME_NOT_PUBLISHED', 'Publish the programme before opening one of its cohorts');
    }
  }

  private async require(id: string): Promise<Row> {
    const row = await this.prisma.cohort.findUnique({ where: { id }, include });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'COHORT_NOT_FOUND', 'Cohort not found');
    return row;
  }
}
