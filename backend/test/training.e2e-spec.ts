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
import { APPLICATION_ALERT_RECIPIENTS_KEY } from '../src/training/applications.service.js';
import { syncRolesAndPermissions } from '../src/seed/rbac.js';

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('Training programmes, applications and staff review (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  const PASSWORD = 'a-long-test-password-1';
  const run = randomUUID().slice(0, 8);
  const alertEmail = `admissions-${run}@test.local`;
  const slug = `prog-${run}`;
  const cohorts: Record<'open' | 'full' | 'fullNoList' | 'closed' | 'future' | 'draft', string> = {} as never;
  let programmeId: string;

  const schema = {
    fields: [
      { key: 'level', label: 'Level', type: 'select', required: true, options: ['Beginner', 'Advanced'] },
      { key: 'laptop', label: 'Laptop', type: 'boolean', required: true },
      { key: 'why', label: 'Why', type: 'textarea', maxLength: 200 },
    ],
  };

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
        name: `Programme ${run}`, slug, summary: 'Summary', description: 'Description', deliveryMode: 'ONLINE',
        durationLabel: '12 weeks', feeAmount: '250000', status: PublishStatus.PUBLISHED, applicationSchema: schema,
      },
    });
    programmeId = programme.id;
    await prisma.programme.create({
      data: { name: `Draft ${run}`, slug: `draft-${run}`, summary: 's', description: 'd', deliveryMode: 'ONLINE', feeAmount: '1', status: PublishStatus.DRAFT },
    });

    const base = { programmeId, startDate: new Date('2027-01-18') };
    const make = (code: string, over: Record<string, unknown>) =>
      prisma.cohort.create({ data: { ...base, code, name: `Cohort ${code}`, capacity: 10, status: CohortStatus.OPEN, ...over } });
    cohorts.open = (await make('OPEN', { feeAmount: '300000' })).id;
    cohorts.full = (await make('FULL', { capacity: 1, seatsTaken: 1 })).id;
    cohorts.fullNoList = (await make('FULLNL', { capacity: 1, seatsTaken: 1, waitlistEnabled: false })).id;
    cohorts.closed = (await make('CLOSED', { status: CohortStatus.CLOSED })).id;
    cohorts.future = (await make('FUTURE', { applicationOpensAt: new Date(Date.now() + 86_400_000) })).id;
    cohorts.draft = (await make('DRAFT', { status: CohortStatus.DRAFT })).id;

    await prisma.platformSetting.upsert({
      where: { key: APPLICATION_ALERT_RECIPIENTS_KEY },
      update: { value: [alertEmail] },
      create: { key: APPLICATION_ALERT_RECIPIENTS_KEY, value: [alertEmail] },
    });
  });

  afterAll(async () => {
    await prisma.platformSetting.delete({ where: { key: APPLICATION_ALERT_RECIPIENTS_KEY } }).catch(() => undefined);
    await app.close();
  });

  const server = () => app.getHttpServer();
  const email = (tag: string) => `${tag}-${randomUUID().slice(0, 8)}@test.local`;
  const form = (cohortId: string, over: Record<string, unknown> = {}) => ({
    cohortId, firstName: 'Ngozi', lastName: 'Adeyemi', email: email('applicant'), phone: '+234 802 111 2222',
    answers: { level: 'Beginner', laptop: true, why: 'I want a career in tech' }, ...over,
  });
  const apply = (body: Record<string, unknown>) => request(server()).post('/api/v1/training/applications').send(body);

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
    await agent.post('/api/v1/auth/login').send({ email: address, password: PASSWORD });
    return agent;
  }

  describe('public programmes', () => {
    it('lists published programmes with the cohort to promote', async () => {
      const res = await request(server()).get('/api/v1/training/programmes').expect(200);
      expect(res.headers['cache-control']).toContain('public');
      const mine = res.body.data.find((p: { slug: string }) => p.slug === slug);
      expect(mine).toMatchObject({ fee: { amount: '250000.00', currency: 'NGN' }, deliveryMode: 'ONLINE' });
      expect(mine.nextCohort.admissionStatus).toBe('OPEN');
      expect(res.body.data.some((p: { slug: string }) => p.slug === `draft-${run}`)).toBe(false);
    });

    it('shows public cohorts with Open / Waitlist / Closed and the right fee, and hides drafts', async () => {
      const res = await request(server()).get(`/api/v1/training/programmes/${slug}`).expect(200);
      const byCode = Object.fromEntries(res.body.data.cohorts.map((c: { code: string }) => [c.code, c]));
      expect(Object.keys(byCode).sort()).toEqual(['CLOSED', 'FULL', 'FULLNL', 'FUTURE', 'OPEN']);
      expect(byCode.OPEN).toMatchObject({ admissionStatus: 'OPEN', startDate: '2027-01-18', fee: { amount: '300000.00' } });
      expect(byCode.FULL.admissionStatus).toBe('WAITLIST');
      expect(byCode.FULLNL.admissionStatus).toBe('CLOSED');
      expect(byCode.CLOSED.admissionStatus).toBe('CLOSED');
      expect(byCode.FUTURE.admissionStatus).toBe('CLOSED');
      expect(byCode.OPEN.fee.currency).toBe('NGN');
      expect(JSON.stringify(res.body)).not.toContain('seatsTaken');
      expect(res.body.data.applicationForm.fields).toHaveLength(3);
    });

    it('returns 404 for unknown or unpublished programmes', async () => {
      for (const s of [`draft-${run}`, 'nope-nope']) {
        const res = await request(server()).get(`/api/v1/training/programmes/${s}`);
        expect(res.status).toBe(404);
        expect(res.body.error.code).toBe('PROGRAMME_NOT_FOUND');
      }
    });
  });

  describe('applying', () => {
    it('creates an application, a receipt e-mail, a staff alert and an audit entry', async () => {
      const body = form(cohorts.open);
      const res = await apply(body).expect(201);
      expect(res.body.data.reference).toMatch(/^APP-2027-[A-Z0-9]{6}$/);
      expect(res.body.data.status).toBe('SUBMITTED');

      const saved = await prisma.application.findUniqueOrThrow({ where: { reference: res.body.data.reference } });
      expect(saved).toMatchObject({ email: body.email, status: 'SUBMITTED', userId: null });
      expect(saved.answers).toEqual(body.answers);

      const receipt = await prisma.notification.findFirstOrThrow({ where: { dedupeKey: `application-received:${saved.id}` } });
      expect(receipt).toMatchObject({ type: 'APPLICATION_RECEIVED', recipientEmail: body.email });
      expect(await prisma.notification.count({ where: { dedupeKey: `application-alert:${saved.id}:${alertEmail}` } })).toBe(1);
      expect(await prisma.auditLog.count({ where: { action: 'application.submitted', entityId: saved.id } })).toBe(1);
    });

    it('puts applicants on the waitlist when the cohort is full', async () => {
      const res = await apply(form(cohorts.full)).expect(201);
      expect(res.body.data.status).toBe('WAITLISTED');
      const saved = await prisma.application.findUniqueOrThrow({ where: { reference: res.body.data.reference }, include: { waitlistEntry: true } });
      expect(saved.waitlistEntry?.status).toBe('ACTIVE');
    });

    it('rejects cohorts that are not accepting applications', async () => {
      for (const id of [cohorts.fullNoList, cohorts.closed, cohorts.future]) {
        const res = await apply(form(id));
        expect(res.status).toBe(409);
        expect(res.body.error.code).toBe('APPLICATIONS_CLOSED');
      }
      expect((await apply(form(cohorts.draft))).status).toBe(409);
      expect((await apply(form(randomUUID()))).body.error.code).toBe('COHORT_NOT_FOUND');
    });

    it('allows only one application per e-mail per cohort', async () => {
      const body = form(cohorts.open);
      await apply(body).expect(201);
      const again = await apply({ ...body, email: body.email.toUpperCase() });
      expect(again.status).toBe(409);
      expect(again.body.error.code).toBe('APPLICATION_EXISTS');
    });

    it('validates personal details and the programme form', async () => {
      const bad = await apply({ cohortId: cohorts.open, firstName: '', email: 'x', phone: 'abc' });
      expect(bad.status).toBe(422);
      const wrongAnswers = await apply(form(cohorts.open, { answers: { level: 'Expert', hack: 1 } }));
      expect(wrongAnswers.status).toBe(422);
      expect(wrongAnswers.body.error.details.map((d: { field: string }) => d.field).sort())
        .toEqual(['answers.hack', 'answers.laptop', 'answers.level']);
    });

    it('silently drops honeypot submissions', async () => {
      const body = form(cohorts.open, { website: 'http://spam.example' });
      await apply(body).expect(201);
      expect(await prisma.application.count({ where: { email: body.email } })).toBe(0);
    });

    it('works with stale auth cookies and no CSRF header', async () => {
      await request(server()).post('/api/v1/training/applications')
        .set('Cookie', ['sk_access=stale', 'sk_csrf=x']).send(form(cohorts.open)).expect(201);
    });
  });

  describe('application status', () => {
    it('returns the status for a matching reference and e-mail only', async () => {
      const body = form(cohorts.open);
      const { reference } = (await apply(body).expect(201)).body.data;
      const ok = await request(server()).post('/api/v1/training/applications/status').send({ reference, email: body.email.toUpperCase() }).expect(200);
      expect(ok.body.data).toMatchObject({ reference, status: 'SUBMITTED', cohortStartDate: '2027-01-18' });
      expect(ok.body.data).not.toHaveProperty('email');

      const wrongEmail = await request(server()).post('/api/v1/training/applications/status').send({ reference, email: email('other') });
      const wrongRef = await request(server()).post('/api/v1/training/applications/status').send({ reference: 'APP-2027-AAAAAA', email: body.email });
      expect(wrongEmail.status).toBe(404);
      expect(wrongEmail.body.error).toEqual(wrongRef.body.error);
    });

    it('validates the reference format', async () => {
      const res = await request(server()).post('/api/v1/training/applications/status').send({ reference: 'hello', email: email('x') });
      expect(res.status).toBe(422);
    });
  });

  describe('staff review', () => {
    it('requires authentication and the applications permission', async () => {
      expect((await request(server()).get('/api/v1/applications')).status).toBe(401);
      const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);
      expect((await manager.get('/api/v1/applications')).status).toBe(403);
    });

    it('lists, filters and searches applications', async () => {
      const body = form(cohorts.open);
      const { reference } = (await apply(body).expect(201)).body.data;
      const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);

      const byRef = await officer.get(`/api/v1/applications?q=${reference}`).expect(200);
      expect(byRef.body.data).toHaveLength(1);
      expect(byRef.body.data[0]).toMatchObject({ reference, status: 'SUBMITTED', cohort: { code: 'OPEN' } });
      expect(byRef.body.data[0]).not.toHaveProperty('answers');

      const byCohort = await officer.get(`/api/v1/applications?cohortId=${cohorts.full}&status=WAITLISTED`).expect(200);
      expect(byCohort.body.data.length).toBeGreaterThan(0);
      expect(byCohort.body.meta.pagination.total).toBe(byCohort.body.data.length);
    });

    it('shows the full application with answers', async () => {
      const body = form(cohorts.open);
      const { reference } = (await apply(body).expect(201)).body.data;
      const saved = await prisma.application.findUniqueOrThrow({ where: { reference } });
      const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
      const res = await officer.get(`/api/v1/applications/${saved.id}`).expect(200);
      expect(res.body.data).toMatchObject({ reference, answers: body.answers, decisions: [] });
      expect((await officer.get(`/api/v1/applications/${randomUUID()}`)).body.error.code).toBe('APPLICATION_NOT_FOUND');
    });
  });
});
