import { randomUUID } from 'node:crypto';
import { HttpStatus, Injectable, Logger } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import type { Prisma } from '../generated/prisma/client.js';
import {
  FilePurpose, FileStatus, FileVisibility, NotificationType, OrderStatus, PaymentStatus,
} from '../generated/prisma/enums.js';
import { OutboxService } from '../notifications/outbox.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { StorageService } from '../storage/storage.service.js';
import { detectProofFile, PROOF_MAX_BYTES, safeFileName, sha256 } from '../storage/file-validation.js';
import type { MyOrderDto, SubmitProofDto } from './dto/payments.dto.js';
import { OrderExpiryService } from './order-expiry.service.js';
import { loadPaymentSettings, MAX_PROOF_ATTEMPTS, PAYMENT_ALERT_RECIPIENTS_KEY } from './payment-settings.js';

export interface UploadedProof {
  buffer: Buffer;
  originalname: string;
  size: number;
}

const orderSelect = {
  reference: true, status: true, amount: true, currency: true, dueAt: true,
  cohort: { select: { name: true, startDate: true, programme: { select: { name: true } } } },
  payment: {
    select: {
      id: true, status: true,
      proofs: {
        orderBy: { createdAt: 'desc' },
        select: {
          id: true, status: true, note: true, rejectionReason: true, createdAt: true,
          file: { select: { originalName: true } },
        },
      },
    },
  },
} satisfies Prisma.OrderSelect;

type OrderRow = Prisma.OrderGetPayload<{ select: typeof orderSelect }>;

const REOPENABLE: PaymentStatus[] = [PaymentStatus.AWAITING_PROOF, PaymentStatus.REJECTED];

@Injectable()
export class StudentPaymentsService {
  private readonly logger = new Logger(StudentPaymentsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService,
    private readonly storage: StorageService,
    private readonly expiry: OrderExpiryService,
  ) {}

  async listMine(user: AuthenticatedUser): Promise<MyOrderDto[]> {
    await this.expiry.expireOverdue({ userId: user.id });
    const [rows, settings] = await Promise.all([
      this.prisma.order.findMany({ where: { userId: user.id }, select: orderSelect, orderBy: { createdAt: 'desc' } }),
      loadPaymentSettings(this.prisma),
    ]);
    return rows.map((r) => this.toDto(r, settings.bank));
  }

