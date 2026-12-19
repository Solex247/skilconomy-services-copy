import { HttpStatus, Injectable } from '@nestjs/common';
import { AppException } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import type { Prisma } from '../generated/prisma/client.js';
import { CohortStatus, PublishStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { computeAdmissionStatus } from './cohort-status.js';
import type { CohortDto, ProgrammeDetailDto, ProgrammeSummaryDto } from './dto/training.dto.js';

const cohortSelect = {
  id: true, code: true, name: true, startDate: true, endDate: true,
  applicationOpensAt: true, applicationClosesAt: true,
  status: true, capacity: true, seatsTaken: true, waitlistEnabled: true, feeAmount: true,
} satisfies Prisma.CohortSelect;

type CohortRow = Prisma.CohortGetPayload<{ select: typeof cohortSelect }>;

const day = (d: Date) => d.toISOString().slice(0, 10);

/** Only OPEN and CLOSED cohorts are public; drafts, running, finished and cancelled ones are not. */
const PUBLIC_COHORT_STATUSES = [CohortStatus.OPEN, CohortStatus.CLOSED];

@Injectable()
export class ProgrammesService {
  constructor(private readonly prisma: PrismaService) {}

  private toCohort(row: CohortRow, programmeFee: Prisma.Decimal, currency: string): CohortDto {
    return {
      id: row.id,
      code: row.code,
      name: row.name,
      startDate: day(row.startDate),
      endDate: row.endDate ? day(row.endDate) : null,
      applicationOpensAt: row.applicationOpensAt?.toISOString() ?? null,
      applicationClosesAt: row.applicationClosesAt?.toISOString() ?? null,
      admissionStatus: computeAdmissionStatus(row),
      fee: { amount: formatMoney(row.feeAmount ?? programmeFee)!, currency },
    };
  }

  private nextCohort(cohorts: CohortDto[]): CohortDto | null {
    return cohorts.find((c) => c.admissionStatus !== 'CLOSED') ?? cohorts[0] ?? null;
  }

  private cohortsInclude() {
    return {
      where: { status: { in: PUBLIC_COHORT_STATUSES } },
      orderBy: { startDate: 'asc' },
      select: cohortSelect,
    } as const;
  }

  async list(): Promise<ProgrammeSummaryDto[]> {
    const rows = await this.prisma.programme.findMany({
      where: { status: PublishStatus.PUBLISHED },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      select: {
        id: true, name: true, slug: true, summary: true, deliveryMode: true, durationLabel: true,
        feeAmount: true, currency: true, cohorts: this.cohortsInclude(),
      },
    });
    return rows.map((p) => ({
      id: p.id, name: p.name, slug: p.slug, summary: p.summary, deliveryMode: p.deliveryMode,
      durationLabel: p.durationLabel,
      fee: { amount: formatMoney(p.feeAmount)!, currency: p.currency },
      nextCohort: this.nextCohort(p.cohorts.map((c) => this.toCohort(c, p.feeAmount, p.currency))),
    }));
  }

  async getBySlug(slug: string): Promise<ProgrammeDetailDto> {
    const p = await this.prisma.programme.findFirst({
      where: { slug, status: PublishStatus.PUBLISHED },
      select: {
        id: true, name: true, slug: true, summary: true, description: true, deliveryMode: true,
        durationLabel: true, feeAmount: true, currency: true, applicationSchema: true,
        cohorts: this.cohortsInclude(),
      },
    });
    if (!p) throw new AppException(HttpStatus.NOT_FOUND, 'PROGRAMME_NOT_FOUND', 'Programme not found');
    const cohorts = p.cohorts.map((c) => this.toCohort(c, p.feeAmount, p.currency));
    return {
      id: p.id, name: p.name, slug: p.slug, summary: p.summary, description: p.description,
      deliveryMode: p.deliveryMode, durationLabel: p.durationLabel,
      fee: { amount: formatMoney(p.feeAmount)!, currency: p.currency },
      nextCohort: this.nextCohort(cohorts), cohorts,
      applicationForm: p.applicationSchema ?? null,
    };
  }
}
