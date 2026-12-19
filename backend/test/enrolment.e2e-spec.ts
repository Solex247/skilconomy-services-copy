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
import { PAYMENT_BANK_DETAILS_KEY } from '../src/payments/payment-settings.js';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { syncRolesAndPermissions } from '../src/seed/rbac.js';

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('Finance verification, rejection and enrolment (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  const PASSWORD = 'a-long-test-password-1';
  const run = randomUUID().slice(0, 8);
  const cohorts = {} as Record<'main' | 'tiny', string>;
  const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(100, 1)]);

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
    await syncRolesAndPermissions(prisma);

    const programme = await prisma.programme.create({
      data: { name: `Enrol ${run}`, slug: `enrol-${run}`, summary: 's', description: 'd', deliveryMode: 'ONLINE', feeAmount: '250000', status: PublishStatus.PUBLISHED },
    });
    const base = { programmeId: programme.id, startDate: new Date('2027-01-18'), status: CohortStatus.OPEN };
    cohorts.main = (await prisma.cohort.create({ data: { ...base, code: 'MAIN', name: 'Main', capacity: 50 } })).id;
    cohorts.tiny = (await prisma.cohort.create({ data: { ...base, code: 'TINY', name: 'Tiny', capacity: 1 } })).id;
    const value = { bankName: 'Test Bank', accountName: 'Skilconomy Ltd', accountNumber: '0123456789' };
    await prisma.platformSetting.upsert({ where: { key: PAYMENT_BANK_DETAILS_KEY }, update: { value }, create: { key: PAYMENT_BANK_DETAILS_KEY, value } });
  });

  afterAll(async () => {
    await prisma.platformSetting.deleteMany({ where: { key: PAYMENT_BANK_DETAILS_KEY } });
    await app.close();
  });

  const server = () => app.getHttpServer();
  const email = (tag: string) => `${tag}-${randomUUID().slice(0, 8)}@test.local`;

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
    return { agent, csrf: login.body.data.csrfToken as string };
  }
  type Staff = Awaited<ReturnType<typeof staff>>;
  const post = (s: Staff, url: string, body: Record<string, unknown> = {}) =>
    s.agent.post(`/api/v1/${url}`).set('X-CSRF-Token', s.csrf).send(body);

  let officer: Staff;
  let finance: Staff;
  const getOfficer = async () => (officer ??= await staff(ROLE_KEYS.ADMISSIONS_OFFICER));
  const getFinance = async () => (finance ??= await staff(ROLE_KEYS.FINANCE_OFFICER));

  /** Apply and admit. With `activate` the student can sign in; without it they never set a password. */
  async function admitted(cohortId = cohorts.main, activate = true) {
    const address = email('student');
    const applied = await request(server()).post('/api/v1/training/applications').send({
      cohortId, firstName: 'Ada', lastName: 'Obi', email: address, phone: '+234 802 111 2222', answers: {},
    }).expect(201);
    const application = await prisma.application.findUniqueOrThrow({ where: { reference: applied.body.data.reference } });
    await post(await getOfficer(), `applications/${application.id}/decision`, { decision: 'ADMIT' }).expect(200);
    let user = await prisma.user.findUniqueOrThrow({ where: { email: address } });
    if (activate) user = await prisma.user.update({ where: { id: user.id }, data: { status: UserStatus.ACTIVE, passwordHash: await passwords.hash(PASSWORD) } });
    const order = await prisma.order.findUniqueOrThrow({ where: { applicationId: application.id }, include: { payment: true } });
    let agent: ReturnType<typeof request.agent> | null = null;
    let csrf = '';
    if (activate) {
      agent = request.agent(server());
      csrf = (await agent.post('/api/v1/auth/login').send({ email: address, password: PASSWORD }).expect(200)).body.data.csrfToken;
    }
    return { agent, csrf, user, application, order, paymentId: order.payment!.id, reference: order.reference };
  }
  type Admitted = Awaited<ReturnType<typeof admitted>>;

  const upload = (s: Admitted) =>
    s.agent!.post(`/api/v1/me/orders/${s.reference}/proof`).set('X-CSRF-Token', s.csrf).attach('file', PNG, 'receipt.png');

  /** Puts a proof in place without the student signing in (for never-activated accounts). */
  async function proofDirect(s: Admitted) {
    const file = await prisma.fileObject.create({
      data: { storageKey: `payment-proofs/test-${randomUUID()}.png`, originalName: 'r.png', mimeType: 'image/png', sizeBytes: 10, purpose: 'PAYMENT_PROOF', status: 'READY', uploadedById: s.user.id },
    });
    await prisma.paymentProof.create({ data: { paymentId: s.paymentId, fileId: file.id, uploadedById: s.user.id } });
    await prisma.payment.update({ where: { id: s.paymentId }, data: { status: 'PROOF_SUBMITTED' } });
  }

  async function paid(cohortId = cohorts.main) {
    const s = await admitted(cohortId);
    await upload(s).expect(201);
    return s;
  }

  const seats = async (id: string) => (await prisma.cohort.findUniqueOrThrow({ where: { id } })).seatsTaken;

  describe('verify', () => {
    it('confirms the payment and enrols the student in one step', async () => {
      const s = await paid();
      const before = await seats(cohorts.main);
      const res = await post(await getFinance(), `payments/${s.paymentId}/verify`, { note: 'Seen in statement' }).expect(200);
      expect(res.body.data).toMatchObject({ status: 'VERIFIED', orderStatus: 'PAID' });
      expect(res.body.data.proofs[0].status).toBe('ACCEPTED');

      const payment = await prisma.payment.findUniqueOrThrow({ where: { id: s.paymentId } });
      expect(payment.verifiedById).not.toBeNull();
      expect(payment.verifiedAt).not.toBeNull();
      const order = await prisma.order.findUniqueOrThrow({ where: { id: s.order.id } });
      expect(order.status).toBe('PAID');
      expect(order.paidAt).not.toBeNull();
      expect(await seats(cohorts.main)).toBe(before + 1);
      expect((await prisma.application.findUniqueOrThrow({ where: { id: s.application.id } })).status).toBe('ENROLLED');
      const enrollment = await prisma.enrollment.findUniqueOrThrow({ where: { applicationId: s.application.id } });
      expect(enrollment).toMatchObject({ userId: s.user.id, cohortId: cohorts.main, paymentId: s.paymentId, status: 'ACTIVE' });

      const note = await prisma.notification.findFirstOrThrow({ where: { dedupeKey: `enrollment-confirmed:${enrollment.id}` } });
      expect(note).toMatchObject({ type: 'ENROLLMENT_CONFIRMED', recipientEmail: s.user.email });
      expect(note.payload).toMatchObject({ orderReference: s.reference, needsPassword: false, startDate: '2027-01-18' });
      expect(await prisma.auditLog.count({ where: { action: 'payment.verified', entityId: s.paymentId } })).toBe(1);

      const mine = await s.agent!.get('/api/v1/me/orders').expect(200);
      expect(mine.body.data[0]).toMatchObject({ status: 'PAID', bankDetails: null, payment: { status: 'VERIFIED', canSubmitProof: false } });
      expect((await upload(s)).status).toBe(409);
    });

    it('sends a fresh set-password link to a student who never activated their account', async () => {
      const s = await admitted(cohorts.main, false);
      await proofDirect(s);
      await post(await getFinance(), `payments/${s.paymentId}/verify`).expect(200);
      const note = await prisma.notification.findFirstOrThrow({ where: { recipientEmail: s.user.email, type: 'ENROLLMENT_CONFIRMED' } });
      const payload = note.payload as { accountLink: string; needsPassword: boolean };
      expect(payload.needsPassword).toBe(true);
      const token = new URL(payload.accountLink).searchParams.get('token')!;
      await request(server()).post('/api/v1/auth/accept-invitation').send({ token, password: PASSWORD }).expect(200);
      // The admission-time invitation was replaced, so only one live token ever existed at a time.
      expect(await prisma.oneTimeToken.count({ where: { userId: s.user.id, purpose: 'INVITATION', usedAt: null } })).toBe(0);
    });

    it('refuses payments without a submitted proof, and a second verification', async () => {
      const s = await admitted();
      const none = await post(await getFinance(), `payments/${s.paymentId}/verify`);
      expect(none.status).toBe(409);
      expect(none.body.error.code).toBe('INVALID_PAYMENT_STATE');

      const p = await paid();
      await post(await getFinance(), `payments/${p.paymentId}/verify`).expect(200);
      const again = await post(await getFinance(), `payments/${p.paymentId}/verify`);
      expect(again.status).toBe(409);
      expect(again.body.error.code).toBe('INVALID_PAYMENT_STATE');
    });

    it('enrols exactly once when two Finance officers verify at the same moment', async () => {
      const s = await paid();
      const before = await seats(cohorts.main);
      const other = await staff(ROLE_KEYS.FINANCE_OFFICER);
      const results = await Promise.all([
        post(await getFinance(), `payments/${s.paymentId}/verify`), post(other, `payments/${s.paymentId}/verify`),
      ]);
      expect(results.map((r) => r.status).sort()).toEqual([200, 409]);
      expect(await seats(cohorts.main)).toBe(before + 1);
      expect(await prisma.enrollment.count({ where: { applicationId: s.application.id } })).toBe(1);
    });

    it('never over-fills a cohort: the second payer gets 409 COHORT_FULL and nothing changes', async () => {
      const first = await paid(cohorts.tiny);
      const second = await paid(cohorts.tiny);
      await post(await getFinance(), `payments/${first.paymentId}/verify`).expect(200);
      const res = await post(await getFinance(), `payments/${second.paymentId}/verify`);
      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('COHORT_FULL');

      expect(await seats(cohorts.tiny)).toBe(1);
      expect(await prisma.enrollment.count({ where: { cohortId: cohorts.tiny } })).toBe(1);
      expect((await prisma.payment.findUniqueOrThrow({ where: { id: second.paymentId } })).status).toBe('PROOF_SUBMITTED');
      expect((await prisma.order.findUniqueOrThrow({ where: { id: second.order.id } })).status).toBe('PENDING_PAYMENT');
      expect((await prisma.application.findUniqueOrThrow({ where: { id: second.application.id } })).status).toBe('ADMITTED');
      expect((await prisma.paymentProof.findFirstOrThrow({ where: { paymentId: second.paymentId } })).status).toBe('PENDING_REVIEW');
    });

    it('will not enrol someone whose application is no longer admitted', async () => {
      const s = await paid();
      await prisma.application.update({ where: { id: s.application.id }, data: { status: 'WITHDRAWN' } });
      const res = await post(await getFinance(), `payments/${s.paymentId}/verify`);
      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('INVALID_APPLICATION_STATE');
      expect((await prisma.payment.findUniqueOrThrow({ where: { id: s.paymentId } })).status).toBe('PROOF_SUBMITTED');
    });
  });

  describe('reject and resubmit', () => {
    it('needs a reason, tells the student why, and lets them send a new proof that then verifies', async () => {
      const s = await paid();
      const finance = await getFinance();
      const missing = await post(finance, `payments/${s.paymentId}/reject`);
      expect(missing.status).toBe(422);

      const res = await post(finance, `payments/${s.paymentId}/reject`, { reason: 'Amount does not match' }).expect(200);
      expect(res.body.data.status).toBe('REJECTED');
      expect(res.body.data.proofs[0]).toMatchObject({ status: 'REJECTED', rejectionReason: 'Amount does not match' });
      expect((await prisma.order.findUniqueOrThrow({ where: { id: s.order.id } })).status).toBe('PENDING_PAYMENT');
      expect(await prisma.enrollment.count({ where: { applicationId: s.application.id } })).toBe(0);

      const note = await prisma.notification.findFirstOrThrow({ where: { recipientEmail: s.user.email, type: 'PAYMENT_REJECTED' } });
      expect(note.payload).toMatchObject({ reason: 'Amount does not match', orderReference: s.reference, attemptsRemaining: 2 });

      const mine = await s.agent!.get('/api/v1/me/orders').expect(200);
      expect(mine.body.data[0].payment).toMatchObject({ status: 'REJECTED', canSubmitProof: true });
      expect(mine.body.data[0].payment.proofs[0].rejectionReason).toBe('Amount does not match');

      await upload(s).expect(201);
      const verified = await post(finance, `payments/${s.paymentId}/verify`).expect(200);
      expect(verified.body.data.status).toBe('VERIFIED');
      expect(verified.body.data.proofs.map((p: { status: string }) => p.status).sort()).toEqual(['ACCEPTED', 'REJECTED']);
      expect(await prisma.enrollment.count({ where: { applicationId: s.application.id } })).toBe(1);
    });

    it('gives the student at least 48 hours after a rejection close to the deadline, but never shortens a longer one', async () => {
      const finance = await getFinance();

      const near = await paid();
      await prisma.order.update({ where: { id: near.order.id }, data: { dueAt: new Date(Date.now() + 3_600_000) } });
      await post(finance, `payments/${near.paymentId}/reject`, { reason: 'Blurry' }).expect(200);
      const extended = (await prisma.order.findUniqueOrThrow({ where: { id: near.order.id } })).dueAt!;
      expect(extended.getTime()).toBeGreaterThan(Date.now() + 47 * 3_600_000);
      const note = await prisma.notification.findFirstOrThrow({ where: { recipientEmail: near.user.email, type: 'PAYMENT_REJECTED' } });
      expect((note.payload as { dueAt: string }).dueAt).toBe(extended.toISOString());

      const far = await paid();
      const farDue = new Date(Date.now() + 5 * 86_400_000);
      await prisma.order.update({ where: { id: far.order.id }, data: { dueAt: farDue } });
      await post(finance, `payments/${far.paymentId}/reject`, { reason: 'Blurry' }).expect(200);
      expect((await prisma.order.findUniqueOrThrow({ where: { id: far.order.id } })).dueAt!.getTime()).toBe(farDue.getTime());
    });

    it('cannot reject a payment twice or one without a proof', async () => {
      const s = await paid();
      const finance = await getFinance();
      await post(finance, `payments/${s.paymentId}/reject`, { reason: 'Blurry' }).expect(200);
      expect((await post(finance, `payments/${s.paymentId}/reject`, { reason: 'Again' })).status).toBe(409);
      const fresh = await admitted();
      expect((await post(finance, `payments/${fresh.paymentId}/reject`, { reason: 'No proof' })).status).toBe(409);
    });
  });

  describe('extending an order', () => {
    it('reopens an expired offer so the student can pay again', async () => {
      const s = await admitted();
      await prisma.order.update({ where: { id: s.order.id }, data: { dueAt: new Date(Date.now() - 60_000) } });
      expect((await upload(s)).body.error.code).toBe('ORDER_EXPIRED');

      const res = await post(await getOfficer(), `orders/${s.order.id}/extend`, { days: 5, reason: 'Bank delay' }).expect(200);
      expect(res.body.data).toMatchObject({ reference: s.reference, status: 'PENDING_PAYMENT' });
      const left = new Date(res.body.data.dueAt).getTime() - Date.now();
      expect(left).toBeGreaterThan(4.9 * 86_400_000);
      expect(await prisma.auditLog.count({ where: { action: 'order.extended', entityId: s.order.id } })).toBe(1);
      const note = await prisma.notification.findFirstOrThrow({ where: { recipientEmail: s.user.email, type: 'ORDER_EXTENDED' } });
      expect(note.payload).toMatchObject({ orderReference: s.reference, dueAt: res.body.data.dueAt });
      await upload(s).expect(201);
    });

    it('is not allowed for paid orders, needs a reason and the Admissions permission', async () => {
      const s = await paid();
      await post(await getFinance(), `payments/${s.paymentId}/verify`).expect(200);
      const officer = await getOfficer();
      const res = await post(officer, `orders/${s.order.id}/extend`, { days: 3, reason: 'Oops' });
      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('ORDER_NOT_EXTENDABLE');

      const open = await admitted();
      expect((await post(officer, `orders/${open.order.id}/extend`, { days: 3 })).status).toBe(422);
      expect((await post(officer, `orders/${open.order.id}/extend`, { days: 99, reason: 'x' })).status).toBe(422);
      expect((await post(await getFinance(), `orders/${open.order.id}/extend`, { days: 3, reason: 'x' })).status).toBe(403);
      expect((await post(officer, `orders/${randomUUID()}/extend`, { days: 3, reason: 'x' })).status).toBe(404);
    });
  });

  describe('access control', () => {
    it('only Finance can verify or reject; students, Admissions and anonymous users cannot', async () => {
      const s = await paid();
      const url = `payments/${s.paymentId}`;
      expect((await request(server()).post(`/api/v1/${url}/verify`)).status).toBe(401);
      expect((await post(await getOfficer(), `${url}/verify`)).status).toBe(403);
      expect((await post(await getOfficer(), `${url}/reject`, { reason: 'x' })).status).toBe(403);
      expect((await s.agent!.post(`/api/v1/${url}/verify`).set('X-CSRF-Token', s.csrf)).status).toBe(403);
      const finance = await getFinance();
      expect((await finance.agent.post(`/api/v1/${url}/verify`)).status).toBe(403); // no CSRF header
      expect((await post(finance, `payments/${randomUUID()}/verify`)).status).toBe(404);
      expect((await prisma.payment.findUniqueOrThrow({ where: { id: s.paymentId } })).status).toBe('PROOF_SUBMITTED');
    });
  });
});