  async submitProof(
    user: AuthenticatedUser, reference: string, file: UploadedProof | undefined, dto: SubmitProofDto, ctx: RequestContext,
  ): Promise<MyOrderDto> {
    // Cheap input checks first, so nothing is stored for a bad request.
    if (!file?.buffer?.length) {
      throw new ValidationException([{ field: 'file', messages: ['a proof file (JPEG, PNG or PDF) is required'] }]);
    }
    if (file.size > PROOF_MAX_BYTES) {
      throw new AppException(HttpStatus.PAYLOAD_TOO_LARGE, 'PAYLOAD_TOO_LARGE', 'The file is larger than 5 MB');
    }
    const detected = detectProofFile(file.buffer);
    if (!detected) {
      throw new ValidationException([{ field: 'file', messages: ['only JPEG, PNG or PDF files are accepted'] }]);
    }
    const transferDate = dto.transferDate ? new Date(dto.transferDate) : null;
    if (transferDate && transferDate.getTime() > Date.now() + 86_400_000) {
      throw new ValidationException([{ field: 'transferDate', messages: ['transferDate cannot be in the future'] }]);
    }

    await this.expiry.expireOverdue({ userId: user.id, reference });
    const order = await this.prisma.order.findFirst({
      where: { reference, userId: user.id },
      select: { id: true, status: true, payment: { select: { id: true, status: true, _count: { select: { proofs: true } } } } },
    });
    if (!order?.payment) throw new AppException(HttpStatus.NOT_FOUND, 'ORDER_NOT_FOUND', 'Order not found');

    if (order.status === OrderStatus.PAID || order.payment.status === PaymentStatus.VERIFIED) {
      throw new AppException(HttpStatus.CONFLICT, 'ORDER_ALREADY_PAID', 'This order has already been paid');
    }
    if (order.status === OrderStatus.EXPIRED) {
      throw new AppException(HttpStatus.CONFLICT, 'ORDER_EXPIRED', 'The payment deadline has passed. Please contact Admissions to reopen your offer.');
    }
    if (order.status === OrderStatus.CANCELLED) {
      throw new AppException(HttpStatus.CONFLICT, 'ORDER_CANCELLED', 'This order was cancelled');
    }
    if (order.payment.status === PaymentStatus.PROOF_SUBMITTED) {
      throw new AppException(HttpStatus.CONFLICT, 'PROOF_PENDING_REVIEW', 'Your proof is still being reviewed');
    }
    if (order.payment._count.proofs >= MAX_PROOF_ATTEMPTS) {
      throw new AppException(HttpStatus.CONFLICT, 'PROOF_ATTEMPTS_EXCEEDED', 'You have used all your upload attempts. Please contact Admissions.');
    }

    // Store the bytes first; the database change below is all-or-nothing and removes the file on failure.
    const storageKey = `payment-proofs/${randomUUID()}.${detected.extension}`;
    await this.storage.put(storageKey, file.buffer, detected.mimeType);
    const paymentId = order.payment.id;
    const orderId = order.id;

    try {
      await this.prisma.$transaction(async (tx) => {
        // Compare-and-swap: two uploads at once can't both reach "submitted".
        const claimed = await tx.payment.updateMany({
          where: { id: paymentId, status: { in: REOPENABLE }, order: { status: OrderStatus.PENDING_PAYMENT } },
          data: {
            status: PaymentStatus.PROOF_SUBMITTED,
            payerName: dto.payerName ?? null, transferReference: dto.transferReference ?? null, transferDate,
          },
        });
        if (claimed.count !== 1) {
          throw new AppException(HttpStatus.CONFLICT, 'PROOF_PENDING_REVIEW', 'Your proof is still being reviewed');
        }

        const fileRecord = await tx.fileObject.create({
          data: {
            storageKey, originalName: safeFileName(file.originalname, detected.extension), mimeType: detected.mimeType,
            sizeBytes: file.size, checksumSha256: sha256(file.buffer), purpose: FilePurpose.PAYMENT_PROOF,
            visibility: FileVisibility.PRIVATE, status: FileStatus.READY, uploadedById: user.id, confirmedAt: new Date(),
          },
        });
        const proof = await tx.paymentProof.create({
          data: { paymentId, fileId: fileRecord.id, uploadedById: user.id, note: dto.note ?? null },
        });

        const setting = await tx.platformSetting.findUnique({ where: { key: PAYMENT_ALERT_RECIPIENTS_KEY } });
        const recipients = Array.isArray(setting?.value)
          ? (setting.value as unknown[]).filter((v): v is string => typeof v === 'string')
          : [];
        for (const to of recipients) {
          await this.outbox.enqueue({
            type: NotificationType.PAYMENT_PROOF_RECEIVED, recipientEmail: to,
            payload: { orderReference: reference, studentName: `${user.firstName} ${user.lastName}`.trim() },
            dedupeKey: `payment-proof:${proof.id}:${to}`,
          }, tx);
        }

        await this.audit.record({
          action: 'payment.proof_submitted', entityType: 'Payment', entityId: paymentId,
          actorId: user.id, actorLabel: user.email,
          before: { status: order.payment!.status }, after: { status: PaymentStatus.PROOF_SUBMITTED, proofId: proof.id, orderId },
          ...ctx,
        }, tx);
      });
    } catch (error) {
      await this.storage.delete(storageKey).catch((e: unknown) => this.logger.warn(`Could not remove orphan file ${storageKey}: ${String(e)}`));
      throw error;
    }

    const [mine] = (await this.listMine(user)).filter((o) => o.reference === reference);
    return mine!;
  }

  private toDto(r: OrderRow, bank: Awaited<ReturnType<typeof loadPaymentSettings>>['bank']): MyOrderDto {
    const payment = r.payment!;
    const open = r.status === OrderStatus.PENDING_PAYMENT;
    const attemptsRemaining = Math.max(0, MAX_PROOF_ATTEMPTS - payment.proofs.length);
    return {
      reference: r.reference, status: r.status, amount: formatMoney(r.amount)!, currency: r.currency,
      dueAt: r.dueAt?.toISOString() ?? null,
      programme: r.cohort.programme.name, cohort: r.cohort.name,
      cohortStartDate: r.cohort.startDate.toISOString().slice(0, 10),
      payment: {
        status: payment.status,
        proofs: payment.proofs.map((p) => ({
          id: p.id, status: p.status, fileName: p.file.originalName, submittedAt: p.createdAt.toISOString(),
          note: p.note, rejectionReason: p.rejectionReason,
        })),
        canSubmitProof: open && REOPENABLE.includes(payment.status) && attemptsRemaining > 0,
        attemptsRemaining,
      },
      bankDetails: open ? bank : null,
    };
  }
}
