import { Injectable } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import type { PrismaClient } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

export interface AuditEntry {
  action: string; // e.g. "payment.verified"
  entityType: string; // e.g. "Payment"
  entityId?: string | null;
  actorId?: string | null; // null = system or anonymous
  actorLabel?: string | null; // email snapshot
  before?: unknown;
  after?: unknown;
  reason?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
  requestId?: string | null;
}

/** Anything with an auditLog delegate: the PrismaService or a transaction client. */
export type AuditClient = Pick<PrismaClient, 'auditLog'>;

const toJson = (value: unknown) =>
  value === undefined || value === null ? Prisma.JsonNull : (JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue);

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Pass `tx` for business changes so the audit row commits or rolls back with them.
   * Never put secrets (passwords, tokens, hashes) in before/after.
   */
  async record(entry: AuditEntry, tx?: AuditClient): Promise<void> {
    const client = tx ?? this.prisma;
    await client.auditLog.create({
      data: {
        action: entry.action,
        entityType: entry.entityType,
        entityId: entry.entityId ?? null,
        actorId: entry.actorId ?? null,
        actorLabel: entry.actorLabel ?? null,
        before: toJson(entry.before),
        after: toJson(entry.after),
        reason: entry.reason ?? null,
        ipAddress: entry.ipAddress ?? null,
        userAgent: entry.userAgent ?? null,
        requestId: entry.requestId ?? null,
      },
    });
  }
}
