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
import { syncRolesAndPermissions } from '../src/seed/rbac.js';
import { StorageService } from '../src/storage/storage.service.js';

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('Student dashboard, resources and announcements (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  let storage: StorageService;
  const PASSWORD = 'a-long-test-password-1';
  const run = randomUUID().slice(0, 8);
  const T = (name: string) => `T${run} ${name}`;
  const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(64, 7)]);
  const ids = {} as Record<'progA' | 'progB' | 'a1' | 'a2' | 'b1', string>;
  const files: Record<string, string> = {};
  const resource = {} as Record<string, string>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
    storage = app.get(StorageService);
    await syncRolesAndPermissions(prisma);

    const prog = (tag: string) => prisma.programme.create({
      data: { name: `Prog ${tag} ${run}`, slug: `dash-${tag}-${run}`, summary: `About ${tag}`, description: 'd', deliveryMode: 'ONLINE', durationLabel: '12 weeks', feeAmount: '250000', status: PublishStatus.PUBLISHED },
    });
    ids.progA = (await prog('a')).id;
    ids.progB = (await prog('b')).id;
    const cohort = (programmeId: string, code: string, extra: Record<string, unknown> = {}) => prisma.cohort.create({
      data: { programmeId, code, name: `Cohort ${code}`, startDate: new Date('2027-01-18'), endDate: new Date('2027-04-12'), capacity: 50, status: CohortStatus.OPEN, ...extra },
    });
    ids.a1 = (await cohort(ids.progA, 'A1', { feeAmount: '300000' })).id;
    ids.a2 = (await cohort(ids.progA, 'A2')).id;
    ids.b1 = (await cohort(ids.progB, 'B1')).id;

    const stored = async (name: string) => {
      const storageKey = `resources/test-${randomUUID()}.png`;
      await storage.put(storageKey, PNG, 'image/png');
      const f = await prisma.fileObject.create({
        data: { storageKey, originalName: `${name}.png`, mimeType: 'image/png', sizeBytes: PNG.length, purpose: 'STUDENT_RESOURCE', status: 'READY' },
      });
      files[name] = f.id;
      return f.id;
    };
    const make = async (key: string, data: Record<string, unknown>) => {
      resource[key] = (await prisma.resource.create({
        data: { title: T(key), kind: 'LINK', linkUrl: 'https://example.com/x', status: PublishStatus.PUBLISHED, publishedAt: new Date(), ...data } as never,
      })).id;
    };
    await make('all-cohorts', { programmeId: ids.progA, sortOrder: 1 });
    await make('a1-file', { programmeId: ids.progA, cohortId: ids.a1, kind: 'FILE', linkUrl: null, fileId: await stored('a1-file'), sortOrder: 2 });
    await make('a2-only', { programmeId: ids.progA, cohortId: ids.a2 });
    await make('other-programme', { programmeId: ids.progB, kind: 'FILE', linkUrl: null, fileId: await stored('other-programme') });
    await make('a2-file', { programmeId: ids.progA, cohortId: ids.a2, kind: 'FILE', linkUrl: null, fileId: await stored('a2-file') });
    await make('draft', { programmeId: ids.progA, status: PublishStatus.DRAFT, publishedAt: null });

    const minutes = (m: number) => new Date(Date.now() + m * 60_000);
    const note = (key: string, data: Record<string, unknown>) =>
      prisma.announcement.create({ data: { title: T(key), body: `Body ${key}`, status: PublishStatus.PUBLISHED, publishedAt: minutes(-10), ...data } as never });
    await note('everyone', { publishedAt: minutes(-30) });
    await note('programme-a', { programmeId: ids.progA, publishedAt: minutes(-20) });
    await note('cohort-a1', { programmeId: ids.progA, cohortId: ids.a1, publishedAt: minutes(-5) });
    await note('cohort-a2', { programmeId: ids.progA, cohortId: ids.a2 });
    await note('programme-b', { programmeId: ids.progB });
    await note('draft', { status: PublishStatus.DRAFT, publishedAt: null });
    await note('expired', { expiresAt: minutes(-1) });
    await note('scheduled', { publishedAt: minutes(60) });
  });

  afterAll(async () => {
    await prisma.announcement.deleteMany({ where: { title: { startsWith: `T${run} ` } } });
    await prisma.resource.deleteMany({ where: { title: { startsWith: `T${run} ` } } });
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
  const post = (s: Staff, url: string, body: Record<string, unknown> = {}) => s.agent.post(`/api/v1/${url}`).set('X-CSRF-Token', s.csrf).send(body);

  /** An admitted student who can sign in. With `enrol` the payment is also uploaded and verified. */
  async function student(cohortId: string, enrol: boolean) {
    const address = email('student');
    const applied = await request(server()).post('/api/v1/training/applications').send({
      cohortId, firstName: 'Ada', lastName: 'Obi', email: address, phone: '+234 802 111 2222', answers: {},
    }).expect(201);
    const application = await prisma.application.findUniqueOrThrow({ where: { reference: applied.body.data.reference } });
    await post(await staff(ROLE_KEYS.ADMISSIONS_OFFICER), `applications/${application.id}/decision`, { decision: 'ADMIT' }).expect(200);
    const user = await prisma.user.update({
      where: { email: address }, data: { status: UserStatus.ACTIVE, passwordHash: await passwords.hash(PASSWORD) },
    });
    const agent = request.agent(server());
    const csrf = (await agent.post('/api/v1/auth/login').send({ email: address, password: PASSWORD }).expect(200)).body.data.csrfToken as string;
    const order = await prisma.order.findUniqueOrThrow({ where: { applicationId: application.id }, include: { payment: true } });
    if (enrol) {
      await agent.post(`/api/v1/me/orders/${order.reference}/proof`).set('X-CSRF-Token', csrf).attach('file', PNG, 'r.png').expect(201);
      await post(await staff(ROLE_KEYS.FINANCE_OFFICER), `payments/${order.payment!.id}/verify`).expect(200);
    }
    return { agent, user, order };
  }
  /** Titles created by this test run only (the database may hold other rows), without the run prefix. */
  const mine = (items: { title: string }[]): string[] =>
    items.filter((i) => i.title.startsWith(`T${run} `)).map((i) => i.title.slice(`T${run} `.length));

  describe('before enrolment', () => {
    it('shows an admitted student their pending payment and no course material', async () => {
      const s = await student(ids.a1, false);
      const res = await s.agent.get('/api/v1/me/dashboard').expect(200);
      expect(res.body.data.enrollments).toEqual([]);
      expect(res.body.data.pendingPayments).toHaveLength(1);
      expect(res.body.data.pendingPayments[0]).toMatchObject({ reference: s.order.reference, status: 'PENDING_PAYMENT', cohort: 'Cohort A1', paymentStatus: 'AWAITING_PROOF' });
      expect(res.body.data.resourceCount).toBe(0);
      expect(res.body.data.announcements).toEqual([]);
      expect((await s.agent.get('/api/v1/me/resources').expect(200)).body.data).toEqual([]);
      expect((await s.agent.get('/api/v1/me/announcements').expect(200)).body.data).toEqual([]);
      expect((await s.agent.get(`/api/v1/me/resources/${resource['a1-file']}/file`)).status).toBe(404);
    });
  });

  describe('enrolled student', () => {
    it('sees programme, cohort, schedule and payment status', async () => {
      const s = await student(ids.a1, true);
      const res = await s.agent.get('/api/v1/me/dashboard').expect(200);
      expect(res.body.data.pendingPayments).toEqual([]);
      expect(res.body.data.enrollments).toHaveLength(1);
      expect(res.body.data.enrollments[0]).toMatchObject({
        status: 'ACTIVE',
        programme: { name: `Prog a ${run}`, summary: 'About a', deliveryMode: 'ONLINE', durationLabel: '12 weeks' },
        cohort: { name: 'Cohort A1', code: 'A1' },
        schedule: { startDate: '2027-01-18', endDate: '2027-04-12', durationLabel: '12 weeks', hasStarted: false },
        payment: { orderReference: s.order.reference, status: 'VERIFIED', amount: '300000.00', currency: 'NGN' },
      });
      expect(res.body.data.enrollments[0].payment.paidAt).not.toBeNull();
      expect(JSON.stringify(res.body)).not.toContain('seatsTaken');
    });

    it('lists only published resources for their programme and cohort, in order', async () => {
      const s = await student(ids.a1, true);
      const res = await s.agent.get('/api/v1/me/resources').expect(200);
      expect(mine(res.body.data)).toEqual(['all-cohorts', 'a1-file']);
      const file = res.body.data.find((r: { title: string }) => r.title === T('a1-file'));
      expect(file).toMatchObject({ kind: 'FILE', fileName: 'a1-file.png', mimeType: 'image/png', sizeBytes: PNG.length, linkUrl: null });
      const link = res.body.data.find((r: { title: string }) => r.title === T('all-cohorts'));
      expect(link).toMatchObject({ kind: 'LINK', linkUrl: 'https://example.com/x', fileName: null });
      const dash = await s.agent.get('/api/v1/me/dashboard').expect(200);
      expect(dash.body.data.resourceCount).toBeGreaterThanOrEqual(2);
    });

    it('downloads a file resource privately, and refuses other cohorts, other programmes and drafts', async () => {
      const s = await student(ids.a1, true);
      const ok = await s.agent.get(`/api/v1/me/resources/${resource['a1-file']}/file`).buffer(true).parse((r, cb) => {
        const chunks: Buffer[] = [];
        r.on('data', (c: Buffer) => chunks.push(c));
        r.on('end', () => cb(null, Buffer.concat(chunks)));
      });
      expect(ok.status).toBe(200);
      expect(ok.headers['content-disposition']).toContain('attachment');
      expect(ok.headers['cache-control']).toContain('no-store');
      expect((ok.body as Buffer).equals(PNG)).toBe(true);

      for (const key of ['a2-file', 'other-programme', 'draft', 'all-cohorts']) { // last one is a LINK, not a file
        expect((await s.agent.get(`/api/v1/me/resources/${resource[key]}/file`)).status).toBe(404);
      }
      expect((await s.agent.get(`/api/v1/me/resources/${randomUUID()}/file`)).status).toBe(404);
    });

    it('shows announcements for everyone, their programme and their cohort, newest first', async () => {
      const s = await student(ids.a1, true);
      const res = await s.agent.get('/api/v1/me/announcements').expect(200);
      expect(mine(res.body.data)).toEqual(['cohort-a1', 'programme-a', 'everyone']);
      expect(res.body.meta.pagination).toMatchObject({ page: 1 });
      const dash = await s.agent.get('/api/v1/me/dashboard').expect(200);
      expect(mine(dash.body.data.announcements)).toEqual(['cohort-a1', 'programme-a', 'everyone']);
      expect(res.body.data[0]).toMatchObject({ body: expect.any(String), publishedAt: expect.any(String) });

      const paged = await s.agent.get('/api/v1/me/announcements?limit=1&page=2').expect(200);
      expect(paged.body.data).toHaveLength(1);
      expect(paged.body.meta.pagination.hasPrev).toBe(true);
    });

    it('gives a different cohort its own announcements and resources', async () => {
      const s = await student(ids.a2, true);
      const titles = mine((await s.agent.get('/api/v1/me/announcements').expect(200)).body.data);
      expect(titles).toEqual(['cohort-a2', 'programme-a', 'everyone']);
      expect(mine((await s.agent.get('/api/v1/me/resources').expect(200)).body.data).sort()).toEqual(['a2-file', 'a2-only', 'all-cohorts']);
    });

    it('loses access to course material when the enrolment is withdrawn', async () => {
      const s = await student(ids.a1, true);
      await prisma.enrollment.updateMany({ where: { userId: s.user.id }, data: { status: 'WITHDRAWN' } });
      expect((await s.agent.get('/api/v1/me/dashboard').expect(200)).body.data.enrollments).toEqual([]);
      expect((await s.agent.get('/api/v1/me/resources').expect(200)).body.data).toEqual([]);
      expect((await s.agent.get(`/api/v1/me/resources/${resource['a1-file']}/file`)).status).toBe(404);
      expect((await s.agent.get('/api/v1/me/announcements').expect(200)).body.data).toEqual([]);
    });
  });

  describe('access control', () => {
    it('is for signed-in students only', async () => {
      for (const url of ['dashboard', 'resources', 'announcements', `resources/${resource['a1-file']}/file`]) {
        expect((await request(server()).get(`/api/v1/me/${url}`)).status).toBe(401);
      }
      const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
      for (const url of ['dashboard', 'resources', 'announcements']) {
        expect((await officer.agent.get(`/api/v1/me/${url}`)).status).toBe(403);
      }
    });
  });
});
