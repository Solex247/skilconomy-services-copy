import { randomInt } from 'node:crypto';
import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { Prisma } from '../generated/prisma/client.js';
import { ApplicationStatus, NotificationType, PublishStatus, WaitlistStatus } from '../generated/prisma/enums.js';
import { OutboxService } from '../notifications/outbox.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { validateAnswers } from './application-form.js';
import { computeAdmissionStatus } from './cohort-status.js';
import type {
  ApplicationReceiptDto, ApplicationStatusDto, ApplicationStatusRequestDto, CreateApplicationDto,
} from './dto/training.dto.js';

export const APPLICATION_ALERT_RECIPIENTS_KEY = 'applications.notification_emails';
const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I, easy to read out over the phone

const randomReference = (year: number) =>
  `APP-${year}-${Array.from({ length: 6 }, () => REFERENCE_ALPHABET[randomInt(REFERENCE_ALPHABET.length)]).join('')}`;

@Injectable()
export class ApplicationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService,
  ) {}

  async submit(dto: CreateApplicationDto, ctx: RequestContext): Promise<ApplicationReceiptDto> {
    // Spam trap: same success answer, nothing stored.
    if (dto.website) {
      return { reference: randomReference(new Date().getUTCFullYear()), status: ApplicationStatus.SUBMITTED, message: 'Application received.' };
    }

    const cohort = await this.prisma.cohort.findUnique({
      where: { id: dto.cohortId },
      include: { programme: { select: { id: true, name: true, status: true, applicationSchema: true } } },
    });
    if (!cohort || cohort.programme.status !== PublishStatus.PUBLISHED) {
      throw new AppException(HttpStatus.NOT_FOUND, 'COHORT_NOT_FOUND', 'Cohort not found');
    }

    const admission = computeAdmissionStatus(cohort);
    if (admission === 'CLOSED') {
      throw new AppException(HttpStatus.CONFLICT, 'APPLICATIONS_CLOSED', 'Applications are closed for this cohort');
    }

    const { value: answers, issues } = validateAnswers(cohort.programme.applicationSchema, dto.answers);
    if (issues.length) throw new ValidationException(issues);

    const waitlisted = admission === 'WAITLIST';
    const year = cohort.startDate.getUTCFullYear();

    for (let attempt = 0; attempt < 4; attempt++) {
      // One application per person per cohort. Checked first so the user gets a clear message.
      const existing = await this.prisma.application.findUnique({
        where: { cohortId_email: { cohortId: cohort.id, email: dto.email } },
        select: { reference: true },
      });
      if (existing) {
        throw new AppException(HttpStatus.CONFLICT, 'APPLICATION_EXISTS',
          'An application with this e-mail already exists for this cohort. Use your reference to check its status.');
      }

      try {
        const application = await this.prisma.$transaction(async (tx) => {
          const created = await tx.application.create({
            data: {
              reference: randomReference(year),
              cohortId: cohort.id,
              firstName: dto.firstName,
              lastName: dto.lastName,
              email: dto.email,
              phone: dto.phone,
              answers: answers as Prisma.InputJsonObject,
              status: waitlisted ? ApplicationStatus.WAITLISTED : ApplicationStatus.SUBMITTED,
              ...(waitlisted ? { waitlistEntry: { create: { cohortId: cohort.id, status: WaitlistStatus.ACTIVE } } } : {}),
            },
          });

          await this.outbox.enqueue({
            type: NotificationType.APPLICATION_RECEIVED,
            recipientEmail: created.email,
            payload: {
              firstName: created.firstName, reference: created.reference, programme: cohort.programme.name,
              cohort: cohort.name, waitlisted,
            },
            dedupeKey: `application-received:${created.id}`,
          }, tx);
          await this.queueStaffAlerts(tx, created.id, created.reference, cohort.programme.name, cohort.name);
          await this.audit.record({
            action: 'application.submitted', entityType: 'Application', entityId: created.id,
            actorLabel: 'public', after: { cohortId: cohort.id, status: created.status }, ...ctx,
          }, tx);
          return created;
        });

        return {
          reference: application.reference,
          status: application.status,
          message: waitlisted
            ? 'The cohort is full, so you have been added to the waitlist. We will contact you if a place opens.'
            : 'Application received. We will review it and contact you by e-mail.',
        };
      } catch (error) {
        // A collision on the random reference is astronomically rare; retry with a new one.
        // A concurrent duplicate (same cohort and e-mail) is caught by the check at the top of the loop.
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') continue;
        throw error;
      }
    }
    throw new AppException(HttpStatus.CONFLICT, 'APPLICATION_EXISTS', 'Could not record the application. Please try again.');
  }

  /** Lookup by reference AND e-mail. Wrong combinations all look the same, so nothing can be probed. */
  async status(dto: ApplicationStatusRequestDto): Promise<ApplicationStatusDto> {
    const app = await this.prisma.application.findFirst({
      where: { reference: dto.reference, email: dto.email },
      select: {
        reference: true, status: true, submittedAt: true,
        cohort: { select: { name: true, startDate: true, programme: { select: { name: true } } } },
      },
    });
    if (!app) throw new AppException(HttpStatus.NOT_FOUND, 'APPLICATION_NOT_FOUND', 'No application matches that reference and e-mail');
    return {
      reference: app.reference,
      status: app.status,
      programme: app.cohort.programme.name,
      cohort: app.cohort.name,
      cohortStartDate: app.cohort.startDate.toISOString().slice(0, 10),
      submittedAt: app.submittedAt.toISOString(),
    };
  }

  private async queueStaffAlerts(
    tx: Prisma.TransactionClient, applicationId: string, reference: string, programme: string, cohort: string,
  ): Promise<void> {
    const setting = await tx.platformSetting.findUnique({ where: { key: APPLICATION_ALERT_RECIPIENTS_KEY } });
    const raw = setting?.value;
    const recipients = Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string' && v.includes('@')) : [];
    for (const email of new Set(recipients.map((r) => r.trim().toLowerCase()))) {
      await this.outbox.enqueue({
        type: NotificationType.ADMIN_ALERT,
        recipientEmail: email,
        payload: { kind: 'application.submitted', applicationId, reference, programme, cohort },
        dedupeKey: `application-alert:${applicationId}:${email}`,
      }, tx);
    }
  }
}

