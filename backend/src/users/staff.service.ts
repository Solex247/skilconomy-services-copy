import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuditService } from '../audit/audit.service.js';
import { INVITATION_TTL_HOURS } from '../auth/auth.constants.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { TokenService } from '../auth/token.service.js';
import { AppException } from '../common/exceptions/app.exception.js';
import type { EnvironmentVariables } from '../config/env.validation.js';
import { NotificationType, OneTimeTokenPurpose, UserStatus, UserType } from '../generated/prisma/enums.js';
import { OutboxService } from '../notifications/outbox.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { InviteStaffDto, RoleDto, StaffDto } from './dto/invite-staff.dto.js';

@Injectable()
export class StaffService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tokens: TokenService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService,
    private readonly config: ConfigService<EnvironmentVariables, true>,
  ) {}

  listRoles(): Promise<RoleDto[]> {
    return this.prisma.role.findMany({
      select: { key: true, name: true, description: true },
      orderBy: { name: 'asc' },
    });
  }

  /** Public sign-up for staff does not exist: an authorised person invites them. */
  async invite(dto: InviteStaffDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<StaffDto> {
    const roles = await this.prisma.role.findMany({ where: { key: { in: dto.roles } } });
    if (roles.length !== dto.roles.length) {
      const known = new Set(roles.map((r) => r.key));
      throw new AppException(HttpStatus.UNPROCESSABLE_ENTITY, 'UNKNOWN_ROLE', 'One or more roles do not exist', {
        unknown: dto.roles.filter((key) => !known.has(key)),
      });
    }
    if (await this.prisma.user.findUnique({ where: { email: dto.email }, select: { id: true } })) {
      throw new AppException(HttpStatus.CONFLICT, 'EMAIL_IN_USE', 'A user with this e-mail already exists');
    }

    const rawToken = this.tokens.randomToken();
    const link = new URL(this.config.get('INVITATION_URL', { infer: true }));
    link.searchParams.set('token', rawToken);

    const user = await this.prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          email: dto.email,
          firstName: dto.firstName.trim(),
          lastName: dto.lastName.trim(),
          type: UserType.STAFF,
          status: UserStatus.INVITED,
          invitedById: actor.id,
          userRoles: { create: roles.map((role) => ({ roleId: role.id, assignedById: actor.id })) },
        },
      });
      await tx.oneTimeToken.create({
        data: {
          userId: created.id,
          purpose: OneTimeTokenPurpose.INVITATION,
          tokenHash: this.tokens.hash(rawToken),
          expiresAt: new Date(Date.now() + INVITATION_TTL_HOURS * 3_600_000),
        },
      });
      await this.outbox.enqueue({
        type: NotificationType.INVITATION,
        recipientEmail: created.email,
        recipientUserId: created.id,
        payload: { firstName: created.firstName, link: link.toString(), expiresInHours: INVITATION_TTL_HOURS },
      }, tx);
      await this.audit.record({
        action: 'staff.invited', entityType: 'User', entityId: created.id,
        actorId: actor.id, actorLabel: actor.email,
        after: { email: created.email, roles: dto.roles }, ...ctx,
      }, tx);
      return created;
    });

    return {
      id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName,
      status: user.status, roles: dto.roles,
    };
  }
}
