import { Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { Prisma } from '../generated/prisma/client.js';
import { OrderStatus, PaymentStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';

/**
 * Unpaid admission offers lapse at Order.dueAt. An order whose proof is waiting for Finance is never
 * expired: the applicant did their part in time. Admissions can reopen an expired order later.
 *
 * Expiry is applied lazily whenever an order is read or a proof is uploaded, so it is always correct
 * without a scheduler. A periodic job can call expireOverdue() to tidy the rest (added with the worker).
 */
@Injectable()
export class OrderExpiryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async expireOverdue(extraWhere: Prisma.OrderWhereInput = {}): Promise<number> {
    const overdue = await this.prisma.order.findMany({
      where: {
        ...extraWhere,
        status: OrderStatus.PENDING_PAYMENT,
        dueAt: { lt: new Date() },
        payment: { is: { status: { in: [PaymentStatus.AWAITING_PROOF, PaymentStatus.REJECTED] } } },
      },
      select: { id: true },
    });

    let expired = 0;
    for (const { id } of overdue) {
      // Compare-and-swap so a proof submitted a moment ago still wins.
      const done = await this.prisma.$transaction(async (tx) => {
        const res = await tx.order.updateMany({
          where: {
            id, status: OrderStatus.PENDING_PAYMENT, dueAt: { lt: new Date() },
            payment: { is: { status: { in: [PaymentStatus.AWAITING_PROOF, PaymentStatus.REJECTED] } } },
          },
          data: { status: OrderStatus.EXPIRED },
        });
        if (res.count !== 1) return false;
        await this.audit.record({
          action: 'order.expired', entityType: 'Order', entityId: id,
          before: { status: OrderStatus.PENDING_PAYMENT }, after: { status: OrderStatus.EXPIRED },
        }, tx);
        return true;
      });
      if (done) expired += 1;
    }
    return expired;
  }
}
