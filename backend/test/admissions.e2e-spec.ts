import { randomUUID } from 'node:crypto';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';
import { PasswordService } from '../src/auth/password.service.js';
import { ROLE_KEYS } from '../src/auth/permissions.js';
import { CohortStatus, PublishStatus, UserStatus, UserType } from '../src/generated/prisma/enums.js';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { PAYMENT_BANK_DETAILS_KEY, PAYMENT_DEADLINE_DAYS_KEY } from '../src/payments/payment-settings.js';
import { syncRolesAndPermissions } from '../src/seed/rbac.js';

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('Admissions: review and decisions (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  const PASSWORD = 'a-long-test-password-1';
  const run = randomUUID().slice(0, 8);
  const slug = `adm-${run}`;
  const cohorts = {} as Record<'open' | 'tiny', string>;
  const BANK = { bankName: 'Test Bank', accountName: 'Skilconomy Ltd', accountNumber: '0123456789', sortCode: null };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
    await syncRolesAndPermissions(prisma);

    const programme = await prisma.programme.create({
      data: {
        name: `Adm ${run}`, slug, summary: 's', description: 'd', deliveryMode: 'ONLINE',
        feeAmount: '250000', status: PublishStatus.PUBLISHED,
      },
    });
    const base = { programmeId: programme.id, startDate: new Date('2027-01-18'), status: CohortStatus.OPEN };
    cohorts.open = (await prisma.cohort.create({ data: { ...base, code: 'OPEN', name: 'Open', capacity: 20, feeAmount: '300000' } })).id;
    cohorts.tiny = (await prisma.cohort.create({ data: { ...base, code: 'TINY', name: 'Tiny', capacity: 1, seatsTaken: 1 } })).id;

    await prisma.platformSetting.upsert({
      where: { key: PAYMENT_BANK_DETAILS_KEY }, update: { value: BANK }, create: { key: PAYMENT_BANK_DETAILS_KEY, value: BANK },
    });
    await prisma.platformSetting.upsert({
      where: { key: PAYMENT_DEADLINE_DAYS_KEY }, update: { value: 7 }, create: { key: PAYMENT_DEADLINE_DAYS_KEY, value: 7 },
    });
  });

  afterAll(async () => {
    await prisma.platformSetting.deleteMany({ where: { key: { in: [PAYMENT_BANK_DETAILS_KEY, PAYMENT_DEADLINE_DAYS_KEY] } } });
    await app.close();
  });

  const server = () => app.getHttpServer();
  const email = (tag: string) => `${tag}-${randomUUID().slice(0, 8)}@test.local`;

  async function applicant(cohortId: string, address = email('student')) {
    const res = await request(server()).post('/api/v1/training/applications').send({
      cohortId, firstName: 'Ada', lastName: 'Obi', email: address, phone: '+234 802 111 2222', answers: {},
    }).expect(201);
    const saved = await prisma.application.findUniqueOrThrow({ where: { reference: res.body.data.reference } });
    return { id: saved.id, email: address, reference: saved.reference };
  }

  async function staff(role: string) {
    const address = email('staff');
    const r = await prisma.role.findUniqueOrThrow({ where: { key: role } });
    await prisma.user.create({
      data: {
        email: address, firstName: 'Staff', lastName: 'Member', type: UserType.STAFF, status: UserStatus.ACTIVE,
        passwordHash: await passwords.hash(PASSWORD), userRoles: { create: { roleId: r.id } },
      },
    });
    const agent = request.agent(server());
    const login = await agent.post('/api/v1/auth/login').send({ email: address, password: PASSWORD });
    return { agent, csrf: login.body.data.csrfToken as string, email: address };
  }
  type Staff = Awaited<ReturnType<typeof staff>>;
  const decide = (s: Staff, id: string, body: Record<string, unknown>) =>
    s.agent.post(`/api/v1/applications/${id}/decision`).set('X-CSRF-Token', s.csrf).send(body);

  it('moves an application to under review, and repeating it is harmless', async () => {
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const a = await applicant(cohorts.open);
    const url = `/api/v1/applications/${a.id}/review`;
    const first = await officer.agent.post(url).set('X-CSRF-Token', officer.csrf).expect(200);
    expect(first.body.data.status).toBe('UNDER_REVIEW');
    await officer.agent.post(url).set('X-CSRF-Token', officer.csrf).expect(200);
    expect(await prisma.auditLog.count({ where: { action: 'application.review_started', entityId: a.id } })).toBe(1);
  });

  it('admits: creates the student, order, payment, invitation and e-mail, then the student can set a password', async () => {
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const a = await applicant(cohorts.open);
    const res = await decide(officer, a.id, { decision: 'ADMIT', reason: 'Strong application' }).expect(200);
    expect(res.body.data.status).toBe('ADMITTED');
    expect(res.body.data.order).toMatchObject({ amount: '300000.00', currency: 'NGN', status: 'PENDING_PAYMENT' });
    expect(res.body.data.order.reference).toMatch(/^ORD-2027-[A-Z0-9]{6}$/);
    expect(res.body.data.order.dueAt).not.toBeNull();

    const user = await prisma.user.findUniqueOrThrow({ where: { email: a.email } });
    expect(user).toMatchObject({ type: 'STUDENT', status: 'INVITED' });
    const saved = await prisma.application.findUniqueOrThrow({ where: { id: a.id }, include: { order: { include: { payment: true } } } });
    expect(saved.userId).toBe(user.id);
    expect(saved.order?.payment).toMatchObject({ method: 'BANK_TRANSFER', status: 'AWAITING_PROOF' });
    // Seats are only taken at enrolment.
    expect((await prisma.cohort.findUniqueOrThrow({ where: { id: cohorts.open } })).seatsTaken).toBe(0);

    const note = await prisma.notification.findFirstOrThrow({ where: { recipientEmail: a.email, type: 'ADMISSION_DECISION' } });
    const payload = note.payload as Record<string, unknown>;
    expect(payload).toMatchObject({ decision: 'ADMIT', orderReference: saved.order?.reference, bankDetails: BANK, transferNarration: saved.order?.reference, needsPassword: true });
    expect(JSON.stringify(payload)).not.toContain('Strong application');

    const token = new URL(payload.accountLink as string).searchParams.get('token')!;
    await request(server()).post('/api/v1/auth/accept-invitation').send({ token, password: PASSWORD }).expect(200);
    const login = await request(server()).post('/api/v1/auth/login').send({ email: a.email, password: PASSWORD });
    expect(login.status).toBe(200);
    expect(await prisma.auditLog.count({ where: { action: 'admission.decided', entityId: a.id } })).toBe(1);
  });

  it('rejects a second decision with 409, even when two staff decide at once', async () => {
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const a = await applicant(cohorts.open);
    await decide(officer, a.id, { decision: 'ADMIT' }).expect(200);
    const again = await decide(officer, a.id, { decision: 'ADMIT' });
    expect(again.status).toBe(409);
    expect(again.body.error.code).toBe('INVALID_APPLICATION_STATE');

    const b = await applicant(cohorts.open);
    const other = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const results = await Promise.all([decide(officer, b.id, { decision: 'ADMIT' }), decide(other, b.id, { decision: 'ADMIT' })]);
    expect(results.map((r) => r.status).sort()).toEqual([200, 409]);
    expect(await prisma.order.count({ where: { applicationId: b.id } })).toBe(1);
    expect(await prisma.admissionDecision.count({ where: { applicationId: b.id } })).toBe(1);
  });

  it('rejects: needs a reason, creates no order, and never e-mails the reason', async () => {
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const a = await applicant(cohorts.open);
    const missing = await decide(officer, a.id, { decision: 'REJECT' });
    expect(missing.status).toBe(422);
    expect(missing.body.error.details[0].field).toBe('reason');

    const ok = await decide(officer, a.id, { decision: 'REJECT', reason: 'Internal-only note XYZ' }).expect(200);
    expect(ok.body.data.status).toBe('REJECTED');
    expect(await prisma.order.count({ where: { applicationId: a.id } })).toBe(0);
    expect(await prisma.user.count({ where: { email: a.email } })).toBe(0);
    const note = await prisma.notification.findFirstOrThrow({ where: { recipientEmail: a.email, type: 'ADMISSION_DECISION' } });
    expect(JSON.stringify(note.payload)).not.toContain('XYZ');
  });

  it('waitlists, then admits from the waitlist and marks the entry promoted', async () => {
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const a = await applicant(cohorts.open);
    await decide(officer, a.id, { decision: 'WAITLIST' }).expect(200);
    expect((await prisma.waitlistEntry.findUniqueOrThrow({ where: { applicationId: a.id } })).status).toBe('ACTIVE');
    await decide(officer, a.id, { decision: 'ADMIT' }).expect(200);
    expect((await prisma.waitlistEntry.findUniqueOrThrow({ where: { applicationId: a.id } })).status).toBe('PROMOTED');
  });

  it('refuses to admit into a full cohort and leaves the application untouched', async () => {
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const a = await applicant(cohorts.tiny);
    const res = await decide(officer, a.id, { decision: 'ADMIT' });
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('COHORT_FULL');
    expect((await prisma.application.findUniqueOrThrow({ where: { id: a.id } })).status).toBe('WAITLISTED');
    expect(await prisma.order.count({ where: { applicationId: a.id } })).toBe(0);
  });

  it('will not turn a staff e-mail into a student account', async () => {
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const a = await applicant(cohorts.open, officer.email);
    const res = await decide(officer, a.id, { decision: 'ADMIT' });
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('EMAIL_BELONGS_TO_STAFF');
    expect((await prisma.application.findUniqueOrThrow({ where: { id: a.id } })).status).toBe('SUBMITTED');
  });

  it('reuses an existing active student account without a new invitation', async () => {
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const address = email('returning');
    const existing = await prisma.user.create({
      data: { email: address, firstName: 'Old', lastName: 'Student', type: UserType.STUDENT, status: UserStatus.ACTIVE, passwordHash: await passwords.hash(PASSWORD) },
    });
    const a = await applicant(cohorts.open, address);
    await decide(officer, a.id, { decision: 'ADMIT' }).expect(200);
    expect((await prisma.application.findUniqueOrThrow({ where: { id: a.id } })).userId).toBe(existing.id);
    expect(await prisma.oneTimeToken.count({ where: { userId: existing.id } })).toBe(0);
  });

  it('needs the right permission, authentication and a CSRF token', async () => {
    const a = await applicant(cohorts.open);
    expect((await request(server()).post(`/api/v1/applications/${a.id}/decision`).send({ decision: 'ADMIT' })).status).toBe(401);
    const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);
    expect((await decide(manager, a.id, { decision: 'ADMIT' })).status).toBe(403);
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    expect((await officer.agent.post(`/api/v1/applications/${a.id}/decision`).send({ decision: 'ADMIT' })).status).toBe(403);
    expect((await decide(officer, a.id, { decision: 'MAYBE' })).status).toBe(422);
    expect((await decide(officer, randomUUID(), { decision: 'ADMIT' })).status).toBe(404);
  });
});
