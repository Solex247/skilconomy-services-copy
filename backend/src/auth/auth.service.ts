import { HttpStatus, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuditService } from '../audit/audit.service.js';
import { AppException } from '../common/exceptions/app.exception.js';
import type { EnvironmentVariables } from '../config/env.validation.js';
import { NotificationType, OneTimeTokenPurpose, UserStatus } from '../generated/prisma/enums.js';
import { OutboxService } from '../notifications/outbox.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { REFRESH_REUSE_GRACE_MS } from './auth.constants.js';
import type { AuthenticatedUser } from './auth.types.js';
import type { RequestContext } from './decorators/auth.decorators.js';
import type { AuthUserDto } from './dto/auth.dto.js';
import { PasswordService } from './password.service.js';
import { TokenService } from './token.service.js';

export interface IssuedTokens {
  accessToken: string;
  refreshToken: string;
  csrfToken: string;
  refreshExpiresAt: Date;
  accessExpiresAt: Date;
}

export interface LoginResult {
  user: AuthUserDto;
  tokens: IssuedTokens;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const unauthorized = (code: string, message: string) =>
  new AppException(HttpStatus.UNAUTHORIZED, code, message);
const invalidCredentials = () => unauthorized('INVALID_CREDENTIALS', 'Incorrect email or password');
const invalidToken = () =>
  new AppException(HttpStatus.BAD_REQUEST, 'INVALID_OR_EXPIRED_TOKEN', 'This link is invalid or has expired');

const minutes = (n: number) => n * 60_000;
const days = (n: number) => n * 86_400_000;

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly passwords: PasswordService,
    private readonly tokens: TokenService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService,
    private readonly config: ConfigService<EnvironmentVariables, true>,
  ) {}

  private cfg<K extends keyof EnvironmentVariables>(key: K): EnvironmentVariables[K] {
    return this.config.get(key, { infer: true });
  }

  // ───────────────────────── login ─────────────────────────

  async login(email: string, password: string, ctx: RequestContext): Promise<LoginResult> {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { userRoles: { include: { role: { include: { permissions: { include: { permission: true } } } } } } },
    });
    const now = new Date();

    if (user?.lockedUntil && user.lockedUntil > now) {
      await this.passwords.verify(null, password); // same cost as a normal attempt
      throw new AppException(HttpStatus.TOO_MANY_REQUESTS, 'ACCOUNT_LOCKED', 'Too many failed attempts. Try again later.', {
        retryAfterSeconds: Math.ceil((user.lockedUntil.getTime() - now.getTime()) / 1000),
      });
    }

    const passwordOk = await this.passwords.verify(user?.passwordHash ?? null, password);
    if (!user || !passwordOk) {
      if (user) await this.registerFailedLogin(user.id, user.email, ctx);
      else this.logger.warn(`Failed login for unknown account (request ${ctx.requestId})`);
      throw invalidCredentials();
    }
    if (user.status === UserStatus.SUSPENDED) {
      throw new AppException(HttpStatus.FORBIDDEN, 'ACCOUNT_SUSPENDED', 'This account has been suspended');
    }
    if (user.status !== UserStatus.ACTIVE) throw invalidCredentials();

    await this.prisma.user.update({
      where: { id: user.id },
      data: { failedLoginCount: 0, lockedUntil: null, lastLoginAt: now },
    });
    const tokens = await this.createSession(user.id, ctx);
    await this.audit.record({
      action: 'auth.login', entityType: 'User', entityId: user.id,
      actorId: user.id, actorLabel: user.email, ...ctx,
    });

    return {
      tokens,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        type: user.type,
        roles: user.userRoles.map((ur) => ur.role.key),
        permissions: [...new Set(user.userRoles.flatMap((ur) => ur.role.permissions.map((rp) => rp.permission.key)))],
      },
    };
  }

  private async registerFailedLogin(userId: string, email: string, ctx: RequestContext): Promise<void> {
    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: { failedLoginCount: { increment: 1 } },
      select: { failedLoginCount: true },
    });
    if (updated.failedLoginCount >= this.cfg('LOGIN_MAX_ATTEMPTS')) {
      await this.prisma.user.update({
        where: { id: userId },
        data: {
          failedLoginCount: 0,
          lockedUntil: new Date(Date.now() + minutes(this.cfg('LOGIN_LOCKOUT_MINUTES'))),
        },
      });
      await this.audit.record({
        action: 'auth.account_locked', entityType: 'User', entityId: userId,
        actorId: userId, actorLabel: email, ...ctx,
      });
    }
  }

  // ───────────────────────── sessions and tokens ─────────────────────────

  private async createSession(userId: string, ctx: RequestContext): Promise<IssuedTokens> {
    const secret = this.tokens.randomToken();
    const refreshExpiresAt = new Date(Date.now() + days(this.cfg('REFRESH_TOKEN_TTL_DAYS')));
    const session = await this.prisma.session.create({
      data: {
        userId,
        refreshTokenHash: this.tokens.hash(secret),
        userAgent: ctx.userAgent,
        ipAddress: ctx.ipAddress,
        expiresAt: refreshExpiresAt,
      },
    });
    return this.buildTokens(userId, session.id, secret, refreshExpiresAt);
  }

  private async buildTokens(userId: string, sessionId: string, secret: string, refreshExpiresAt: Date): Promise<IssuedTokens> {
    return {
      accessToken: await this.tokens.signAccessToken({ userId, sessionId }),
      refreshToken: `${sessionId}.${secret}`,
      csrfToken: this.tokens.randomToken(),
      refreshExpiresAt,
      accessExpiresAt: new Date(Date.now() + this.tokens.accessTtlMs),
    };
  }

  private parseRefreshToken(raw: string | undefined): { sessionId: string; secret: string } | null {
    if (!raw || raw.length > 200) return null;
    const dot = raw.indexOf('.');
    if (dot !== 36) return null;
    const sessionId = raw.slice(0, dot);
    const secret = raw.slice(dot + 1);
    return UUID.test(sessionId) && secret.length >= 20 ? { sessionId, secret } : null;
  }

  /** Rotates the refresh token. A token that was already rotated and is replayed revokes the session. */
  async refresh(rawToken: string | undefined, ctx: RequestContext): Promise<IssuedTokens> {
    const parsed = this.parseRefreshToken(rawToken);
    if (!parsed) throw unauthorized('REFRESH_TOKEN_INVALID', 'Invalid refresh token');

    const session = await this.prisma.session.findUnique({
      where: { id: parsed.sessionId },
      include: { user: { select: { id: true, email: true, status: true } } },
    });
    const now = new Date();
    if (!session || session.revokedAt || session.expiresAt <= now) {
      throw unauthorized('REFRESH_TOKEN_INVALID', 'Invalid refresh token');
    }

    const presented = this.tokens.hash(parsed.secret);
    const isCurrent = this.tokens.safeEqual(presented, session.refreshTokenHash);
    const isPrevious =
      !isCurrent && session.previousRefreshTokenHash !== null &&
      this.tokens.safeEqual(presented, session.previousRefreshTokenHash);

    if (isPrevious) {
      if (now.getTime() - session.lastUsedAt.getTime() < REFRESH_REUSE_GRACE_MS) {
        // Two tabs refreshed at once; the browser already holds the newer cookie. Not an attack.
        throw unauthorized('REFRESH_TOKEN_ROTATED', 'Token was just rotated; retry with the new cookie');
      }
      await this.revokeSession(session.id, 'TOKEN_REUSE');
      await this.audit.record({
        action: 'auth.refresh_token_reuse', entityType: 'Session', entityId: session.id,
        actorId: session.user.id, actorLabel: session.user.email, ...ctx,
      });
      throw unauthorized('REFRESH_TOKEN_REUSED', 'Session revoked; please sign in again');
    }
    if (!isCurrent) throw unauthorized('REFRESH_TOKEN_INVALID', 'Invalid refresh token');

    if (session.user.status !== UserStatus.ACTIVE) {
      await this.revokeSession(session.id, 'USER_NOT_ACTIVE');
      throw unauthorized('REFRESH_TOKEN_INVALID', 'Invalid refresh token');
    }

    const hardLimit = session.createdAt.getTime() + days(this.cfg('SESSION_MAX_DAYS'));
    const expiresAtMs = Math.min(now.getTime() + days(this.cfg('REFRESH_TOKEN_TTL_DAYS')), hardLimit);
    if (expiresAtMs <= now.getTime()) {
      await this.revokeSession(session.id, 'MAX_AGE');
      throw unauthorized('REFRESH_TOKEN_INVALID', 'Session expired; please sign in again');
    }
    const refreshExpiresAt = new Date(expiresAtMs);

    const secret = this.tokens.randomToken();
    // Compare-and-swap: only one concurrent request can win this rotation.
    const rotated = await this.prisma.session.updateMany({
      where: { id: session.id, refreshTokenHash: session.refreshTokenHash, revokedAt: null },
      data: {
        refreshTokenHash: this.tokens.hash(secret),
        previousRefreshTokenHash: session.refreshTokenHash,
        lastUsedAt: now,
        expiresAt: refreshExpiresAt,
        ...(ctx.ipAddress ? { ipAddress: ctx.ipAddress } : {}),
      },
    });
    if (rotated.count !== 1) {
      throw unauthorized('REFRESH_TOKEN_ROTATED', 'Token was just rotated; retry with the new cookie');
    }
    return this.buildTokens(session.user.id, session.id, secret, refreshExpiresAt);
  }

  private async revokeSession(sessionId: string, reason: string): Promise<void> {
    await this.prisma.session.updateMany({
      where: { id: sessionId, revokedAt: null },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
  }

  /** Never throws: logging out with a dead or missing session must still clear the cookies. */
  async logout(rawRefresh: string | undefined, accessToken: string | undefined, ctx: RequestContext): Promise<void> {
    let sessionId: string | null = null;
    const parsed = this.parseRefreshToken(rawRefresh);
    if (parsed) {
      const session = await this.prisma.session.findUnique({ where: { id: parsed.sessionId } });
      const hash = this.tokens.hash(parsed.secret);
      if (
        session &&
        (this.tokens.safeEqual(hash, session.refreshTokenHash) ||
          (session.previousRefreshTokenHash !== null && this.tokens.safeEqual(hash, session.previousRefreshTokenHash)))
      ) {
        sessionId = session.id;
      }
    }
    if (!sessionId && accessToken) {
      sessionId = (await this.tokens.verifyAccessToken(accessToken))?.sessionId ?? null;
    }
    if (!sessionId) return;

    const result = await this.prisma.session.updateMany({
      where: { id: sessionId, revokedAt: null },
      data: { revokedAt: new Date(), revokedReason: 'LOGOUT' },
    });
    if (result.count === 1) {
      const session = await this.prisma.session.findUnique({
        where: { id: sessionId }, select: { userId: true, user: { select: { email: true } } },
      });
      await this.audit.record({
        action: 'auth.logout', entityType: 'Session', entityId: sessionId,
        actorId: session?.userId ?? null, actorLabel: session?.user.email ?? null, ...ctx,
      });
    }
  }

  async logoutAll(user: AuthenticatedUser, ctx: RequestContext): Promise<void> {
    await this.prisma.session.updateMany({
      where: { userId: user.id, revokedAt: null },
      data: { revokedAt: new Date(), revokedReason: 'LOGOUT_ALL' },
    });
    await this.audit.record({
      action: 'auth.logout_all', entityType: 'User', entityId: user.id,
      actorId: user.id, actorLabel: user.email, ...ctx,
    });
  }

  // ───────────────────────── passwords ─────────────────────────

  private assertPasswordAcceptable(password: string, email: string): void {
    const lower = password.toLowerCase();
    const localPart = email.split('@')[0]!.toLowerCase();
    if (lower === email.toLowerCase() || (localPart.length >= 4 && lower.includes(localPart))) {
      throw new AppException(
        HttpStatus.UNPROCESSABLE_ENTITY,
        'WEAK_PASSWORD',
        'Password must not contain your e-mail address',
      );
    }
  }

  private async findUsableToken(rawToken: string, purpose: OneTimeTokenPurpose) {
    const token = await this.prisma.oneTimeToken.findUnique({
      where: { tokenHash: this.tokens.hash(rawToken) },
      include: { user: true },
    });
    if (!token || token.purpose !== purpose || token.usedAt || token.expiresAt <= new Date()) throw invalidToken();
    return token;
  }

  /** Staff and admitted students set their first password from the e-mailed invitation link. */
  async acceptInvitation(rawToken: string, password: string, ctx: RequestContext): Promise<void> {
    const token = await this.findUsableToken(rawToken, OneTimeTokenPurpose.INVITATION);
    if (token.user.status !== UserStatus.INVITED) throw invalidToken();
    this.assertPasswordAcceptable(password, token.user.email);

    const passwordHash = await this.passwords.hash(password);
    await this.prisma.$transaction(async (tx) => {
      const claimed = await tx.oneTimeToken.updateMany({
        where: { id: token.id, usedAt: null },
        data: { usedAt: new Date() },
      });
      if (claimed.count !== 1) throw invalidToken();
      await tx.user.update({
        where: { id: token.userId },
        data: { passwordHash, status: UserStatus.ACTIVE, emailVerifiedAt: new Date() },
      });
      await this.audit.record({
        action: 'auth.invitation_accepted', entityType: 'User', entityId: token.userId,
        actorId: token.userId, actorLabel: token.user.email, ...ctx,
      }, tx);
    });
  }

  /** Always succeeds from the caller's point of view, so it cannot be used to discover accounts. */
  async forgotPassword(email: string, ctx: RequestContext): Promise<void> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) return;
    // Never activated (or the invitation expired): send a fresh activation link instead of doing nothing.
    if (user.status === UserStatus.INVITED) return this.resendInvitation(user, ctx);
    if (user.status !== UserStatus.ACTIVE) return;

    const resetMinutes = this.cfg('PASSWORD_RESET_TTL_MINUTES');
    const rawToken = this.tokens.randomToken();
    await this.prisma.$transaction(async (tx) => {
      await tx.oneTimeToken.updateMany({
        where: { userId: user.id, purpose: OneTimeTokenPurpose.PASSWORD_RESET, usedAt: null },
        data: { usedAt: new Date() },
      });
      await tx.oneTimeToken.create({
        data: {
          userId: user.id,
          purpose: OneTimeTokenPurpose.PASSWORD_RESET,
          tokenHash: this.tokens.hash(rawToken),
          expiresAt: new Date(Date.now() + minutes(resetMinutes)),
        },
      });
      await this.outbox.enqueue({
        type: NotificationType.PASSWORD_RESET,
        recipientEmail: user.email,
        recipientUserId: user.id,
        payload: {
          firstName: user.firstName,
          link: this.buildLink(this.cfg('PASSWORD_RESET_URL'), rawToken),
          expiresInMinutes: resetMinutes,
        },
      }, tx);
      await this.audit.record({
        action: 'auth.password_reset_requested', entityType: 'User', entityId: user.id,
        actorId: user.id, actorLabel: user.email, ...ctx,
      }, tx);
    });
  }

  /** Same activation link as the original invitation, with a new token; older unused ones stop working. */
  private async resendInvitation(user: { id: string; email: string; firstName: string }, ctx: RequestContext): Promise<void> {
    const ttl = this.cfg('INVITATION_TTL_MINUTES');
    const rawToken = this.tokens.randomToken();
    await this.prisma.$transaction(async (tx) => {
      await tx.oneTimeToken.updateMany({
        where: { userId: user.id, purpose: OneTimeTokenPurpose.INVITATION, usedAt: null },
        data: { usedAt: new Date() },
      });
      await tx.oneTimeToken.create({
        data: {
          userId: user.id, purpose: OneTimeTokenPurpose.INVITATION, tokenHash: this.tokens.hash(rawToken),
          expiresAt: new Date(Date.now() + minutes(ttl)),
        },
      });
      await this.outbox.enqueue({
        type: NotificationType.INVITATION,
        recipientEmail: user.email,
        recipientUserId: user.id,
        payload: { firstName: user.firstName, link: this.buildLink(this.cfg('INVITATION_URL'), rawToken), expiresInMinutes: ttl },
      }, tx);
      await this.audit.record({
        action: 'auth.invitation_resent', entityType: 'User', entityId: user.id,
        actorId: user.id, actorLabel: user.email, ...ctx,
      }, tx);
    });
  }

  async resetPassword(rawToken: string, password: string, ctx: RequestContext): Promise<void> {
    const token = await this.findUsableToken(rawToken, OneTimeTokenPurpose.PASSWORD_RESET);
    if (token.user.status !== UserStatus.ACTIVE) throw invalidToken();
    this.assertPasswordAcceptable(password, token.user.email);

    const passwordHash = await this.passwords.hash(password);
    await this.prisma.$transaction(async (tx) => {
      const claimed = await tx.oneTimeToken.updateMany({
        where: { id: token.id, usedAt: null },
        data: { usedAt: new Date() },
      });
      if (claimed.count !== 1) throw invalidToken();
      await tx.user.update({
        where: { id: token.userId },
        data: { passwordHash, failedLoginCount: 0, lockedUntil: null },
      });
      // Whoever knew the old password (or stole a session) is signed out everywhere.
      await tx.session.updateMany({
        where: { userId: token.userId, revokedAt: null },
        data: { revokedAt: new Date(), revokedReason: 'PASSWORD_RESET' },
      });
      await this.audit.record({
        action: 'auth.password_reset', entityType: 'User', entityId: token.userId,
        actorId: token.userId, actorLabel: token.user.email, ...ctx,
      }, tx);
    });
  }

  async changePassword(user: AuthenticatedUser, current: string, next: string, ctx: RequestContext): Promise<void> {
    const record = await this.prisma.user.findUniqueOrThrow({ where: { id: user.id } });
    if (!(await this.passwords.verify(record.passwordHash, current))) {
      throw new AppException(HttpStatus.UNPROCESSABLE_ENTITY, 'CURRENT_PASSWORD_INCORRECT', 'Current password is incorrect');
    }
    this.assertPasswordAcceptable(next, record.email);
    const passwordHash = await this.passwords.hash(next);

    await this.prisma.$transaction(async (tx) => {
      await tx.user.update({ where: { id: user.id }, data: { passwordHash } });
      await tx.session.updateMany({
        where: { userId: user.id, revokedAt: null, id: { not: user.sessionId } },
        data: { revokedAt: new Date(), revokedReason: 'PASSWORD_CHANGED' },
      });
      await this.audit.record({
        action: 'auth.password_changed', entityType: 'User', entityId: user.id,
        actorId: user.id, actorLabel: user.email, ...ctx,
      }, tx);
    });
  }

  buildLink(base: string, token: string): string {
    const url = new URL(base);
    url.searchParams.set('token', token);
    return url.toString();
  }
}
