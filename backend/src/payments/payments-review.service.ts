import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import { AccountLinkService } from '../auth/account-link.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { AppException } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import {
  ApplicationStatus, NotificationType, OrderStatus, PaymentProofStatus, PaymentStatus,
} from '../generated/prisma/enums.js';
import { OutboxService } from '../notifications/outbox.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  ExtendedOrderDto, ExtendOrderDto, PaymentDetailDto, RejectPaymentDto, VerifyPaymentDto,
} from './dto/payments.dto.js';
import { PaymentsStaffService } from './payments-staff.service.js';
import { MAX_PROOF_ATTEMPTS, REJECTION_GRACE_HOURS } from './payment-settings.js';

const notReviewable = (status: string) =>
  new AppException(HttpStatus.CONFLICT, 'INVALID_PAYMENT_STATE',
    `Only a payment with a submitted proof can be reviewed (current status: ${status})`, { status });

@Injectable()
export class PaymentsReviewService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService,
    private readonly accountLinks: AccountLinkService,
    private readonly staffPayments: PaymentsStaffService,
  ) {}

  private async load(id: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
      include: {
        proofs: { select: { id: true } },
        order: {
          include: {
            user: true,
            cohort: { include: { programme: { select: { name: true } } } },
          },
        },
      },
    });
    if (!payment) throw new AppException(HttpStatus.NOT_FOUND, 'PAYMENT_NOT_FOUND', 'Payment not found');
    return payment;
  }

  /**
   * Finance confirms the money arrived. In ONE transaction: payment VERIFIED, proof ACCEPTED, order PAID,
   * a seat taken, the enrolment created, the application ENROLLED, and the confirmation e-mail queued.
   * If the cohort filled up in the meantime, the whole thing rolls back with 409 COHORT_FULL and the payment
   * stays PROOF_SUBMITTED so Finance and Admissions can move the student to the next cohort or refund.
   */
  async verify(id: string, dto: VerifyPaymentDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<PaymentDetailDto> {
    const payment = await this.load(id);
    if (payment.status !== PaymentStatus.PROOF_SUBMITTED) throw notReviewable(payment.status);
    const { order } = payment;

    await this.prisma.$transaction(async (tx) => {
      const now = new Date();
      // Compare-and-swap: two Finance officers verifying together can only both succeed once.
      const claimed = await tx.payment.updateMany({
        where: { id, status: PaymentStatus.PROOF_SUBMITTED },
        data: {
          status: PaymentStatus.VERIFIED, verifiedById: actor.id, verifiedAt: now,
          rejectionReason: null, rejectedById: null, rejectedAt: null,
        },
      });
      if (claimed.count !== 1) {
        const current = await tx.payment.findUniqueOrThrow({ where: { id }, select: { status: true } });
        throw notReviewable(current.status);
      }

      await tx.paymentProof.updateMany({
        where: { paymentId: id, status: PaymentProofStatus.PENDING_REVIEW },
        data: { status: PaymentProofStatus.ACCEPTED, reviewedById: actor.id, reviewedAt: now },
      });

      const paid = await tx.order.updateMany({
        where: { id: order.id, status: OrderStatus.PENDING_PAYMENT },
        data: { status: OrderStatus.PAID, paidAt: now },
      });
      if (paid.count !== 1) {
        throw new AppException(HttpStatus.CONFLICT, 'ORDER_NOT_PAYABLE', `This order is ${order.status.toLowerCase()} and cannot be marked paid`);
      }

      // Atomic seat grab. The database CHECK (seatsTaken <= capacity) backs this up.
      const seat = await tx.$executeRaw`
        UPDATE "cohorts" SET "seatsTaken" = "seatsTaken" + 1, "updatedAt" = now()
        WHERE "id" = ${order.cohortId}::uuid AND "seatsTaken" < "capacity"`;
      if (seat !== 1) {
        throw new AppException(HttpStatus.CONFLICT, 'COHORT_FULL',
          'The cohort filled up before this payment was verified. Move the student to another cohort or refund them.');
      }

      const enrolled = await tx.application.updateMany({
        where: { id: order.applicationId, status: ApplicationStatus.ADMITTED },
        data: { status: ApplicationStatus.ENROLLED },
      });
      if (enrolled.count !== 1) {
        throw new AppException(HttpStatus.CONFLICT, 'INVALID_APPLICATION_STATE', 'The application is no longer in the admitted state');
      }

      // The unique keys (application, payment, student + cohort) make a duplicate enrolment impossible.
      const enrollment = await tx.enrollment.create({
        data: {
          userId: order.userId, cohortId: order.cohortId, applicationId: order.applicationId, paymentId: id,
          createdById: actor.id,
        },
      });

      const account = await this.accountLinks.forStudent(tx, order.user);
      await this.outbox.enqueue({
        type: NotificationType.ENROLLMENT_CONFIRMED, recipientEmail: order.user.email, recipientUserId: order.userId,
        payload: {
          firstName: order.user.firstName, programme: order.cohort.programme.name, cohort: order.cohort.name,
          startDate: order.cohort.startDate.toISOString().slice(0, 10), orderReference: order.reference,
          amount: formatMoney(order.amount), currency: order.currency,
          accountLink: account.link, needsPassword: account.needsPassword,
        },
        dedupeKey: `enrollment-confirmed:${enrollment.id}`,
      }, tx);

      await this.audit.record({
        action: 'payment.verified', entityType: 'Payment', entityId: id, actorId: actor.id, actorLabel: actor.email,
        reason: dto.note ?? null,
        before: { status: PaymentStatus.PROOF_SUBMITTED }, after: { status: PaymentStatus.VERIFIED, orderReference: order.reference, enrollmentId: enrollment.id },
        ...ctx,
      }, tx);
    });

    return this.staffPayments.get(id);
  }

  /** Finance cannot match the transfer. The student sees the reason and may send a new proof. */
  async reject(id: string, dto: RejectPaymentDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<PaymentDetailDto> {
    const reason = dto.reason.trim();
    const payment = await this.load(id);
    if (payment.status !== PaymentStatus.PROOF_SUBMITTED) throw notReviewable(payment.status);
    const { order } = payment;

    await this.prisma.$transaction(async (tx) => {
      const now = new Date();
      const claimed = await tx.payment.updateMany({
        where: { id, status: PaymentStatus.PROOF_SUBMITTED },
        data: { status: PaymentStatus.REJECTED, rejectionReason: reason, rejectedById: actor.id, rejectedAt: now },
      });
      if (claimed.count !== 1) {
        const current = await tx.payment.findUniqueOrThrow({ where: { id }, select: { status: true } });
        throw notReviewable(current.status);
      }
      await tx.paymentProof.updateMany({
        where: { paymentId: id, status: PaymentProofStatus.PENDING_REVIEW },
        data: { status: PaymentProofStatus.REJECTED, rejectionReason: reason, reviewedById: actor.id, reviewedAt: now },
      });

      const attemptsLeft = Math.max(0, MAX_PROOF_ATTEMPTS - payment.proofs.length);

      // Grace period: a rejection close to the deadline must not leave the student with no time to fix it.
      let dueAt = order.dueAt;
      const graceEnd = new Date(now.getTime() + REJECTION_GRACE_HOURS * 3_600_000);
      if (attemptsLeft > 0 && dueAt && dueAt < graceEnd) {
        await tx.order.updateMany({ where: { id: order.id, status: OrderStatus.PENDING_PAYMENT }, data: { dueAt: graceEnd } });
        dueAt = graceEnd;
      }

      await this.outbox.enqueue({
        type: NotificationType.PAYMENT_REJECTED, recipientEmail: order.user.email, recipientUserId: order.userId,
        payload: {
          firstName: order.user.firstName, orderReference: order.reference, reason,
          dueAt: dueAt?.toISOString() ?? null, attemptsRemaining: attemptsLeft,
        },
        dedupeKey: `payment-rejected:${id}:${payment.proofs.length}`,
      }, tx);

      await this.audit.record({
        action: 'payment.rejected', entityType: 'Payment', entityId: id, actorId: actor.id, actorLabel: actor.email, reason,
        before: { status: PaymentStatus.PROOF_SUBMITTED }, after: { status: PaymentStatus.REJECTED, orderReference: order.reference, dueAt: dueAt?.toISOString() ?? null },
        ...ctx,
      }, tx);
    });

    return this.staffPayments.get(id);
  }

  /** Admissions gives an applicant more time, or reopens an expired offer. Seats are still only taken at verification. */
  async extendOrder(orderId: string, dto: ExtendOrderDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<ExtendedOrderDto> {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      select: {
        id: true, reference: true, status: true, dueAt: true, userId: true,
        user: true, cohort: { select: { name: true, programme: { select: { name: true } } } },
      },
    });
    if (!order) throw new AppException(HttpStatus.NOT_FOUND, 'ORDER_NOT_FOUND', 'Order not found');

    const dueAt = new Date(Date.now() + dto.days * 86_400_000);
    await this.prisma.$transaction(async (tx) => {
      const moved = await tx.order.updateMany({
        where: { id: orderId, status: { in: [OrderStatus.PENDING_PAYMENT, OrderStatus.EXPIRED] } },
        data: { status: OrderStatus.PENDING_PAYMENT, dueAt },
      });
      if (moved.count !== 1) {
        const current = await tx.order.findUniqueOrThrow({ where: { id: orderId }, select: { status: true } });
        throw new AppException(HttpStatus.CONFLICT, 'ORDER_NOT_EXTENDABLE', `A ${current.status.toLowerCase()} order cannot be extended`, { status: current.status });
      }
      const account = await this.accountLinks.forStudent(tx, order.user);
      await this.outbox.enqueue({
        type: NotificationType.ORDER_EXTENDED, recipientEmail: order.user.email, recipientUserId: order.userId,
        payload: {
          firstName: order.user.firstName, orderReference: order.reference, dueAt: dueAt.toISOString(),
          programme: order.cohort.programme.name, cohort: order.cohort.name,
          accountLink: account.link, needsPassword: account.needsPassword,
        },
        dedupeKey: `order-extended:${orderId}:${dueAt.getTime()}`,
      }, tx);
      await this.audit.record({
        action: 'order.extended', entityType: 'Order', entityId: orderId, actorId: actor.id, actorLabel: actor.email,
        reason: dto.reason, before: { status: order.status, dueAt: order.dueAt?.toISOString() ?? null },
        after: { status: OrderStatus.PENDING_PAYMENT, dueAt: dueAt.toISOString() }, ...ctx,
      }, tx);
    });
    return { reference: order.reference, status: OrderStatus.PENDING_PAYMENT, dueAt: dueAt.toISOString() };
  }
}
