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
import {
  PAYMENT_ALERT_RECIPIENTS_KEY, PAYMENT_BANK_DETAILS_KEY, PAYMENT_DEADLINE_DAYS_KEY,
} from '../src/payments/payment-settings.js';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { syncRolesAndPermissions } from '../src/seed/rbac.js';

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('Student payments and proof upload (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  const PASSWORD = 'a-long-test-password-1';
  const run = randomUUID().slice(0, 8);
  const financeEmail = `finance-${run}@test.local`;
  let cohortId: string;
  const BANK = { bankName: 'Test Bank', accountName: 'Skilconomy Ltd', accountNumber: '0123456789', sortCode: '058' };

  const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(200, 1)]);
  const PDF = Buffer.concat([Buffer.from('%PDF-1.7\n'), Buffer.alloc(100, 2)]);

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
    await syncRolesAndPermissions(prisma);

    const programme = await prisma.programme.create({
      data: { name: `Pay ${run}`, slug: `pay-${run}`, summary: 's', description: 'd', deliveryMode: 'ONLINE', feeAmount: '250000', status: PublishStatus.PUBLISHED },
    });
    cohortId = (await prisma.cohort.create({
      data: { programmeId: programme.id, code: 'PAY', name: 'Pay cohort', startDate: new Date('2027-01-18'), capacity: 50, status: CohortStatus.OPEN },
    })).id;
    for (const [key, value] of [
      [PAYMENT_BANK_DETAILS_KEY, BANK], [PAYMENT_DEADLINE_DAYS_KEY, 7], [PAYMENT_ALERT_RECIPIENTS_KEY, [financeEmail]],
    ] as const) {
      await prisma.platformSetting.upsert({ where: { key }, update: { value }, create: { key, value } });
    }
  });

  afterAll(async () => {
    await prisma.platformSetting.deleteMany({
      where: { key: { in: [PAYMENT_BANK_DETAILS_KEY, PAYMENT_DEADLINE_DAYS_KEY, PAYMENT_ALERT_RECIPIENTS_KEY] } },
    });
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

  /** An admitted student with an active account, signed in, and their order. */
  async function student() {
    const address = email('student');
    const applied = await request(server()).post('/api/v1/training/applications').send({
      cohortId, firstName: 'Ada', lastName: 'Obi', email: address, phone: '+234 802 111 2222', answers: {},
    }).expect(201);
    const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
    const app0 = await prisma.application.findUniqueOrThrow({ where: { reference: applied.body.data.reference } });
    await officer.agent.post(`/api/v1/applications/${app0.id}/decision`).set('X-CSRF-Token', officer.csrf).send({ decision: 'ADMIT' }).expect(200);
    const user = await prisma.user.update({
      where: { email: address }, data: { status: UserStatus.ACTIVE, passwordHash: await passwords.hash(PASSWORD) },
    });
    const agent = request.agent(server());
    const login = await agent.post('/api/v1/auth/login').send({ email: address, password: PASSWORD }).expect(200);
    const order = await prisma.order.findUniqueOrThrow({ where: { applicationId: app0.id }, include: { payment: true } });
    return { agent, csrf: login.body.data.csrfToken as string, user, order, reference: order.reference };
  }
  type Student = Awaited<ReturnType<typeof student>>;

  const upload = (s: Student, file: Buffer = PNG, name = 'receipt.png', fields: Record<string, string> = {}, reference = s.reference) => {
    let req = s.agent.post(`/api/v1/me/orders/${reference}/proof`).set('X-CSRF-Token', s.csrf);
    for (const [k, v] of Object.entries(fields)) req = req.field(k, v);
    return req.attach('file', file, name);
  };

  /** Adds an already-rejected proof, as Finance would after reviewing. */
  async function addRejectedProof(s: Student, reason: string) {
    const f = await prisma.fileObject.create({
      data: {
        storageKey: `payment-proofs/test-${randomUUID()}.png`, originalName: 'old.png', mimeType: 'image/png', sizeBytes: 10,
        purpose: 'PAYMENT_PROOF', status: 'READY', uploadedById: s.user.id,
      },
    });
    await prisma.paymentProof.create({
      data: { paymentId: s.order.payment!.id, fileId: f.id, uploadedById: s.user.id, status: 'REJECTED', rejectionReason: reason, reviewedAt: new Date() },
    });
    await prisma.payment.update({ where: { id: s.order.payment!.id }, data: { status: 'REJECTED', rejectionReason: reason, rejectedAt: new Date() } });
  }

  describe('my orders', () => {
    it('shows the order, deadline, bank details and what I can do; only my own', async () => {
      const s = await student();
      await student(); // someone else's order must not show up
      const res = await s.agent.get('/api/v1/me/orders').expect(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0]).toMatchObject({
        reference: s.reference, status: 'PENDING_PAYMENT', amount: '250000.00', currency: 'NGN', cohort: 'Pay cohort',
        cohortStartDate: '2027-01-18', bankDetails: BANK,
        payment: { status: 'AWAITING_PROOF', canSubmitProof: true, attemptsRemaining: 3, proofs: [] },
      });
      const due = new Date(res.body.data[0].dueAt).getTime() - Date.now();
      expect(due).toBeGreaterThan(6.9 * 86_400_000);
      expect(due).toBeLessThan(7.1 * 86_400_000);
    });

    it('is for students only and needs sign-in', async () => {
      expect((await request(server()).get('/api/v1/me/orders')).status).toBe(401);
      const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
      expect((await officer.agent.get('/api/v1/me/orders')).status).toBe(403);
    });
  });

  describe('uploading proof', () => {
    it('accepts a proof: payment becomes PROOF_SUBMITTED, Finance is alerted, nothing is verified', async () => {
      const s = await student();
      const res = await upload(s, PNG, '../../my receipt.png', { payerName: 'Ada Obi', transferReference: s.reference, transferDate: new Date().toISOString().slice(0, 10), note: 'GTB app' }).expect(201);
      expect(res.body.data.payment).toMatchObject({ status: 'PROOF_SUBMITTED', canSubmitProof: false, attemptsRemaining: 2 });
      expect(res.body.data.payment.proofs[0]).toMatchObject({ status: 'PENDING_REVIEW', note: 'GTB app', fileName: 'my receipt.png' });
      expect(res.body.data.bankDetails).toEqual(BANK);

      const payment = await prisma.payment.findUniqueOrThrow({ where: { id: s.order.payment!.id }, include: { proofs: { include: { file: true } } } });
      expect(payment).toMatchObject({ status: 'PROOF_SUBMITTED', payerName: 'Ada Obi', verifiedAt: null });
      expect(payment.proofs[0]!.file).toMatchObject({ mimeType: 'image/png', purpose: 'PAYMENT_PROOF', visibility: 'PRIVATE', status: 'READY' });
      expect(payment.proofs[0]!.file.checksumSha256).toHaveLength(64);
      expect(payment.proofs[0]!.file.storageKey).toMatch(/^payment-proofs\/[0-9a-f-]{36}\.png$/);
      expect((await prisma.order.findUniqueOrThrow({ where: { id: s.order.id } })).status).toBe('PENDING_PAYMENT');
      expect(await prisma.notification.count({ where: { recipientEmail: financeEmail, type: 'PAYMENT_PROOF_RECEIVED', payload: { path: ['orderReference'], equals: s.reference } } })).toBe(1);
      expect(await prisma.auditLog.count({ where: { action: 'payment.proof_submitted', entityId: payment.id } })).toBe(1);
    });

    it('accepts a PDF too', async () => {
      const s = await student();
      await upload(s, PDF, 'statement.pdf').expect(201);
    });

    it('blocks a second proof while one is under review, even when two arrive at once', async () => {
      const s = await student();
      await upload(s).expect(201);
      const again = await upload(s);
      expect(again.status).toBe(409);
      expect(again.body.error.code).toBe('PROOF_PENDING_REVIEW');

      const racer = await student();
      const results = await Promise.all([upload(racer), upload(racer)]);
      expect(results.map((r) => r.status).sort()).toEqual([201, 409]);
      expect(await prisma.paymentProof.count({ where: { paymentId: racer.order.payment!.id } })).toBe(1);
    });

    it('rejects files that are not JPEG, PNG or PDF, whatever they are called', async () => {
      const s = await student();
      const res = await upload(s, Buffer.from('<script>alert(1)</script>'), 'proof.png');
      expect(res.status).toBe(422);
      expect(res.body.error.details[0].field).toBe('file');
      expect((await upload(s, Buffer.from('MZ\x90\x00 not an image'), 'proof.pdf')).status).toBe(422);
    });

    it('requires a file and limits the size to 5 MB', async () => {
      const s = await student();
      const none = await s.agent.post(`/api/v1/me/orders/${s.reference}/proof`).set('X-CSRF-Token', s.csrf).field('note', 'forgot the file');
      expect(none.status).toBe(422);
      const big = await upload(s, Buffer.concat([PNG, Buffer.alloc(5 * 1024 * 1024 + 10)]));
      expect(big.status).toBe(413);
      expect((await prisma.paymentProof.count({ where: { paymentId: s.order.payment!.id } }))).toBe(0);
    });

    it('validates the optional fields', async () => {
      const s = await student();
      const future = new Date(Date.now() + 10 * 86_400_000).toISOString().slice(0, 10);
      expect((await upload(s, PNG, 'a.png', { transferDate: future })).status).toBe(422);
      expect((await upload(s, PNG, 'a.png', { transferDate: 'yesterday' })).status).toBe(422);
      expect((await upload(s, PNG, 'a.png', { hack: '1' })).status).toBe(422);
    });

    it("treats another student's order as not found", async () => {
      const a = await student();
      const b = await student();
      const res = await upload(b, PNG, 'a.png', {}, a.reference);
      expect(res.status).toBe(404);
      expect(res.body.error.code).toBe('ORDER_NOT_FOUND');
    });

    it('needs a CSRF token', async () => {
      const s = await student();
      const res = await s.agent.post(`/api/v1/me/orders/${s.reference}/proof`).attach('file', PNG, 'a.png');
      expect(res.status).toBe(403);
    });
  });

  describe('deadline, rejection and resubmission', () => {
    it('expires an unpaid order after its deadline and refuses uploads', async () => {
      const s = await student();
      await prisma.order.update({ where: { id: s.order.id }, data: { dueAt: new Date(Date.now() - 60_000) } });
      const mine = await s.agent.get('/api/v1/me/orders').expect(200);
      expect(mine.body.data[0]).toMatchObject({ status: 'EXPIRED', bankDetails: null, payment: { canSubmitProof: false } });
      const res = await upload(s);
      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('ORDER_EXPIRED');
      expect(await prisma.auditLog.count({ where: { action: 'order.expired', entityId: s.order.id } })).toBe(1);
    });

    it('never expires an order whose proof is waiting for Finance', async () => {
      const s = await student();
      await upload(s).expect(201);
      await prisma.order.update({ where: { id: s.order.id }, data: { dueAt: new Date(Date.now() - 60_000) } });
      const mine = await s.agent.get('/api/v1/me/orders').expect(200);
      expect(mine.body.data[0].status).toBe('PENDING_PAYMENT');
    });

    it('shows the rejection reason and lets the student resubmit', async () => {
      const s = await student();
      await addRejectedProof(s, 'Amount does not match');
      const mine = await s.agent.get('/api/v1/me/orders').expect(200);
      expect(mine.body.data[0].payment).toMatchObject({ status: 'REJECTED', canSubmitProof: true, attemptsRemaining: 2 });
      expect(mine.body.data[0].payment.proofs[0]).toMatchObject({ status: 'REJECTED', rejectionReason: 'Amount does not match' });

      const res = await upload(s).expect(201);
      expect(res.body.data.payment.status).toBe('PROOF_SUBMITTED');
      expect(res.body.data.payment.proofs).toHaveLength(2); // the rejected one is kept as history
    });

    it('stops after 3 attempts per order', async () => {
      const s = await student();
      await addRejectedProof(s, 'one');
      await addRejectedProof(s, 'two');
      await addRejectedProof(s, 'three');
      const mine = await s.agent.get('/api/v1/me/orders').expect(200);
      expect(mine.body.data[0].payment).toMatchObject({ canSubmitProof: false, attemptsRemaining: 0 });
      const res = await upload(s);
      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('PROOF_ATTEMPTS_EXCEEDED');
    });
  });

  describe('Finance view', () => {
    it('lists the queue, shows the detail and serves the private proof file (audited)', async () => {
      const s = await student();
      await upload(s, PNG, 'receipt.png', { payerName: 'Ada Obi' }).expect(201);
      const finance = await staff(ROLE_KEYS.FINANCE_OFFICER);

      const list = await finance.agent.get(`/api/v1/payments?status=PROOF_SUBMITTED&q=${s.reference}`).expect(200);
      expect(list.body.data).toHaveLength(1);
      expect(list.body.data[0]).toMatchObject({ orderReference: s.reference, status: 'PROOF_SUBMITTED', studentEmail: s.user.email, amount: '250000.00' });

      const detail = await finance.agent.get(`/api/v1/payments/${list.body.data[0].id}`).expect(200);
      expect(detail.body.data).toMatchObject({ payerName: 'Ada Obi', orderReference: s.reference });
      expect(detail.body.data.proofs).toHaveLength(1);
      const proofId = detail.body.data.proofs[0].id as string;

      const file = await finance.agent.get(`/api/v1/payments/proofs/${proofId}/file`).buffer(true).parse((res, cb) => {
        const chunks: Buffer[] = [];
        res.on('data', (c: Buffer) => chunks.push(c));
        res.on('end', () => cb(null, Buffer.concat(chunks)));
      });
      expect(file.status).toBe(200);
      expect(file.headers['content-type']).toContain('image/png');
      expect(file.headers['cache-control']).toContain('no-store');
      expect(file.headers['x-content-type-options']).toBe('nosniff');
      expect((file.body as Buffer).equals(PNG)).toBe(true);
      expect(await prisma.auditLog.count({ where: { action: 'payment.proof_viewed', entityId: proofId } })).toBe(1);
    });

    it('keeps proofs and payments away from students and staff without the permission', async () => {
      const s = await student();
      await upload(s).expect(201);
      const proof = await prisma.paymentProof.findFirstOrThrow({ where: { paymentId: s.order.payment!.id } });
      expect((await request(server()).get('/api/v1/payments')).status).toBe(401);
      expect((await s.agent.get('/api/v1/payments')).status).toBe(403);
      expect((await s.agent.get(`/api/v1/payments/proofs/${proof.id}/file`)).status).toBe(403);
      const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);
      expect((await manager.agent.get(`/api/v1/payments/proofs/${proof.id}/file`)).status).toBe(403);
      const finance = await staff(ROLE_KEYS.FINANCE_OFFICER);
      expect((await finance.agent.get(`/api/v1/payments/proofs/${randomUUID()}/file`)).status).toBe(404);
    });
  });
});
