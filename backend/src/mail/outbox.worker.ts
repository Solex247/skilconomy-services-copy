import { Injectable, Logger, OnApplicationBootstrap, OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvironmentVariables } from '../config/env.validation.js';
import { NotificationStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { captureBackgroundProblem } from '../monitoring/sentry.js';
import { renderEmail, TemplateError } from './email-templates.js';
import { MailProvider, MailSendError } from './mail.provider.js';

/** Wait before retry n (1-based attempts already made). */
export const BACKOFF_SECONDS = [60, 300, 1800, 7200, 21600];
const BATCH_SIZE = 20;
const GAP_MS = 120; // Resend allows 10 requests/second
const STALE_LOCK_MINUTES = 5;
const BRAND = 'Skilconomy';

export interface RunSummary { claimed: number; sent: number; retried: number; dead: number }

interface Claimed {
  id: string; type: string; recipientEmail: string; payload: unknown; attempts: number; maxAttempts: number;
}

/**
 * Delivers queued notifications. Safe to run on several instances: rows are claimed with
 * FOR UPDATE SKIP LOCKED, and a worker that dies mid-send leaves a lock that expires and is reclaimed.
 */
@Injectable()
export class OutboxWorker implements OnApplicationBootstrap, OnApplicationShutdown {
  private readonly logger = new Logger(OutboxWorker.name);
  private timer: NodeJS.Timeout | null = null;
  /** Pause between sends (Resend allows 10 requests/second). Tests set it to 0. */
  gapMs = GAP_MS;
  private stopped = false;
  private inFlight: Promise<unknown> = Promise.resolve();

  constructor(
    private readonly prisma: PrismaService,
    private readonly provider: MailProvider,
    private readonly config: ConfigService<EnvironmentVariables, true>,
  ) {}

  onApplicationBootstrap(): void {
    const enabled = this.config.get('MAIL_WORKER_ENABLED', { infer: true });
    if (process.env.NODE_ENV === 'test' || !enabled) {
      this.logger.log('Outbox worker is off');
      return;
    }
    this.schedule(0);
  }

  async onApplicationShutdown(): Promise<void> {
    this.stopped = true;
    if (this.timer) clearTimeout(this.timer);
    await this.inFlight.catch(() => undefined);
  }

  private schedule(delayMs: number): void {
    if (this.stopped) return;
    this.timer = setTimeout(() => {
      this.inFlight = this.runOnce()
        .catch((error) => this.logger.error(`Outbox tick failed: ${error instanceof Error ? error.message : String(error)}`))
        .finally(() => this.schedule(this.config.get('MAIL_POLL_INTERVAL_MS', { infer: true })));
    }, delayMs);
    this.timer.unref();
  }

  /** One polling pass. Public so tests (and a future "send now" tool) can drive it. */
  async runOnce(): Promise<RunSummary> {
    const summary: RunSummary = { claimed: 0, sent: 0, retried: 0, dead: 0 };
    const batch = await this.claim(BATCH_SIZE);
    summary.claimed = batch.length;
    for (const [index, row] of batch.entries()) {
      if (index > 0 && this.gapMs > 0) await new Promise((resolve) => setTimeout(resolve, this.gapMs));
      const outcome = await this.deliver(row);
      summary[outcome] += 1;
    }
    return summary;
  }

  private claim(limit: number): Promise<Claimed[]> {
    return this.prisma.$queryRaw<Claimed[]>`
      UPDATE "notifications" SET
        "status" = 'PROCESSING'::"notification_status", "lockedAt" = now(), "attempts" = "attempts" + 1, "updatedAt" = now()
      WHERE "id" IN (
        SELECT "id" FROM "notifications"
        WHERE "channel" = 'EMAIL'::"notification_channel" AND (
          ("status" = 'PENDING'::"notification_status" AND "nextAttemptAt" <= now())
          OR ("status" = 'PROCESSING'::"notification_status" AND "lockedAt" < now() - make_interval(mins => ${STALE_LOCK_MINUTES}::int))
        )
        ORDER BY "nextAttemptAt" ASC
        LIMIT ${limit}
        FOR UPDATE SKIP LOCKED
      )
      RETURNING "id", "type"::text AS "type", "recipientEmail", "payload", "attempts", "maxAttempts"`;
  }

  private async deliver(row: Claimed): Promise<'sent' | 'retried' | 'dead'> {
    try {
      const rendered = renderEmail(row.type, row.payload, { brand: BRAND });
      const redirect = this.config.get('MAIL_REDIRECT_TO', { infer: true });
      const message = {
        ...rendered,
        to: redirect ?? row.recipientEmail,
        subject: redirect ? `[to: ${row.recipientEmail}] ${rendered.subject}` : rendered.subject,
        replyTo: this.config.get('MAIL_REPLY_TO', { infer: true }),
      };
      const { id } = await this.provider.send(message, row.id);
      await this.finish(row.id, { status: NotificationStatus.SENT, sentAt: new Date(), providerMessageId: id, lockedAt: null, lastError: null });
      return 'sent';
    } catch (error) {
      return this.fail(row, error);
    }
  }

  private async fail(row: Claimed, error: unknown): Promise<'retried' | 'dead'> {
    const message = (error instanceof Error ? error.message : String(error)).slice(0, 500);
    const permanent = error instanceof TemplateError || (error instanceof MailSendError && !error.retryable);
    if (permanent || row.attempts >= row.maxAttempts) {
      this.logger.error(`Notification ${row.id} (${row.type}) is DEAD: ${message}`);
      captureBackgroundProblem(`E-mail could not be delivered: ${row.type}`, { notificationId: row.id, notificationType: row.type });
      await this.finish(row.id, { status: NotificationStatus.DEAD, lastError: message, lockedAt: null });
      return 'dead';
    }
    const base = BACKOFF_SECONDS[Math.min(row.attempts, BACKOFF_SECONDS.length) - 1] ?? BACKOFF_SECONDS.at(-1)!;
    const wait = Math.max(base, error instanceof MailSendError ? (error.retryAfterSeconds ?? 0) : 0);
    this.logger.warn(`Notification ${row.id} failed (attempt ${row.attempts}/${row.maxAttempts}), retrying in ${wait}s: ${message}`);
    await this.finish(row.id, { status: NotificationStatus.PENDING, lastError: message, lockedAt: null, nextAttemptAt: new Date(Date.now() + wait * 1000) });
    return 'retried';
  }

  /** Guarded by status=PROCESSING so a reclaimed, slow worker cannot overwrite a newer outcome. */
  private finish(id: string, data: Record<string, unknown>): Promise<unknown> {
    return this.prisma.notification.updateMany({ where: { id, status: NotificationStatus.PROCESSING }, data });
  }
}
