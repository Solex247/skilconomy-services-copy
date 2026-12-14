import { randomUUID } from 'node:crypto';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';
import { PasswordService } from '../src/auth/password.service.js';
import { ROLE_KEYS } from '../src/auth/permissions.js';
import { TokenService } from '../src/auth/token.service.js';
import { UserStatus, UserType } from '../src/generated/prisma/enums.js';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { syncRolesAndPermissions } from '../src/seed/rbac.js';

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('Auth, RBAC and sessions (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  let tokens: TokenService;
  const PASSWORD = 'a-long-test-password-1';

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
    tokens = app.get(TokenService);
    await syncRolesAndPermissions(prisma);
  });

  afterAll(async () => {
    await app.close();
  });

  const server = () => app.getHttpServer();
  // The test database is shared and never truncated (audit_logs is append-only), so every test uses fresh e-mails.
  const email = (tag: string) => `${tag}-${randomUUID().slice(0, 8)}@test.local`;

  async function createUser(opts: { role?: string; status?: UserStatus; type?: UserType; tag?: string } = {}) {
    const address = email(opts.tag ?? 'user');
    const role = opts.role ? await prisma.role.findUniqueOrThrow({ where: { key: opts.role } }) : null;
    const user = await prisma.user.create({
      data: {
        email: address,
        firstName: 'Test',
        lastName: 'User',
        passwordHash: await passwords.hash(PASSWORD),
        type: opts.type ?? UserType.STAFF,
        status: opts.status ?? UserStatus.ACTIVE,
        ...(role ? { userRoles: { create: { roleId: role.id } } } : {}),
      },
    });
    return { ...user, email: address };
  }

  async function signIn(address: string, password = PASSWORD) {
    const agent = request.agent(server());
    const res = await agent.post('/api/v1/auth/login').send({ email: address, password });
    return { agent, res, csrf: res.body?.data?.csrfToken as string };
  }

  describe('login', () => {
    it('signs in, sets hardened cookies and returns the user with permissions', async () => {
      const user = await createUser({ role: ROLE_KEYS.FINANCE_OFFICER });
      const { res } = await signIn(user.email);
      expect(res.status).toBe(200);
      expect(res.body.data.user.permissions).toContain('payments:verify');
      expect(res.body.data.user).not.toHaveProperty('passwordHash');

      const cookies = (res.headers['set-cookie'] as unknown as string[]) ?? [];
      const access = cookies.find((c) => c.startsWith('sk_access='))!;
      const refresh = cookies.find((c) => c.startsWith('sk_refresh='))!;
      const csrf = cookies.find((c) => c.startsWith('sk_csrf='))!;
      expect(access).toMatch(/HttpOnly/i);
      expect(refresh).toMatch(/HttpOnly/i);
      expect(refresh).toMatch(/Path=\/api\/v1\/auth/);
      expect(csrf).not.toMatch(/HttpOnly/i);
      expect(JSON.stringify(res.body)).not.toMatch(/eyJ/); // no JWT in the body
    });

    it('uses one generic error for wrong password and unknown e-mail', async () => {
      const user = await createUser();
      const wrong = await request(server()).post('/api/v1/auth/login').send({ email: user.email, password: 'nope-nope-nope' });
      const unknown = await request(server()).post('/api/v1/auth/login').send({ email: email('ghost'), password: 'nope-nope-nope' });
      expect(wrong.status).toBe(401);
      expect(unknown.status).toBe(401);
      expect(wrong.body.error).toEqual(unknown.body.error);
      expect(wrong.body.error.code).toBe('INVALID_CREDENTIALS');
    });

    it('is case-insensitive on e-mail', async () => {
      const user = await createUser();
      const { res } = await signIn(user.email.toUpperCase());
      expect(res.status).toBe(200);
    });

    it('locks the account after too many failures, even for the right password', async () => {
      const user = await createUser();
      for (let i = 0; i < 5; i++) await signIn(user.email, 'wrong-wrong-wrong');
      const { res } = await signIn(user.email);
      expect(res.status).toBe(429);
      expect(res.body.error.code).toBe('ACCOUNT_LOCKED');
    });

    it('refuses suspended and invited accounts', async () => {
      const suspended = await createUser({ status: UserStatus.SUSPENDED });
      expect((await signIn(suspended.email)).res.body.error.code).toBe('ACCOUNT_SUSPENDED');
      const invited = await createUser({ status: UserStatus.INVITED });
      expect((await signIn(invited.email)).res.status).toBe(401);
    });

    it('validates the body with 422 details', async () => {
      const res = await request(server()).post('/api/v1/auth/login').send({ email: 'not-an-email' });
      expect(res.status).toBe(422);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('protected routes', () => {
    it('rejects anonymous requests', async () => {
      const res = await request(server()).get('/api/v1/auth/me');
      expect(res.status).toBe(401);
      expect(res.body.error.code).toBe('UNAUTHENTICATED');
    });

    it('returns the current user', async () => {
      const user = await createUser({ role: ROLE_KEYS.ADMISSIONS_OFFICER });
      const { agent } = await signIn(user.email);
      const res = await agent.get('/api/v1/auth/me').expect(200);
      expect(res.body.data.email).toBe(user.email);
      expect(res.body.data.roles).toEqual([ROLE_KEYS.ADMISSIONS_OFFICER]);
    });

    it('rejects a forged JWT', async () => {
      const res = await request(server()).get('/api/v1/auth/me').set('Cookie', 'sk_access=abc.def.ghi');
      expect(res.status).toBe(401);
    });

    it('stops working immediately when the user is suspended', async () => {
      const user = await createUser();
      const { agent } = await signIn(user.email);
      await agent.get('/api/v1/auth/me').expect(200);
      await prisma.user.update({ where: { id: user.id }, data: { status: UserStatus.SUSPENDED } });
      await agent.get('/api/v1/auth/me').expect(401);
    });

    it('rejects a valid token whose session was revoked', async () => {
      const user = await createUser();
      const { agent } = await signIn(user.email);
      await prisma.session.updateMany({ where: { userId: user.id }, data: { revokedAt: new Date() } });
      await agent.get('/api/v1/auth/me').expect(401);
    });
  });

  describe('RBAC', () => {
    const invitation = (name: string) => ({ email: email(name), firstName: 'New', lastName: 'Staff', roles: [ROLE_KEYS.FINANCE_OFFICER] });

    it('forbids staff invitations without the permission', async () => {
      const user = await createUser({ role: ROLE_KEYS.FINANCE_OFFICER });
      const { agent, csrf } = await signIn(user.email);
      const res = await agent.post('/api/v1/staff/invitations').set('X-CSRF-Token', csrf).send(invitation('x'));
      expect(res.status).toBe(403);
      expect(res.body.error.code).toBe('FORBIDDEN');
    });

    it('forbids students from staff routes', async () => {
      const student = await createUser({ type: UserType.STUDENT });
      const { agent } = await signIn(student.email);
      await agent.get('/api/v1/staff/roles').expect(403);
    });

    it('lets a super admin invite staff, queues the e-mail and audits it', async () => {
      const admin = await createUser({ role: ROLE_KEYS.SUPER_ADMIN });
      const { agent, csrf } = await signIn(admin.email);
      const body = invitation('invitee');
      const res = await agent.post('/api/v1/staff/invitations').set('X-CSRF-Token', csrf).send(body);
      expect(res.status).toBe(201);
      expect(res.body.data).toMatchObject({ email: body.email, status: 'INVITED', roles: [ROLE_KEYS.FINANCE_OFFICER] });

      const queued = await prisma.notification.findFirst({ where: { recipientEmail: body.email } });
      expect(queued?.type).toBe('INVITATION');
      expect((queued?.payload as { link: string }).link).toContain('?token=');
      expect(await prisma.auditLog.count({ where: { action: 'staff.invited', actorId: admin.id } })).toBe(1);
    });

    it('rejects unknown roles and duplicate e-mails', async () => {
      const admin = await createUser({ role: ROLE_KEYS.SUPER_ADMIN });
      const { agent, csrf } = await signIn(admin.email);
      const bad = await agent.post('/api/v1/staff/invitations').set('X-CSRF-Token', csrf)
        .send({ ...invitation('r'), roles: ['NOT_A_ROLE'] });
      expect(bad.body.error.code).toBe('UNKNOWN_ROLE');
      const dup = await agent.post('/api/v1/staff/invitations').set('X-CSRF-Token', csrf)
        .send({ ...invitation('d'), email: admin.email });
      expect(dup.body.error.code).toBe('EMAIL_IN_USE');
    });
  });

  describe('CSRF', () => {
    it('blocks cookie-authenticated writes without the header, allows them with it', async () => {
      const user = await createUser();
      const { agent, csrf } = await signIn(user.email);
      const blocked = await agent.post('/api/v1/auth/logout-all');
      expect(blocked.status).toBe(403);
      expect(blocked.body.error.code).toBe('CSRF_TOKEN_INVALID');
      await agent.post('/api/v1/auth/logout-all').set('X-CSRF-Token', csrf).expect(200);
    });
  });

  describe('refresh rotation', () => {
    it('rotates the refresh token and keeps the session alive', async () => {
      const user = await createUser();
      const { agent, csrf } = await signIn(user.email);
      const before = await prisma.session.findFirstOrThrow({ where: { userId: user.id } });
      const res = await agent.post('/api/v1/auth/refresh').set('X-CSRF-Token', csrf);
      expect(res.status).toBe(200);
      const after = await prisma.session.findFirstOrThrow({ where: { userId: user.id } });
      expect(after.refreshTokenHash).not.toBe(before.refreshTokenHash);
      expect(after.previousRefreshTokenHash).toBe(before.refreshTokenHash);
      await agent.get('/api/v1/auth/me').expect(200);
    });

    it('revokes the whole session when an old refresh token is replayed', async () => {
      const user = await createUser();
      const { agent, res, csrf } = await signIn(user.email);
      const stolen = (res.headers['set-cookie'] as unknown as string[]).find((c) => c.startsWith('sk_refresh='))!.split(';')[0]!;
      await agent.post('/api/v1/auth/refresh').set('X-CSRF-Token', csrf).expect(200);
      // Pretend the rotation happened a while ago, so the replay is not mistaken for a tab race.
      await prisma.session.updateMany({ where: { userId: user.id }, data: { lastUsedAt: new Date(Date.now() - 60_000) } });

      // Outside a browser the attacker can supply their own matching CSRF pair; the old refresh token is what is checked.
      const replay = await request(server()).post('/api/v1/auth/refresh')
        .set('Cookie', [stolen, 'sk_csrf=x']).set('X-CSRF-Token', 'x');
      expect(replay.status).toBe(401);
      expect(replay.body.error.code).toBe('REFRESH_TOKEN_REUSED');
      const session = await prisma.session.findFirstOrThrow({ where: { userId: user.id } });
      expect(session.revokedReason).toBe('TOKEN_REUSE');
      await agent.get('/api/v1/auth/me').expect(401); // the legitimate holder is signed out too
    });

    it('treats an immediate replay as a tab race and does not revoke', async () => {
      const user = await createUser();
      const { agent, res, csrf } = await signIn(user.email);
      const old = (res.headers['set-cookie'] as unknown as string[]).find((c) => c.startsWith('sk_refresh='))!.split(';')[0]!;
      await agent.post('/api/v1/auth/refresh').set('X-CSRF-Token', csrf).expect(200);
      const replay = await request(server()).post('/api/v1/auth/refresh')
        .set('Cookie', [old, 'sk_csrf=x']).set('X-CSRF-Token', 'x');
      expect(replay.body.error.code).toBe('REFRESH_TOKEN_ROTATED');
      await agent.get('/api/v1/auth/me').expect(200);
    });

    it('rejects a missing or malformed refresh cookie', async () => {
      expect((await request(server()).post('/api/v1/auth/refresh')).status).toBe(401);
      const junk = await request(server()).post('/api/v1/auth/refresh')
        .set('Cookie', ['sk_refresh=junk', 'sk_csrf=x']).set('X-CSRF-Token', 'x');
      expect(junk.body.error.code).toBe('REFRESH_TOKEN_INVALID');
    });

    it('will not extend a session past the hard maximum age', async () => {
      const user = await createUser();
      const { agent, csrf } = await signIn(user.email);
      await prisma.session.updateMany({
        where: { userId: user.id },
        data: { createdAt: new Date(Date.now() - 31 * 86_400_000) },
      });
      const res = await agent.post('/api/v1/auth/refresh').set('X-CSRF-Token', csrf);
      expect(res.status).toBe(401);
    });
  });

  describe('logout', () => {
    it('revokes the session and clears cookies', async () => {
      const user = await createUser();
      const { agent, csrf } = await signIn(user.email);
      const res = await agent.post('/api/v1/auth/logout').set('X-CSRF-Token', csrf).expect(200);
      expect((res.headers['set-cookie'] as unknown as string[]).join(';')).toMatch(/sk_access=;/);
      await agent.get('/api/v1/auth/me').expect(401);
      expect((await prisma.session.findFirstOrThrow({ where: { userId: user.id } })).revokedReason).toBe('LOGOUT');
    });

    it('succeeds even with no session', async () => {
      await request(server()).post('/api/v1/auth/logout').expect(200);
    });
  });

  describe('invitations and passwords', () => {
    async function invitedUser() {
      const user = await createUser({ status: UserStatus.INVITED });
      const raw = tokens.randomToken();
      await prisma.oneTimeToken.create({
        data: { userId: user.id, purpose: 'INVITATION', tokenHash: tokens.hash(raw), expiresAt: new Date(Date.now() + 3_600_000) },
      });
      return { user, raw };
    }

    it('accepts an invitation once, then the user can sign in', async () => {
      const { user, raw } = await invitedUser();
      const accepted = await request(server()).post('/api/v1/auth/accept-invitation').send({ token: raw, password: 'brand-new-password-9' });
      expect(accepted.status).toBe(200);
      expect((await signIn(user.email, 'brand-new-password-9')).res.status).toBe(200);
      const again = await request(server()).post('/api/v1/auth/accept-invitation').send({ token: raw, password: 'another-password-99' });
      expect(again.body.error.code).toBe('INVALID_OR_EXPIRED_TOKEN');
    });

    it('rejects expired tokens and weak passwords', async () => {
      const { user, raw } = await invitedUser();
      const weak = await request(server()).post('/api/v1/auth/accept-invitation').send({ token: raw, password: 'short' });
      expect(weak.status).toBe(422);
      await prisma.oneTimeToken.updateMany({ where: { userId: user.id }, data: { expiresAt: new Date(Date.now() - 1000) } });
      const expired = await request(server()).post('/api/v1/auth/accept-invitation').send({ token: raw, password: 'brand-new-password-9' });
      expect(expired.body.error.code).toBe('INVALID_OR_EXPIRED_TOKEN');
    });

    it('forgot-password answers identically for known and unknown accounts', async () => {
      const user = await createUser();
      const known = await request(server()).post('/api/v1/auth/forgot-password').send({ email: user.email });
      const unknown = await request(server()).post('/api/v1/auth/forgot-password').send({ email: email('ghost') });
      expect(known.status).toBe(200);
      expect(known.body.data).toEqual(unknown.body.data);
      expect(await prisma.notification.count({ where: { recipientEmail: user.email, type: 'PASSWORD_RESET' } })).toBe(1);
    });

    it('forgot-password re-sends a fresh activation link to an account that was never activated, and only the newest link works', async () => {
      const user = await createUser({ status: UserStatus.INVITED });
      const raw1 = tokens.randomToken();
      await prisma.oneTimeToken.create({
        data: { userId: user.id, purpose: 'INVITATION', tokenHash: tokens.hash(raw1), expiresAt: new Date(Date.now() - 1000) },
      });

      await request(server()).post('/api/v1/auth/forgot-password').send({ email: user.email }).expect(200);
      const queued = await prisma.notification.findFirstOrThrow({ where: { recipientEmail: user.email, type: 'INVITATION' } });
      expect(await prisma.notification.count({ where: { recipientEmail: user.email, type: 'PASSWORD_RESET' } })).toBe(0);
      const payload = queued.payload as { link: string; expiresInMinutes: number };
      expect(payload.expiresInMinutes).toBeGreaterThan(0);
      const raw2 = new URL(payload.link).searchParams.get('token')!;

      const stale = await request(server()).post('/api/v1/auth/accept-invitation').send({ token: raw1, password: 'brand-new-password-9' });
      expect(stale.body.error.code).toBe('INVALID_OR_EXPIRED_TOKEN');
      await request(server()).post('/api/v1/auth/accept-invitation').send({ token: raw2, password: 'brand-new-password-9' }).expect(200);
      expect((await signIn(user.email, 'brand-new-password-9')).res.status).toBe(200);
    });

    it('reset-password sets the new password and signs out every device', async () => {
      const user = await createUser();
      const { agent } = await signIn(user.email);
      await request(server()).post('/api/v1/auth/forgot-password').send({ email: user.email });
      const queued = await prisma.notification.findFirstOrThrow({ where: { recipientEmail: user.email } });
      const token = new URL((queued.payload as { link: string }).link).searchParams.get('token')!;

      await request(server()).post('/api/v1/auth/reset-password').send({ token, password: 'reset-password-value-7' }).expect(200);
      await agent.get('/api/v1/auth/me').expect(401);
      expect((await signIn(user.email)).res.status).toBe(401); // old password is dead
      expect((await signIn(user.email, 'reset-password-value-7')).res.status).toBe(200);
    });

    it('change-password needs the current password and keeps only this session', async () => {
      const user = await createUser();
      const first = await signIn(user.email);
      const second = await signIn(user.email);
      const bad = await first.agent.post('/api/v1/auth/change-password').set('X-CSRF-Token', first.csrf)
        .send({ currentPassword: 'wrong-password-xx', newPassword: 'changed-password-123' });
      expect(bad.body.error.code).toBe('CURRENT_PASSWORD_INCORRECT');
      await first.agent.post('/api/v1/auth/change-password').set('X-CSRF-Token', first.csrf)
        .send({ currentPassword: PASSWORD, newPassword: 'changed-password-123' }).expect(200);
      await first.agent.get('/api/v1/auth/me').expect(200);
      await second.agent.get('/api/v1/auth/me').expect(401);
    });
  });

  describe('audit trail', () => {
    it('records logins, and the audit table rejects edits and deletes', async () => {
      const user = await createUser();
      await signIn(user.email);
      const entry = await prisma.auditLog.findFirstOrThrow({ where: { action: 'auth.login', actorId: user.id } });
      await expect(prisma.auditLog.update({ where: { id: entry.id }, data: { reason: 'tampered' } })).rejects.toThrow();
      await expect(prisma.auditLog.delete({ where: { id: entry.id } })).rejects.toThrow();
    });
  });
});
