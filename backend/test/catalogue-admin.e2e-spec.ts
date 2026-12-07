import { randomUUID } from 'node:crypto';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';
import { PasswordService } from '../src/auth/password.service.js';
import { ROLE_KEYS } from '../src/auth/permissions.js';
import { UserStatus, UserType } from '../src/generated/prisma/enums.js';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { syncRolesAndPermissions } from '../src/seed/rbac.js';

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('Staff: categories, services, programmes and cohorts (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  const PASSWORD = 'a-long-test-password-1';
  const run = randomUUID().slice(0, 8);
  const N = (name: string) => `C${run} ${name}`;
  const slug = (name: string) => `c${run}-${name}`;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
    await syncRolesAndPermissions(prisma);
  });

  afterAll(async () => {
    await app.close();
  });

  const server = () => app.getHttpServer();
  async function staff(role: string) {
    const address = `staff-${randomUUID().slice(0, 8)}@test.local`;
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
  const send = (s: Staff, method: 'post' | 'patch' | 'delete', url: string, body?: Record<string, unknown>) => {
    const req = s.agent[method](`/api/v1/${url}`).set('X-CSRF-Token', s.csrf);
    return body ? req.send(body) : req;
  };

  let serviceMgr: Staff;
  let contentMgr: Staff;
  const getServiceMgr = async () => (serviceMgr ??= await staff(ROLE_KEYS.SERVICE_MANAGER));
  const getContentMgr = async () => (contentMgr ??= await staff(ROLE_KEYS.CONTENT_MANAGER));

  describe('service categories and services', () => {
    let categoryId: string;

    it('creates a category with a generated slug, and refuses a duplicate', async () => {
      const m = await getServiceMgr();
      const res = await send(m, 'post', 'staff/service-categories', { name: N('Web & Mobile'), sortOrder: 5 }).expect(201);
      expect(res.body.data).toMatchObject({ name: N('Web & Mobile'), isActive: true, serviceCount: 0, sortOrder: 5 });
      expect(res.body.data.slug).toMatch(/^c[0-9a-f]{8}-web-and-mobile$/);
      categoryId = res.body.data.id;

      const dup = await send(m, 'post', 'staff/service-categories', { name: N('Web & Mobile') });
      expect(dup.status).toBe(409);
      expect(dup.body.error.code).toBe('CATEGORY_EXISTS');
    });

    it('creates a draft service that the public cannot see, then publishes it', async () => {
      const m = await getServiceMgr();
      const created = await send(m, 'post', 'staff/services', {
        categoryId, name: N('Custom Web App'), slug: slug('web-app'), summary: 'Built to fit', description: 'Long text',
        pricingModel: 'STARTING_FROM', priceAmount: '150000', highlights: ['Responsive', 'Secure'],
      }).expect(201);
      const id = created.body.data.id as string;
      expect(created.body.data).toMatchObject({
        status: 'DRAFT', priceAmount: '150000.00', currency: 'NGN', publishedAt: null, highlights: ['Responsive', 'Secure'], categoryName: N('Web & Mobile'),
      });
      expect((await request(server()).get(`/api/v1/services/${slug('web-app')}`)).status).toBe(404);

      const published = await send(m, 'patch', `staff/services/${id}`, { status: 'PUBLISHED' }).expect(200);
      expect(published.body.data.status).toBe('PUBLISHED');
      expect(published.body.data.publishedAt).not.toBeNull();
      const pub = await request(server()).get(`/api/v1/services/${slug('web-app')}`).expect(200);
      expect(pub.body.data.name).toBe(N('Custom Web App'));

      const archived = await send(m, 'patch', `staff/services/${id}`, { status: 'ARCHIVED' }).expect(200);
      expect(archived.body.data.status).toBe('ARCHIVED');
      expect((await request(server()).get(`/api/v1/services/${slug('web-app')}`)).status).toBe(404);
      expect(await prisma.auditLog.count({ where: { action: 'service.updated', entityId: id } })).toBe(2);
    });

    it('enforces the pricing rules', async () => {
      const m = await getServiceMgr();
      const base = { categoryId, summary: 's', description: 'd' };
      const noPrice = await send(m, 'post', 'staff/services', { ...base, name: N('P1'), pricingModel: 'FIXED' });
      expect(noPrice.status).toBe(422);
      expect(noPrice.body.error.details[0].field).toBe('priceAmount');
      expect((await send(m, 'post', 'staff/services', { ...base, name: N('P2'), pricingModel: 'CONTACT_FOR_QUOTE', priceAmount: '100' })).status).toBe(422);
      expect((await send(m, 'post', 'staff/services', { ...base, name: N('P3'), pricingModel: 'FIXED', priceAmount: '-5' })).status).toBe(422);
      expect((await send(m, 'post', 'staff/services', { ...base, name: N('P4'), pricingModel: 'FIXED', priceAmount: '10.123' })).status).toBe(422);
      expect((await send(m, 'post', 'staff/services', { ...base, categoryId: randomUUID(), name: N('P5'), pricingModel: 'CONTACT_FOR_QUOTE' })).status).toBe(422);
    });

    it('records price changes in the history, and only real changes', async () => {
      const m = await getServiceMgr();
      const created = await send(m, 'post', 'staff/services', {
        categoryId, name: N('Hosting'), slug: slug('hosting'), summary: 's', description: 'd', pricingModel: 'FIXED', priceAmount: '50000.00',
      }).expect(201);
      const id = created.body.data.id as string;

      await send(m, 'patch', `staff/services/${id}`, { priceAmount: '50000' }).expect(200); // same price, other format: no new row
      await send(m, 'patch', `staff/services/${id}`, { summary: 'new summary' }).expect(200); // not a price change
      await send(m, 'patch', `staff/services/${id}`, { priceAmount: '65000', priceChangeReason: 'Costs went up' }).expect(200);
      const quote = await send(m, 'patch', `staff/services/${id}`, { pricingModel: 'CONTACT_FOR_QUOTE' }).expect(200);
      expect(quote.body.data).toMatchObject({ pricingModel: 'CONTACT_FOR_QUOTE', priceAmount: null });

      const history = await m.agent.get(`/api/v1/staff/services/${id}/price-history`).expect(200);
      expect(history.body.data).toHaveLength(3); // initial, 65000, quote
      expect(history.body.data.map((h: { priceAmount: string | null }) => h.priceAmount)).toEqual([null, '65000.00', '50000.00']);
      expect(history.body.data[1].reason).toBe('Costs went up');
    });

    it('refuses a slug that is already used, and lists with filters', async () => {
      const m = await getServiceMgr();
      const dup = await send(m, 'post', 'staff/services', {
        categoryId, name: N('Other'), slug: slug('hosting'), summary: 's', description: 'd', pricingModel: 'CONTACT_FOR_QUOTE',
      });
      expect(dup.status).toBe(409);
      expect(dup.body.error.code).toBe('SERVICE_SLUG_TAKEN');

      const list = await m.agent.get('/api/v1/staff/services').query({ categoryId, status: 'DRAFT' }).expect(200);
      expect(list.body.data.every((s: { categoryId: string; status: string }) => s.categoryId === categoryId && s.status === 'DRAFT')).toBe(true);
      expect(list.body.meta.pagination.total).toBeGreaterThanOrEqual(1);
      const search = await m.agent.get('/api/v1/staff/services').query({ q: N('Hosting') }).expect(200);
      expect(search.body.data).toHaveLength(1);
    });

    it('deactivates a category, and deletes it only when empty', async () => {
      const m = await getServiceMgr();
      const off = await send(m, 'patch', `staff/service-categories/${categoryId}`, { isActive: false }).expect(200);
      expect(off.body.data.isActive).toBe(false);
      const blocked = await send(m, 'delete', `staff/service-categories/${categoryId}`);
      expect(blocked.status).toBe(409);
      expect(blocked.body.error.code).toBe('CATEGORY_HAS_SERVICES');

      const empty = await send(m, 'post', 'staff/service-categories', { name: N('Empty') }).expect(201);
      await send(m, 'delete', `staff/service-categories/${empty.body.data.id}`).expect(204);
      expect((await send(m, 'delete', `staff/service-categories/${empty.body.data.id}`)).status).toBe(404);
    });

    it('is only for staff with the services permission, with sign-in and a CSRF token', async () => {
      const m = await getServiceMgr();
      expect((await request(server()).get('/api/v1/staff/services')).status).toBe(401);
      const finance = await staff(ROLE_KEYS.FINANCE_OFFICER);
      expect((await finance.agent.get('/api/v1/staff/services')).status).toBe(403);
      expect((await send(finance, 'post', 'staff/service-categories', { name: N('Nope') })).status).toBe(403);
      const noCsrf = await m.agent.post('/api/v1/staff/service-categories').send({ name: N('NoCsrf') });
      expect(noCsrf.status).toBe(403);
      expect((await send(m, 'patch', `staff/services/${randomUUID()}`, { summary: 'x' })).status).toBe(404);
      expect((await m.agent.get('/api/v1/staff/services/not-a-uuid')).status).toBe(400);
    });
  });

  describe('programmes', () => {
    it('creates a programme with a validated application form, then publishes it for the public', async () => {
      const m = await getContentMgr();
      const form = { fields: [{ key: 'education', label: 'Highest education', type: 'select', required: true, options: ['SSCE', 'BSc'] }] };
      const created = await send(m, 'post', 'staff/programmes', {
        name: N('Full-Stack'), slug: slug('fullstack'), summary: 'Learn it', description: 'Long', deliveryMode: 'HYBRID',
        durationLabel: '12 weeks', feeAmount: '150000', applicationSchema: form,
      }).expect(201);
      const id = created.body.data.id as string;
      expect(created.body.data).toMatchObject({ status: 'DRAFT', feeAmount: '150000.00', currency: 'NGN', cohortCount: 0, applicationSchema: form });
      expect((await request(server()).get(`/api/v1/training/programmes/${slug('fullstack')}`)).status).toBe(404);

      const published = await send(m, 'patch', `staff/programmes/${id}`, { status: 'PUBLISHED' }).expect(200);
      expect(published.body.data.publishedAt).not.toBeNull();
      const pub = await request(server()).get(`/api/v1/training/programmes/${slug('fullstack')}`).expect(200);
      expect(pub.body.data.name).toBe(N('Full-Stack'));
    });

    it('rejects a broken application form, bad fees and duplicate slugs', async () => {
      const m = await getContentMgr();
      const base = { summary: 's', description: 'd', deliveryMode: 'ONLINE', feeAmount: '1000' };
      const badForm = await send(m, 'post', 'staff/programmes', { ...base, name: N('Bad form'), applicationSchema: { fields: [{ key: 'x', label: 'X', type: 'select' }] } });
      expect(badForm.status).toBe(422);
      expect(badForm.body.error.details[0].field).toBe('applicationSchema');
      expect((await send(m, 'post', 'staff/programmes', { ...base, name: N('Bad fee'), feeAmount: '-1' })).status).toBe(422);
      expect((await send(m, 'post', 'staff/programmes', { ...base, name: N('Bad mode'), deliveryMode: 'TELEPATHY' })).status).toBe(422);
      const dup = await send(m, 'post', 'staff/programmes', { ...base, name: N('Dup'), slug: slug('fullstack') });
      expect(dup.status).toBe(409);
      expect(dup.body.error.code).toBe('PROGRAMME_SLUG_TAKEN');
    });

    it('changes the fee and clears the form, and needs the programmes permission', async () => {
      const m = await getContentMgr();
      const created = await send(m, 'post', 'staff/programmes', {
        name: N('Data'), summary: 's', description: 'd', deliveryMode: 'ONLINE', feeAmount: '90000',
        applicationSchema: { fields: [{ key: 'a', label: 'A', type: 'text' }] },
      }).expect(201);
      const id = created.body.data.id as string;
      const updated = await send(m, 'patch', `staff/programmes/${id}`, { feeAmount: '95000.50', applicationSchema: null }).expect(200);
      expect(updated.body.data).toMatchObject({ feeAmount: '95000.50', applicationSchema: null });
      expect(await prisma.auditLog.count({ where: { action: 'programme.updated', entityId: id } })).toBe(1);

      const list = await m.agent.get('/api/v1/staff/programmes').query({ q: N('Data') }).expect(200);
      expect(list.body.data).toHaveLength(1);
      const finance = await staff(ROLE_KEYS.FINANCE_OFFICER);
      expect((await finance.agent.get('/api/v1/staff/programmes')).status).toBe(403);
      expect((await (await getServiceMgr()).agent.get('/api/v1/staff/programmes')).status).toBe(403);
    });
  });

  describe('cohorts', () => {
    let draftProgrammeId: string;
    let liveProgrammeId: string;

    beforeAll(async () => {
      const make = (tag: string, status: 'DRAFT' | 'PUBLISHED') => prisma.programme.create({
        data: { name: N(`Cohort host ${tag}`), slug: slug(`host-${tag}`), summary: 's', description: 'd', deliveryMode: 'ONLINE', feeAmount: '100000', status },
      });
      draftProgrammeId = (await make('draft', 'DRAFT')).id;
      liveProgrammeId = (await make('live', 'PUBLISHED')).id;
    });

    const body = (extra: Record<string, unknown> = {}) => ({
      programmeId: liveProgrammeId, code: '2027-jan', name: N('January'), startDate: '2027-01-18', endDate: '2027-04-09', capacity: 30, ...extra,
    });

    it('creates a draft cohort, with the code upper-cased and the programme fee as the effective fee', async () => {
      const m = await getContentMgr();
      const res = await send(m, 'post', 'staff/cohorts', body()).expect(201);
      expect(res.body.data).toMatchObject({
        code: '2027-JAN', status: 'DRAFT', capacity: 30, seatsTaken: 0, feeAmount: null, effectiveFee: '100000.00',
        startDate: '2027-01-18', endDate: '2027-04-09', admissionStatus: 'CLOSED', waitlistEnabled: true, applicationCount: 0,
      });
      const dup = await send(m, 'post', 'staff/cohorts', body());
      expect(dup.status).toBe(409);
      expect(dup.body.error.code).toBe('COHORT_CODE_TAKEN');
    });

    it('opens a cohort only for a published programme, then visitors see it as Open', async () => {
      const m = await getContentMgr();
      const blocked = await send(m, 'post', 'staff/cohorts', body({ programmeId: draftProgrammeId, status: 'OPEN' }));
      expect(blocked.status).toBe(409);
      expect(blocked.body.error.code).toBe('PROGRAMME_NOT_PUBLISHED');

      const created = await send(m, 'post', 'staff/cohorts', body({ code: 'OPENME', status: 'OPEN', feeAmount: '80000' })).expect(201);
      expect(created.body.data).toMatchObject({ status: 'OPEN', admissionStatus: 'OPEN', effectiveFee: '80000.00' });
      const pub = await request(server()).get(`/api/v1/training/programmes/${slug('host-live')}`).expect(200);
      expect(pub.body.data.cohorts.some((c: { code: string }) => c.code === 'OPENME')).toBe(true);

      const draftCohort = await send(m, 'post', 'staff/cohorts', body({ programmeId: draftProgrammeId, code: 'D1' })).expect(201);
      const opening = await send(m, 'patch', `staff/cohorts/${draftCohort.body.data.id}`, { status: 'OPEN' });
      expect(opening.status).toBe(409);
      expect(opening.body.error.code).toBe('PROGRAMME_NOT_PUBLISHED');

      const closed = await send(m, 'patch', `staff/cohorts/${created.body.data.id}`, { status: 'CLOSED', feeAmount: null }).expect(200);
      expect(closed.body.data).toMatchObject({ status: 'CLOSED', admissionStatus: 'CLOSED', feeAmount: null, effectiveFee: '100000.00' });
    });

    it('never lets capacity drop below the seats already taken', async () => {
      const m = await getContentMgr();
      const created = await send(m, 'post', 'staff/cohorts', body({ code: 'SEATS', capacity: 10 })).expect(201);
      const id = created.body.data.id as string;
      await prisma.cohort.update({ where: { id }, data: { seatsTaken: 6 } });

      const low = await send(m, 'patch', `staff/cohorts/${id}`, { capacity: 5 });
      expect(low.status).toBe(409);
      expect(low.body.error.code).toBe('CAPACITY_BELOW_SEATS_TAKEN');
      expect((await prisma.cohort.findUniqueOrThrow({ where: { id } })).capacity).toBe(10);

      const ok = await send(m, 'patch', `staff/cohorts/${id}`, { capacity: 6 }).expect(200);
      expect(ok.body.data).toMatchObject({ capacity: 6, seatsTaken: 6 });
    });

    it('validates dates and keeps finished cohorts final', async () => {
      const m = await getContentMgr();
      const back = await send(m, 'post', 'staff/cohorts', body({ code: 'DATES', endDate: '2026-12-01' }));
      expect(back.status).toBe(422);
      expect(back.body.error.details[0].field).toBe('endDate');
      expect((await send(m, 'post', 'staff/cohorts', body({
        code: 'WINDOW', applicationOpensAt: '2027-01-10T00:00:00+01:00', applicationClosesAt: '2027-01-01T00:00:00+01:00',
      }))).status).toBe(422);
      expect((await send(m, 'post', 'staff/cohorts', body({ code: 'ZERO', capacity: 0 }))).status).toBe(422);
      expect((await send(m, 'post', 'staff/cohorts', body({ code: 'bad code!' }))).status).toBe(422);

      const created = await send(m, 'post', 'staff/cohorts', body({ code: 'FINAL' })).expect(201);
      const id = created.body.data.id as string;
      await send(m, 'patch', `staff/cohorts/${id}`, { status: 'CANCELLED' }).expect(200);
      const reopen = await send(m, 'patch', `staff/cohorts/${id}`, { status: 'DRAFT' });
      expect(reopen.status).toBe(409);
      expect(reopen.body.error.code).toBe('COHORT_FINAL');
    });

    it('deletes an unused cohort but not one with applications', async () => {
      const m = await getContentMgr();
      const unused = await send(m, 'post', 'staff/cohorts', body({ code: 'UNUSED' })).expect(201);
      await send(m, 'delete', `staff/cohorts/${unused.body.data.id}`).expect(204);
      expect((await send(m, 'delete', `staff/cohorts/${unused.body.data.id}`)).status).toBe(404);

      const used = await send(m, 'post', 'staff/cohorts', body({ code: 'USED', status: 'OPEN' })).expect(201);
      await request(server()).post('/api/v1/training/applications').send({
        cohortId: used.body.data.id, firstName: 'Ada', lastName: 'Obi', email: `a-${randomUUID().slice(0, 8)}@test.local`, phone: '+234 802 111 2222', answers: {},
      }).expect(201);
      const blocked = await send(m, 'delete', `staff/cohorts/${used.body.data.id}`);
      expect(blocked.status).toBe(409);
      expect(blocked.body.error.code).toBe('COHORT_NOT_EMPTY');
      const detail = await m.agent.get(`/api/v1/staff/cohorts/${used.body.data.id}`).expect(200);
      expect(detail.body.data.applicationCount).toBe(1);
    });

    it('lists with filters, and is for cohort managers only', async () => {
      const m = await getContentMgr();
      const list = await m.agent.get('/api/v1/staff/cohorts').query({ programmeId: liveProgrammeId, status: 'CLOSED' }).expect(200);
      expect(list.body.data.every((c: { programmeId: string; status: string }) => c.programmeId === liveProgrammeId && c.status === 'CLOSED')).toBe(true);
      expect((await request(server()).get('/api/v1/staff/cohorts')).status).toBe(401);
      expect((await (await staff(ROLE_KEYS.FINANCE_OFFICER)).agent.get('/api/v1/staff/cohorts')).status).toBe(403);
      expect((await send(await staff(ROLE_KEYS.ADMISSIONS_OFFICER), 'post', 'staff/cohorts', body({ code: 'NOPE' }))).status).toBe(403);
    });
  });
});
