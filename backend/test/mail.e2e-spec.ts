import { randomUUID } from 'node:crypto';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { NotificationStatus, NotificationType } from '../src/generated/prisma/enums.js';
import { MailProvider, MailSendError } from '../src/mail/mail.provider.js';
import type { EmailMessage } from '../src/mail/mail.provider.js';
import { OutboxWorker } from '../src/mail/outbox.worker.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

/** Fake provider: behaviour is chosen by the recipient prefix, so rows from other test files are always "sent". */
class FakeMail extends MailProvider {
  sent: Array<{ message: EmailMessage; key: string }> = [];
  async send(message: EmailMessage, key: string) {
    const to = message.to;
    if (to.startsWith('transient-')) throw new MailSendError('temporary outage', true);
    if (to.startsWith('permanent-')) throw new MailSendError('invalid address', false);
    this.sent.push({ message, key });
    return { id: `fake-${key}` };
  }
}

describe('Outbox worker (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let worker: OutboxWorker;
  const fake = new FakeMail();
  const run = randomUUID().slice(0, 8);

  const queue = (prefix: string, extra: Record<string, unknown> = {}) =>
    prisma.notification.create({
      data: {
        type: NotificationType.PASSWORD_RESET, recipientEmail: `${prefix}${run}@test.local`,
        payload: { firstName: 'Ada', link: 'https://x.test/reset?t=1', expiresInMinutes: 60 }, ...extra,
      },
    });
  /** Other test files leave rows in the shared test DB, so keep going until nothing more is due. */
  const drain = async (): Promise<number> => {
    let claimed = 0;
    for (let i = 0; i < 100; i++) {
      const { claimed: n } = await worker.runOnce();
      if (n === 0) break;
      claimed += n;
    }
    return claimed;
  };
  const reload = (id: string) => prisma.notification.findUniqueOrThrow({ where: { id } });

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(MailProvider).useValue(fake).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    await app.init();
    prisma = app.get(PrismaService);
    worker = app.get(OutboxWorker);
    worker.gapMs = 0;
  });
  beforeEach(() => { fake.sent = []; });
  afterAll(async () => { await app.close(); });

  it('sends a pending e-mail and marks it SENT', async () => {
    const n = await queue('ok-');
    expect(await drain()).toBeGreaterThanOrEqual(1);
    const row = await reload(n.id);
    expect(row.status).toBe(NotificationStatus.SENT);
    expect(row.attempts).toBe(1);
    expect(row.providerMessageId).toBe(`fake-${n.id}`);
    expect(row.sentAt).not.toBeNull();
    const delivered = fake.sent.find((s) => s.key === n.id);
    expect(delivered?.message.subject).toBe('Reset your password');
    expect(delivered?.message.text).toContain('https://x.test/reset?t=1');
  });

  it('does not send the same e-mail twice', async () => {
    const n = await queue('once-');
    await drain();
    await drain();
    expect(fake.sent.filter((s) => s.key === n.id)).toHaveLength(1);
  });

  it('does not pick up e-mails scheduled for later', async () => {
    const n = await queue('later-', { nextAttemptAt: new Date(Date.now() + 3_600_000) });
    await drain();
    expect((await reload(n.id)).status).toBe(NotificationStatus.PENDING);
  });

  it('retries a temporary failure with backoff', async () => {
    const n = await queue('transient-');
    await drain();
    const row = await reload(n.id);
    expect(row.status).toBe(NotificationStatus.PENDING);
    expect(row.attempts).toBe(1);
    expect(row.lastError).toContain('temporary outage');
    expect(row.nextAttemptAt.getTime()).toBeGreaterThan(Date.now() + 30_000);
    expect(row.lockedAt).toBeNull();
  });

  it('goes DEAD after max attempts', async () => {
    const n = await queue('transient-', { attempts: 4, maxAttempts: 5 });
    await drain();
    expect((await reload(n.id)).status).toBe(NotificationStatus.DEAD);
  });

  it('goes DEAD immediately on a permanent failure', async () => {
    const n = await queue('permanent-');
    await drain();
    const row = await reload(n.id);
    expect(row.status).toBe(NotificationStatus.DEAD);
    expect(row.attempts).toBe(1);
  });

  it('goes DEAD when the payload cannot be rendered', async () => {
    const n = await queue('badpayload-', { payload: {} });
    await drain();
    const row = await reload(n.id);
    expect(row.status).toBe(NotificationStatus.DEAD);
    expect(row.lastError).toContain('link');
  });

  it('reclaims an e-mail stuck in PROCESSING after a crash', async () => {
    const n = await queue('stale-', { status: NotificationStatus.PROCESSING, lockedAt: new Date(Date.now() - 10 * 60_000), attempts: 1 });
    await drain();
    const row = await reload(n.id);
    expect(row.status).toBe(NotificationStatus.SENT);
    expect(row.attempts).toBe(2);
  });

  it('leaves a fresh PROCESSING lock alone', async () => {
    const n = await queue('fresh-', { status: NotificationStatus.PROCESSING, lockedAt: new Date(), attempts: 1 });
    await drain();
    expect((await reload(n.id)).status).toBe(NotificationStatus.PROCESSING);
    expect(fake.sent.find((s) => s.key === n.id)).toBeUndefined();
  });
});
