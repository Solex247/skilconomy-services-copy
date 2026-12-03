import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuditService } from '../audit/audit.service.js';
import { INVITATION_TTL_HOURS } from '../auth/auth.constants.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { TokenService } from '../auth/token.service.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import { generateReference } from '../common/utils/reference.js';
import type { EnvironmentVariables } from '../config/env.validation.js';
import type { Prisma } from '../generated/prisma/client.js';
import {
  ApplicationStatus, DecisionType, NotificationType, OneTimeTokenPurpose, PaymentMethod,
  UserStatus, UserType, WaitlistStatus,
} from '../generated/prisma/enums.js';
import { OutboxService } from '../notifications/outbox.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ApplicationsStaffService } from './applications-staff.service.js';
import type { DecideApplicationDto } from './dto/admissions.dto.js';
import type { ApplicationDetailDto } from './dto/applications-staff.dto.js';

/** Applications that can still receive a decision. ADMITTED, REJECTED, WITHDRAWN and ENROLLED are final here. */
const DECIDABLE: ApplicationStatus[] = [
  ApplicationStatus.SUBMITTED, ApplicationStatus.UNDER_REVIEW, ApplicationStatus.WAITLISTED,
];

export const PAYMENT_BANK_INSTRUCTIONS_KEY = 'payment.bank_instructions';
export const PAYMENT_DEADLINE_DAYS_KEY = 'payment.deadline_days';

type Tx = Prisma.TransactionClient;

const invalidState = (status: string) =>
  new AppException(HttpStatus.CONFLICT, 'INVALID_APPLICATION_STATE',
    `This application can no longer be decided (current status: ${status})`, { status });

