import { HttpStatus, Injectable, StreamableFile } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { Paginated } from '../common/dto/paginated.js';
import { AppException } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import type { Prisma } from '../generated/prisma/client.js';
import { FileStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { StorageService } from '../storage/storage.service.js';
import type { PaymentDetailDto, PaymentListQueryDto, PaymentSummaryDto } from './dto/payments.dto.js';

const summarySelect = {
  id: true, status: true, amount: true, currency: true,
  order: {
    select: {
      id: true, reference: true, status: true, dueAt: true,
      user: { select: { firstName: true, lastName: true, email: true } },
      cohort: { select: { name: true } },
    },
  },
  proofs: { orderBy: { createdAt: 'desc' }, take: 1, select: { createdAt: true } },
} satisfies Prisma.PaymentSelect;

type Row = Prisma.PaymentGetPayload<{ select: typeof summarySelect }>;

const toSummary = (r: Row): PaymentSummaryDto => ({
  id: r.id, orderId: r.order.id, orderReference: r.order.reference, status: r.status, amount: formatMoney(r.amount)!, currency: r.currency,
  studentName: `${r.order.user.firstName} ${r.order.user.lastName}`.trim(), studentEmail: r.order.user.email,
  cohort: r.order.cohort.name, orderStatus: r.order.status, dueAt: r.order.dueAt?.toISOString() ?? null,
  lastProofAt: r.proofs[0]?.createdAt.toISOString() ?? null,
});

@Injectable()
export class PaymentsStaffService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly storage: StorageService,
  ) {}

  async list(query: PaymentListQueryDto): Promise<Paginated<PaymentSummaryDto>> {
    const where: Prisma.PaymentWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.cohortId ? { order: { cohortId: query.cohortId } } : {}),
      ...(query.q
        ? {
            order: {
              ...(query.cohortId ? { cohortId: query.cohortId } : {}),
              OR: [
                { reference: { contains: query.q.toUpperCase() } },
                { user: { email: { contains: query.q, mode: 'insensitive' } } },
                { user: { firstName: { contains: query.q, mode: 'insensitive' } } },
                { user: { lastName: { contains: query.q, mode: 'insensitive' } } },
              ],
            },
          }
        : {}),
    };
    const [rows, total] = await Promise.all([
      // Oldest first: Finance works the queue from the top.
      this.prisma.payment.findMany({ where, select: summarySelect, orderBy: { updatedAt: 'asc' }, skip: query.skip, take: query.limit }),
      this.prisma.payment.count({ where }),
    ]);
    return Paginated.of(rows.map(toSummary), total, query.page, query.limit);
  }

  async get(id: string): Promise<PaymentDetailDto> {
    const row = await this.prisma.payment.findUnique({
      where: { id },
      select: {
        ...summarySelect, payerName: true, transferReference: true, transferDate: true,
        proofs: {
          orderBy: { createdAt: 'desc' },
          select: {
            id: true, status: true, note: true, rejectionReason: true, createdAt: true, reviewedAt: true,
            file: { select: { originalName: true, mimeType: true, sizeBytes: true } },
          },
        },
      },
    });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'PAYMENT_NOT_FOUND', 'Payment not found');
    return {
      ...toSummary({ ...row, proofs: row.proofs.slice(0, 1) }),
      payerName: row.payerName, transferReference: row.transferReference,
      transferDate: row.transferDate?.toISOString().slice(0, 10) ?? null,
      proofs: row.proofs.map((p) => ({
        id: p.id, status: p.status, fileName: p.file.originalName, submittedAt: p.createdAt.toISOString(), note: p.note,
        rejectionReason: p.rejectionReason, mimeType: p.file.mimeType, sizeBytes: p.file.sizeBytes,
        reviewedAt: p.reviewedAt?.toISOString() ?? null,
      })),
    };
  }

  /** Streams a proof to authorised staff only. Every view is written to the audit log. */
  async openProof(
    proofId: string, actor: AuthenticatedUser, ctx: RequestContext,
  ): Promise<{ stream: StreamableFile; fileName: string; mimeType: string }> {
    const proof = await this.prisma.paymentProof.findUnique({
      where: { id: proofId },
      select: { id: true, paymentId: true, file: { select: { storageKey: true, originalName: true, mimeType: true, status: true } } },
    });
    if (!proof || proof.file.status !== FileStatus.READY) {
      throw new AppException(HttpStatus.NOT_FOUND, 'PROOF_NOT_FOUND', 'Proof not found');
    }
    let source;
    try {
      source = await this.storage.getStream(proof.file.storageKey);
    } catch {
      throw new AppException(HttpStatus.NOT_FOUND, 'PROOF_NOT_FOUND', 'Proof file is not available');
    }
    await this.audit.record({
      action: 'payment.proof_viewed', entityType: 'PaymentProof', entityId: proof.id,
      actorId: actor.id, actorLabel: actor.email, after: { paymentId: proof.paymentId }, ...ctx,
    });
    return { stream: new StreamableFile(source), fileName: proof.file.originalName, mimeType: proof.file.mimeType };
  }
}
