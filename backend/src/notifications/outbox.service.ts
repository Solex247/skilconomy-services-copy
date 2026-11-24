import { Injectable } from '@nestjs/common';
import type { Prisma, PrismaClient } from '../generated/prisma/client.js';
import type { NotificationType } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';

export interface OutboxMessage {
  type: NotificationType;
  recipientEmail: string;
  recipientUserId?: string | null;
  payload: Record<string, unknown>;
  /** Makes enqueueing idempotent, e.g. "payment-verified:<paymentId>". */
  dedupeKey?: string;
}

export type OutboxClient = Pick<PrismaClient, 'notification'>;

/** Writes e-mails to the outbox table. The delivery worker (later step) sends them. */
@Injectable()
export class OutboxService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Call inside the same transaction as the business change, passing `tx`.
   * Uses INSERT ... ON CONFLICT DO NOTHING, so a repeated dedupeKey is silently skipped and
   * never aborts the surrounding transaction.
   */
  async enqueue(message: OutboxMessage, tx?: OutboxClient): Promise<void> {
    const client = tx ?? this.prisma;
    await client.notification.createMany({
      data: [
        {
          type: message.type,
          recipientEmail: message.recipientEmail,
          recipientUserId: message.recipientUserId ?? null,
          payload: message.payload as Prisma.InputJsonValue,
          dedupeKey: message.dedupeKey ?? null,
        },
      ],
      skipDuplicates: true,
    });
  }
}
