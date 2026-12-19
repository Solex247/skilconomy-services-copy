import { HttpStatus, Injectable } from '@nestjs/common';
import { Paginated } from '../common/dto/paginated.js';
import { AppException } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { ApplicationDetailDto, ApplicationListQueryDto, ApplicationSummaryDto } from './dto/applications-staff.dto.js';

const summarySelect = {
  id: true, reference: true, firstName: true, lastName: true, email: true, phone: true,
  status: true, submittedAt: true,
  cohort: { select: { id: true, code: true, name: true, programme: { select: { name: true } } } },
} satisfies Prisma.ApplicationSelect;

type Row = Prisma.ApplicationGetPayload<{ select: typeof summarySelect }>;

const toSummary = (r: Row): ApplicationSummaryDto => ({
  id: r.id, reference: r.reference, firstName: r.firstName, lastName: r.lastName, email: r.email,
  phone: r.phone, status: r.status, submittedAt: r.submittedAt.toISOString(),
  cohort: { id: r.cohort.id, code: r.cohort.code, name: r.cohort.name, programme: r.cohort.programme.name },
});

@Injectable()
export class ApplicationsStaffService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: ApplicationListQueryDto): Promise<Paginated<ApplicationSummaryDto>> {
    const where: Prisma.ApplicationWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.cohortId ? { cohortId: query.cohortId } : {}),
      ...(query.programmeId ? { cohort: { programmeId: query.programmeId } } : {}),
      ...(query.q
        ? {
            OR: [
              { reference: { contains: query.q.toUpperCase() } },
              { email: { contains: query.q, mode: 'insensitive' } },
              { firstName: { contains: query.q, mode: 'insensitive' } },
              { lastName: { contains: query.q, mode: 'insensitive' } },
            ],
          }
        : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.application.findMany({
        where, select: summarySelect, orderBy: { submittedAt: 'desc' }, skip: query.skip, take: query.limit,
      }),
      this.prisma.application.count({ where }),
    ]);
    return Paginated.of(rows.map(toSummary), total, query.page, query.limit);
  }

  async get(id: string): Promise<ApplicationDetailDto> {
    const row = await this.prisma.application.findUnique({
      where: { id },
      select: {
        ...summarySelect, answers: true,
        order: { select: { reference: true, amount: true, currency: true, status: true, dueAt: true } },
        decisions: {
          orderBy: { decidedAt: 'desc' },
          select: { decision: true, reason: true, decidedAt: true, decidedBy: { select: { firstName: true, lastName: true } } },
        },
      },
    });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'APPLICATION_NOT_FOUND', 'Application not found');
    const { answers, decisions, order, ...summary } = row;
    return {
      ...toSummary(summary),
      answers,
      order: order
        ? { reference: order.reference, amount: formatMoney(order.amount)!, currency: order.currency, status: order.status, dueAt: order.dueAt?.toISOString() ?? null }
        : null,
      decisions: decisions.map((d) => ({
        decision: d.decision, reason: d.reason, decidedAt: d.decidedAt.toISOString(),
        decidedBy: `${d.decidedBy.firstName} ${d.decidedBy.lastName}`,
      })),
    };
  }
}