@Injectable()
export class AdmissionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService,
    private readonly tokens: TokenService,
    private readonly staffApplications: ApplicationsStaffService,
    private readonly config: ConfigService<EnvironmentVariables, true>,
  ) {}

  /** SUBMITTED -> UNDER_REVIEW. Calling it again is harmless. */
  async startReview(id: string, actor: AuthenticatedUser, ctx: RequestContext): Promise<ApplicationDetailDto> {
    const app = await this.prisma.application.findUnique({ where: { id }, select: { status: true } });
    if (!app) throw new AppException(HttpStatus.NOT_FOUND, 'APPLICATION_NOT_FOUND', 'Application not found');
    if (app.status === ApplicationStatus.UNDER_REVIEW) return this.staffApplications.get(id);

    await this.prisma.$transaction(async (tx) => {
      const moved = await tx.application.updateMany({
        where: { id, status: ApplicationStatus.SUBMITTED },
        data: { status: ApplicationStatus.UNDER_REVIEW, reviewedById: actor.id, reviewedAt: new Date() },
      });
      if (moved.count !== 1) {
        const now = await tx.application.findUniqueOrThrow({ where: { id }, select: { status: true } });
        throw invalidState(now.status);
      }
      await this.audit.record({
        action: 'application.review_started', entityType: 'Application', entityId: id,
        actorId: actor.id, actorLabel: actor.email,
        before: { status: ApplicationStatus.SUBMITTED }, after: { status: ApplicationStatus.UNDER_REVIEW }, ...ctx,
      }, tx);
    });
    return this.staffApplications.get(id);
  }

  async decide(
    id: string, dto: DecideApplicationDto, actor: AuthenticatedUser, ctx: RequestContext,
  ): Promise<ApplicationDetailDto> {
    const reason = dto.reason?.trim() || null;
    if (dto.decision === DecisionType.REJECT && !reason) {
      throw new ValidationException([{ field: 'reason', messages: ['reason is required when rejecting an application'] }]);
    }

    const app = await this.prisma.application.findUnique({
      where: { id },
      include: { cohort: { include: { programme: true } }, waitlistEntry: true },
    });
    if (!app) throw new AppException(HttpStatus.NOT_FOUND, 'APPLICATION_NOT_FOUND', 'Application not found');
    if (!DECIDABLE.includes(app.status)) throw invalidState(app.status);

    await this.prisma.$transaction(async (tx) => {
      // Compare-and-swap on the status: if two staff members decide at the same moment, only one wins.
      const target =
        dto.decision === DecisionType.ADMIT ? ApplicationStatus.ADMITTED
        : dto.decision === DecisionType.REJECT ? ApplicationStatus.REJECTED
        : ApplicationStatus.WAITLISTED;
      const claimed = await tx.application.updateMany({
        where: { id, status: { in: DECIDABLE } },
        data: { status: target, reviewedById: actor.id, reviewedAt: new Date() },
      });
      if (claimed.count !== 1) {
        const now = await tx.application.findUniqueOrThrow({ where: { id }, select: { status: true } });
        throw invalidState(now.status);
      }

      const decision = await tx.admissionDecision.create({
        data: { applicationId: id, decision: dto.decision, reason, decidedById: actor.id },
      });

      let extra: Record<string, unknown> = {};
      if (dto.decision === DecisionType.ADMIT) extra = await this.admit(tx, app, actor);
      else if (dto.decision === DecisionType.REJECT) await this.reject(tx, app);
      else await this.waitlist(tx, app, actor);

      await this.outbox.enqueue({
        type: NotificationType.ADMISSION_DECISION,
        recipientEmail: app.email,
        recipientUserId: (extra.userId as string | undefined) ?? app.userId,
        // The internal reason is deliberately not part of this payload.
        payload: {
          firstName: app.firstName, decision: dto.decision, reference: app.reference,
          programme: app.cohort.programme.name, cohort: app.cohort.name, startDate: app.cohort.startDate.toISOString().slice(0, 10),
          ...(extra.notification as object | undefined),
        },
        dedupeKey: `admission-decision:${decision.id}`,
      }, tx);

      await this.audit.record({
        action: 'admission.decided', entityType: 'Application', entityId: id,
        actorId: actor.id, actorLabel: actor.email, reason,
        before: { status: app.status },
        after: { status: target, decision: dto.decision, ...(extra.audit as object | undefined) }, ...ctx,
      }, tx);
    });

    return this.staffApplications.get(id);
  }

  // ───────── ADMIT: student account + order + payment + invitation ─────────

  private async admit(
    tx: Tx,
    app: Prisma.ApplicationGetPayload<{ include: { cohort: { include: { programme: true } }; waitlistEntry: true } }>,
    actor: AuthenticatedUser,
  ): Promise<{ userId: string; notification: object; audit: object }> {
    const { cohort } = app;
    // Hard stop only when the cohort is truly full. Whether admitted-but-unpaid people should also
    // reserve seats is a pending product-owner decision (see prisma/SCHEMA_NOTES.md).
    if (cohort.seatsTaken >= cohort.capacity) {
      throw new AppException(HttpStatus.CONFLICT, 'COHORT_FULL', 'This cohort is full. Waitlist the applicant instead.');
    }

    let user = await tx.user.findUnique({ where: { email: app.email } });
    if (user && user.type !== UserType.STUDENT) {
      throw new AppException(HttpStatus.CONFLICT, 'EMAIL_BELONGS_TO_STAFF', 'This e-mail belongs to a staff account');
    }
    if (user?.status === UserStatus.SUSPENDED) {
      throw new AppException(HttpStatus.CONFLICT, 'ACCOUNT_SUSPENDED', 'This student account is suspended');
    }
    user ??= await tx.user.create({
      data: {
        email: app.email, firstName: app.firstName, lastName: app.lastName, phone: app.phone,
        type: UserType.STUDENT, status: UserStatus.INVITED,
      },
    });
    await tx.application.update({ where: { id: app.id }, data: { userId: user.id } });

    const settings = await tx.platformSetting.findMany({
      where: { key: { in: [PAYMENT_BANK_INSTRUCTIONS_KEY, PAYMENT_DEADLINE_DAYS_KEY] } },
    });
    const setting = (key: string) => settings.find((s) => s.key === key)?.value;
    const deadlineDays = Number(setting(PAYMENT_DEADLINE_DAYS_KEY));
    const dueAt = Number.isFinite(deadlineDays) && deadlineDays > 0 ? new Date(Date.now() + deadlineDays * 86_400_000) : null;

    const amount = cohort.feeAmount ?? cohort.programme.feeAmount;
    const currency = cohort.programme.currency;
    const order = await tx.order.create({
      data: {
        reference: generateReference('ORD', cohort.startDate.getUTCFullYear()),
        applicationId: app.id, userId: user.id, cohortId: cohort.id, amount, currency, dueAt,
        // The payment record exists from the start, so the student can see "awaiting proof".
        payment: { create: { amount, currency, method: PaymentMethod.BANK_TRANSFER } },
      },
    });

    if (app.waitlistEntry?.status === WaitlistStatus.ACTIVE) {
      await tx.waitlistEntry.update({
        where: { id: app.waitlistEntry.id }, data: { status: WaitlistStatus.PROMOTED, promotedAt: new Date() },
      });
    }

    // New (or never-activated) students set their password from an invitation link.
    let accountLink: string;
    if (user.status === UserStatus.INVITED) {
      const raw = this.tokens.randomToken();
      await tx.oneTimeToken.updateMany({
        where: { userId: user.id, purpose: OneTimeTokenPurpose.INVITATION, usedAt: null }, data: { usedAt: new Date() },
      });
      await tx.oneTimeToken.create({
        data: {
          userId: user.id, purpose: OneTimeTokenPurpose.INVITATION, tokenHash: this.tokens.hash(raw),
          expiresAt: new Date(Date.now() + INVITATION_TTL_HOURS * 3_600_000),
        },
      });
      const link = new URL(this.config.get('INVITATION_URL', { infer: true }));
      link.searchParams.set('token', raw);
      accountLink = link.toString();
    } else {
      accountLink = new URL(this.config.get('INVITATION_URL', { infer: true })).origin; // returning student: just sign in
    }

    return {
      userId: user.id,
      notification: {
        orderReference: order.reference, amount: formatMoney(order.amount), currency,
        dueAt: dueAt?.toISOString() ?? null,
        bankInstructions: setting(PAYMENT_BANK_INSTRUCTIONS_KEY) ?? null,
        accountLink, needsPassword: user.status === UserStatus.INVITED,
        invitationExpiresInHours: INVITATION_TTL_HOURS,
      },
      audit: { orderReference: order.reference, studentId: user.id, actorId: actor.id },
    };
  }

  private async reject(tx: Tx, app: { waitlistEntry: { id: string; status: WaitlistStatus } | null }): Promise<void> {
    if (app.waitlistEntry?.status === WaitlistStatus.ACTIVE) {
      await tx.waitlistEntry.update({
        where: { id: app.waitlistEntry.id }, data: { status: WaitlistStatus.REMOVED, removedAt: new Date() },
      });
    }
  }

  private async waitlist(
    tx: Tx,
    app: { id: string; cohortId: string; waitlistEntry: { id: string } | null },
    actor: AuthenticatedUser,
  ): Promise<void> {
    if (app.waitlistEntry) {
      await tx.waitlistEntry.update({
        where: { id: app.waitlistEntry.id },
        data: { status: WaitlistStatus.ACTIVE, removedAt: null, promotedAt: null },
      });
    } else {
      await tx.waitlistEntry.create({
        data: { applicationId: app.id, cohortId: app.cohortId, addedById: actor.id },
      });
    }
  }
}
