import { randomUUID } from 'node:crypto';
import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { isValidTimeZone } from '../common/transformers/text.transformers.js';
import type { Prisma } from '../generated/prisma/client.js';
import { LeadSource, NotificationType, PublishStatus } from '../generated/prisma/enums.js';
import { OutboxService } from '../notifications/outbox.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateConsultationRequestDto, CreateServiceEnquiryDto, IntakeResultDto } from './dto/intake.dto.js';

export const LEAD_ALERT_RECIPIENTS_KEY = 'leads.notification_emails';
const DUPLICATE_WINDOW_MS = 10 * 60_000;
const MAX_ADVANCE_MS = 365 * 86_400_000;

type IntakeBase = CreateServiceEnquiryDto | CreateConsultationRequestDto;

@Injectable()
export class IntakeService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService,
  ) {}

  submitEnquiry(dto: CreateServiceEnquiryDto, ctx: RequestContext): Promise<IntakeResultDto> {
    return this.intake(LeadSource.SERVICE_ENQUIRY, dto, dto.message, ctx);
  }

  requestConsultation(dto: CreateConsultationRequestDto, ctx: RequestContext): Promise<IntakeResultDto> {
    const issues: { field: string; messages: string[] }[] = [];
    if (dto.timezone && !isValidTimeZone(dto.timezone)) {
      issues.push({ field: 'timezone', messages: ['timezone must be a valid IANA time zone, e.g. Africa/Lagos'] });
    }
    if (dto.preferredAt) {
      const at = Date.parse(dto.preferredAt);
      if (at <= Date.now() || at > Date.now() + MAX_ADVANCE_MS) {
        issues.push({ field: 'preferredAt', messages: ['preferredAt must be in the future and within one year'] });
      }
    }
    if (issues.length) throw new ValidationException(issues);

    const message = dto.message ?? (dto.topic ? `Consultation request: ${dto.topic}` : 'Consultation request');
    return this.intake(LeadSource.CONSULTATION_REQUEST, dto, message, ctx);
  }

  private async intake(
    source: LeadSource,
    dto: IntakeBase,
    message: string,
    ctx: RequestContext,
  ): Promise<IntakeResultDto> {
    const received = { message: 'Thank you. Our team will be in touch shortly.' };

    // Spam trap: a filled honeypot gets the same success answer, but nothing is stored.
    if (dto.website) return { reference: randomUUID(), ...received };

    const service = dto.serviceSlug
      ? await this.prisma.service.findFirst({
          where: { slug: dto.serviceSlug, status: PublishStatus.PUBLISHED },
          select: { id: true, name: true },
        })
      : null;
    if (dto.serviceSlug && !service) {
      throw new AppException(HttpStatus.NOT_FOUND, 'SERVICE_NOT_FOUND', 'Service not found');
    }

    // Double-clicks and retries must not create duplicate leads.
    const duplicate = await this.prisma.lead.findFirst({
      where: {
        email: dto.email,
        source,
        serviceId: service?.id ?? null,
        createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) },
      },
      select: { id: true },
    });
    if (duplicate) return { reference: duplicate.id, ...received };

    const consultation = source === LeadSource.CONSULTATION_REQUEST ? (dto as CreateConsultationRequestDto) : null;

    const lead = await this.prisma.$transaction(async (tx) => {
      const created = await tx.lead.create({
        data: {
          name: dto.name,
          email: dto.email,
          phone: dto.phone ?? null,
          company: dto.company ?? null,
          message,
          source,
          serviceId: service?.id ?? null,
          ...(consultation
            ? {
                consultations: {
                  create: {
                    topic: consultation.topic ?? null,
                    preferredAt: consultation.preferredAt ? new Date(consultation.preferredAt) : null,
                    timezone: consultation.timezone ?? null,
                  },
                },
              }
            : {}),
        },
      });

      await this.queueVisitorConfirmation(tx, {
        leadId: created.id, name: dto.name, email: dto.email, source, serviceName: service?.name ?? null,
        topic: consultation?.topic ?? null,
      });
      await this.queueStaffAlerts(tx, created.id, {
        source, name: dto.name, email: dto.email, company: dto.company ?? null,
        serviceName: service?.name ?? null, excerpt: message.slice(0, 300),
      });
      await this.audit.record({
        action: 'lead.created', entityType: 'Lead', entityId: created.id,
        actorLabel: 'public', after: { source, serviceId: service?.id ?? null }, ...ctx,
      }, tx);
      return created;
    });

    return { reference: lead.id, ...received };
  }

  /**
   * "We received your request" e-mail to the visitor. At most one per address per day, so nobody can use the
   * public form to flood an inbox (or burn our daily sending quota).
   */
  private async queueVisitorConfirmation(
    tx: Prisma.TransactionClient,
    v: { leadId: string; name: string; email: string; source: LeadSource; serviceName: string | null; topic: string | null },
  ): Promise<void> {
    await this.outbox.enqueue({
      type: NotificationType.LEAD_RECEIVED,
      recipientEmail: v.email,
      payload: { name: v.name, source: v.source, serviceName: v.serviceName, topic: v.topic },
      dedupeKey: `lead-received:${v.email}:${new Date().toISOString().slice(0, 10)}`,
    }, tx);
  }

  /** "Staff Notification" step of the flow. Recipients are a platform setting, editable without a deploy. */
  private async queueStaffAlerts(
    tx: Prisma.TransactionClient,
    leadId: string,
    summary: Record<string, unknown>,
  ): Promise<void> {
    const setting = await tx.platformSetting.findUnique({ where: { key: LEAD_ALERT_RECIPIENTS_KEY } });
    const raw = setting?.value;
    const recipients = Array.isArray(raw)
      ? raw.filter((v): v is string => typeof v === 'string' && v.includes('@'))
      : [];
    for (const email of new Set(recipients.map((r) => r.trim().toLowerCase()))) {
      await this.outbox.enqueue({
        type: NotificationType.ADMIN_ALERT,
        recipientEmail: email,
        payload: { kind: 'lead.created', leadId, ...summary },
        dedupeKey: `lead-alert:${leadId}:${email}`,
      }, tx);
    }
  }
}
