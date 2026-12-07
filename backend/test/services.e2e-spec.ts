import { randomUUID } from 'node:crypto';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';
import { PasswordService } from '../src/auth/password.service.js';
import { ROLE_KEYS } from '../src/auth/permissions.js';
import { LEAD_ALERT_RECIPIENTS_KEY } from '../src/crm/intake.service.js';
import { PricingModel, PublishStatus, UserStatus, UserType } from '../src/generated/prisma/enums.js';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { syncRolesAndPermissions } from '../src/seed/rbac.js';

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('Services catalogue, lead intake and staff CRM (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  const PASSWORD = 'a-long-test-password-1';
  const run = randomUUID().slice(0, 8); // keeps this run's data apart in the shared test database
  const alertEmail = `alerts-${run}@test.local`;

  let categoryId: string;
  const slugs = { fixed: `fixed-${run}`, from: `from-${run}`, quote: `quote-${run}`, draft: `draft-${run}`, hidden: `hidden-${run}` };
  const categorySlug = `cat-${run}`;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
    await syncRolesAndPermissions(prisma);

    const category = await prisma.serviceCategory.create({ data: { name: `Cat ${run}`, slug: categorySlug } });
    categoryId = category.id;
    const hiddenCategory = await prisma.serviceCategory.create({ data: { name: `Hidden ${run}`, slug: `hc-${run}`, isActive: false } });
    const base = { summary: `Summary ${run}`, description: 'Full description', publishedAt: new Date() };
    await prisma.service.createMany({
      data: [
        { ...base, categoryId, name: `Alpha ${run}`, slug: slugs.fixed, sortOrder: 1, status: PublishStatus.PUBLISHED, pricingModel: PricingModel.FIXED, priceAmount: '150000' },
        { ...base, categoryId, name: `Beta ${run}`, slug: slugs.from, sortOrder: 2, status: PublishStatus.PUBLISHED, pricingModel: PricingModel.STARTING_FROM, priceAmount: '99.5', highlights: { deliverables: ['a', 'b'] } },
        { ...base, categoryId, name: `Gamma ${run}`, slug: slugs.quote, sortOrder: 3, status: PublishStatus.PUBLISHED, pricingModel: PricingModel.CONTACT_FOR_QUOTE },
        { ...base, categoryId, name: `Draft ${run}`, slug: slugs.draft, status: PublishStatus.DRAFT },
        { ...base, categoryId: hiddenCategory.id, name: `Hidden ${run}`, slug: slugs.hidden, status: PublishStatus.PUBLISHED },
      ],
    });
    await prisma.platformSetting.upsert({
      where: { key: LEAD_ALERT_RECIPIENTS_KEY },
      update: { value: [alertEmail] },
      create: { key: LEAD_ALERT_RECIPIENTS_KEY, value: [alertEmail] },
    });
  });

  afterAll(async () => {
    await prisma.platformSetting.delete({ where: { key: LEAD_ALERT_RECIPIENTS_KEY } }).catch(() => undefined);
    await app.close();
  });

  const server = () => app.getHttpServer();
  const email = (tag: string) => `${tag}-${randomUUID().slice(0, 8)}@test.local`;

  async function staff(role: string) {
    const address = email('staff');
    const r = await prisma.role.findUniqueOrThrow({ where: { key: role } });
    const user = await prisma.user.create({
      data: {
        email: address, firstName: 'Staff', lastName: 'Member', type: UserType.STAFF, status: UserStatus.ACTIVE,
        passwordHash: await passwords.hash(PASSWORD), userRoles: { create: { roleId: r.id } },
      },
    });
    const agent = request.agent(server());
    const login = await agent.post('/api/v1/auth/login').send({ email: address, password: PASSWORD });
    return { user, agent, csrf: login.body.data.csrfToken as string };
  }

  describe('public catalogue', () => {
    it('lists only published services in active categories, with the pricing state', async () => {
      const res = await request(server()).get(`/api/v1/services?categorySlug=${categorySlug}`).expect(200);
      expect(res.headers['cache-control']).toContain('public');
      const bySlug = Object.fromEntries(res.body.data.map((s: { slug: string }) => [s.slug, s]));
      expect(Object.keys(bySlug).sort()).toEqual([slugs.fixed, slugs.from, slugs.quote].sort());
      expect(bySlug[slugs.fixed].price).toEqual({ model: 'FIXED', amount: '150000.00', currency: 'NGN' });
      expect(bySlug[slugs.from].price.amount).toBe('99.50');
      expect(bySlug[slugs.quote].price).toEqual({ model: 'CONTACT_FOR_QUOTE', amount: null, currency: 'NGN' });
      expect(res.body.meta.pagination).toMatchObject({ page: 1, total: 3 });
    });

    it('never leaks internal fields', async () => {
      const res = await request(server()).get(`/api/v1/services/${slugs.fixed}`).expect(200);
      expect(Object.keys(res.body.data).sort()).toEqual(
        ['category', 'description', 'highlights', 'id', 'name', 'price', 'publishedAt', 'slug', 'summary'].sort(),
      );
    });

    it('paginates and searches', async () => {
      const page = await request(server()).get(`/api/v1/services?categorySlug=${categorySlug}&limit=2&page=2`).expect(200);
      expect(page.body.data).toHaveLength(1);
      expect(page.body.meta.pagination).toMatchObject({ hasPrev: true, hasNext: false, totalPages: 2 });
      const search = await request(server()).get(`/api/v1/services?q=${encodeURIComponent(`beta ${run}`)}`).expect(200);
      expect(search.body.data.map((s: { slug: string }) => s.slug)).toEqual([slugs.from]);
    });

    it('returns 404 for drafts, services in inactive categories and unknown slugs', async () => {
      for (const slug of [slugs.draft, slugs.hidden, 'nope-nope']) {
        const res = await request(server()).get(`/api/v1/services/${slug}`);
        expect(res.status).toBe(404);
        expect(res.body.error.code).toBe('SERVICE_NOT_FOUND');
      }
    });

    it('lists categories that have published services', async () => {
      const res = await request(server()).get('/api/v1/services/categories').expect(200);
      const slugsListed = res.body.data.map((c: { slug: string }) => c.slug);
      expect(slugsListed).toContain(categorySlug);
      expect(slugsListed).not.toContain(`hc-${run}`);
    });

    it('rejects invalid query parameters', async () => {
      const res = await request(server()).get('/api/v1/services?limit=500');
      expect(res.status).toBe(422);
    });
  });

  describe('lead intake', () => {
    const valid = (over: Record<string, unknown> = {}) => ({
      name: 'Ada Obi', email: email('visitor'), message: 'I need a new website for my shop.', ...over,
    });

    it('creates a lead, queues a staff alert and writes an audit entry', async () => {
      const body = valid({ serviceSlug: slugs.fixed, company: 'Obi Stores', phone: '+234 801 234 5678' });
      const res = await request(server()).post('/api/v1/services/enquiries').send(body).expect(201);
      const lead = await prisma.lead.findUniqueOrThrow({ where: { id: res.body.data.reference } });
      expect(lead).toMatchObject({ email: body.email, source: 'SERVICE_ENQUIRY', status: 'NEW', company: 'Obi Stores' });

      const alert = await prisma.notification.findFirst({ where: { dedupeKey: `lead-alert:${lead.id}:${alertEmail}` } });
      expect(alert?.type).toBe('ADMIN_ALERT');
      const confirmation = await prisma.notification.findFirst({ where: { recipientEmail: body.email, type: 'LEAD_RECEIVED' } });
      expect(confirmation?.payload).toMatchObject({ name: 'Ada Obi', source: 'SERVICE_ENQUIRY' });
      expect(await prisma.auditLog.count({ where: { action: 'lead.created', entityId: lead.id } })).toBe(1);
    });

    it('normalises e-mail and strips control characters', async () => {
      const raw = email('MiXeD');
      const res = await request(server()).post('/api/v1/services/enquiries')
        .send(valid({ email: `  ${raw.toUpperCase()} `, name: 'Bo\u0000b Smith', message: 'Line one\nLine two is long enough' })).expect(201);
      const lead = await prisma.lead.findUniqueOrThrow({ where: { id: res.body.data.reference } });
      expect(lead.email).toBe(raw.toLowerCase());
      expect(lead.name).toBe('Bob Smith');
      expect(lead.message).toContain('\n');
    });

    it('validates input with 422 and field details', async () => {
      const res = await request(server()).post('/api/v1/services/enquiries')
        .send({ name: 'A', email: 'bad', message: 'short', phone: 'abc' });
      expect(res.status).toBe(422);
      const fields = res.body.error.details.map((d: { field: string }) => d.field).sort();
      expect(fields).toEqual(['email', 'message', 'name', 'phone']);
    });

    it('rejects unknown fields and unknown or unpublished services', async () => {
      expect((await request(server()).post('/api/v1/services/enquiries').send({ ...valid(), admin: true })).status).toBe(422);
      const draft = await request(server()).post('/api/v1/services/enquiries').send(valid({ serviceSlug: slugs.draft }));
      expect(draft.status).toBe(404);
    });

    it('silently drops submissions that fill the honeypot', async () => {
      const body = valid({ website: 'http://spam.example' });
      const res = await request(server()).post('/api/v1/services/enquiries').send(body).expect(201);
      expect(res.body.data.reference).toEqual(expect.any(String));
      expect(await prisma.lead.count({ where: { email: body.email } })).toBe(0);
    });

    it('treats an immediate re-submission as the same lead', async () => {
      const body = valid({ serviceSlug: slugs.from });
      const first = await request(server()).post('/api/v1/services/enquiries').send(body).expect(201);
      const second = await request(server()).post('/api/v1/services/enquiries').send(body).expect(201);
      expect(second.body.data.reference).toBe(first.body.data.reference);
      expect(await prisma.lead.count({ where: { email: body.email } })).toBe(1);
    });

    it('works even when the visitor still has stale auth cookies (no CSRF header)', async () => {
      await request(server()).post('/api/v1/services/enquiries')
        .set('Cookie', ['sk_access=stale', 'sk_csrf=x']).send(valid()).expect(201);
    });

    it('creates a consultation request with its consultation row', async () => {
      const when = new Date(Date.now() + 7 * 86_400_000).toISOString();
      const body = { name: 'Chidi Eze', email: email('consult'), topic: 'Mobile app', preferredAt: when, timezone: 'Africa/Lagos', serviceSlug: slugs.quote };
      const res = await request(server()).post('/api/v1/consultations').send(body).expect(201);
      const lead = await prisma.lead.findUniqueOrThrow({ where: { id: res.body.data.reference }, include: { consultations: true } });
      expect(lead.source).toBe('CONSULTATION_REQUEST');
      expect(lead.consultations).toHaveLength(1);
      expect(lead.consultations[0]).toMatchObject({ status: 'REQUESTED', timezone: 'Africa/Lagos', topic: 'Mobile app' });
    });

    it('rejects past dates and invalid time zones for consultations', async () => {
      const res = await request(server()).post('/api/v1/consultations')
        .send({ name: 'Chidi Eze', email: email('c2'), preferredAt: '2020-01-01T10:00:00.000Z', timezone: 'Mars/Phobos' });
      expect(res.status).toBe(422);
      expect(res.body.error.details.map((d: { field: string }) => d.field).sort()).toEqual(['preferredAt', 'timezone']);
    });
  });

  describe('staff CRM', () => {
    async function newLead() {
      const body = { name: 'CRM Test', email: email('crm'), message: 'Please contact me about pricing.', serviceSlug: slugs.fixed };
      const res = await request(server()).post('/api/v1/services/enquiries').send(body).expect(201);
      return { id: res.body.data.reference as string, email: body.email };
    }

    it('requires authentication and the right permissions', async () => {
      const lead = await newLead();
      expect((await request(server()).get('/api/v1/leads')).status).toBe(401);
      const finance = await staff(ROLE_KEYS.FINANCE_OFFICER);
      expect((await finance.agent.get('/api/v1/leads')).status).toBe(403);
      expect((await finance.agent.get(`/api/v1/leads/${lead.id}`)).status).toBe(403);
    });

    it('lists, filters and searches leads', async () => {
      const lead = await newLead();
      const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);
      const res = await manager.agent.get(`/api/v1/leads?q=${encodeURIComponent(lead.email)}&status=NEW`).expect(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0]).toMatchObject({ id: lead.id, status: 'NEW', service: { slug: slugs.fixed } });
      expect(res.body.data[0]).not.toHaveProperty('internalNotes');
      expect(res.body.meta.pagination.total).toBe(1);
    });

    it('shows lead detail with notes and consultations', async () => {
      const lead = await newLead();
      const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);
      const res = await manager.agent.get(`/api/v1/leads/${lead.id}`).expect(200);
      expect(res.body.data).toMatchObject({ id: lead.id, message: 'Please contact me about pricing.', internalNotes: null, consultations: [] });
      expect((await manager.agent.get(`/api/v1/leads/${randomUUID()}`)).body.error.code).toBe('LEAD_NOT_FOUND');
      expect((await manager.agent.get('/api/v1/leads/not-a-uuid')).status).toBe(400);
    });

    it('assigns, changes stage, adds notes and audits each change', async () => {
      const lead = await newLead();
      const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);
      const res = await manager.agent.patch(`/api/v1/leads/${lead.id}`).set('X-CSRF-Token', manager.csrf)
        .send({ status: 'CONTACTED', assignedToId: manager.user.id, internalNotes: 'Called, wants a quote.' }).expect(200);
      expect(res.body.data).toMatchObject({
        status: 'CONTACTED', internalNotes: 'Called, wants a quote.', assignedTo: { id: manager.user.id },
      });
      const entries = await prisma.auditLog.findMany({ where: { action: 'lead.updated', entityId: lead.id } });
      expect(entries).toHaveLength(1);
      expect(entries[0]!.actorId).toBe(manager.user.id);
      expect(JSON.stringify(entries[0]!.after)).not.toContain('wants a quote'); // notes are not copied into the log
    });

    it('does not write an audit entry when nothing changed', async () => {
      const lead = await newLead();
      const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);
      await manager.agent.patch(`/api/v1/leads/${lead.id}`).set('X-CSRF-Token', manager.csrf).send({ status: 'NEW' }).expect(200);
      expect(await prisma.auditLog.count({ where: { action: 'lead.updated', entityId: lead.id } })).toBe(0);
    });

    it('only accepts active staff as assignees, and allows unassigning', async () => {
      const lead = await newLead();
      const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);
      const student = await prisma.user.create({
        data: { email: email('stu'), firstName: 'S', lastName: 'T', type: UserType.STUDENT, status: UserStatus.ACTIVE },
      });
      const bad = await manager.agent.patch(`/api/v1/leads/${lead.id}`).set('X-CSRF-Token', manager.csrf).send({ assignedToId: student.id });
      expect(bad.status).toBe(422);
      expect(bad.body.error.code).toBe('ASSIGNEE_INVALID');
      await manager.agent.patch(`/api/v1/leads/${lead.id}`).set('X-CSRF-Token', manager.csrf).send({ assignedToId: manager.user.id }).expect(200);
      const cleared = await manager.agent.patch(`/api/v1/leads/${lead.id}`).set('X-CSRF-Token', manager.csrf).send({ assignedToId: null }).expect(200);
      expect(cleared.body.data.assignedTo).toBeNull();
    });

    it('needs the write permission and a CSRF token to change a lead', async () => {
      const lead = await newLead();
      const officer = await staff(ROLE_KEYS.ADMISSIONS_OFFICER);
      expect((await officer.agent.patch(`/api/v1/leads/${lead.id}`).set('X-CSRF-Token', officer.csrf).send({ status: 'LOST' })).status).toBe(403);
      const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);
      expect((await manager.agent.patch(`/api/v1/leads/${lead.id}`).send({ status: 'LOST' })).body.error.code).toBe('CSRF_TOKEN_INVALID');
    });

    it('schedules a consultation, requiring a date', async () => {
      const when = new Date(Date.now() + 5 * 86_400_000).toISOString();
      const created = await request(server()).post('/api/v1/consultations')
        .send({ name: 'Sched Test', email: email('sch'), topic: 'Kick-off call' }).expect(201);
      const lead = await prisma.lead.findUniqueOrThrow({ where: { id: created.body.data.reference }, include: { consultations: true } });
      const consultationId = lead.consultations[0]!.id;
      const manager = await staff(ROLE_KEYS.SERVICE_MANAGER);

      const missing = await manager.agent.patch(`/api/v1/consultations/${consultationId}`).set('X-CSRF-Token', manager.csrf).send({ status: 'SCHEDULED' });
      expect(missing.status).toBe(422);
      const ok = await manager.agent.patch(`/api/v1/consultations/${consultationId}`).set('X-CSRF-Token', manager.csrf)
        .send({ status: 'SCHEDULED', scheduledAt: when, timezone: 'Africa/Lagos', notes: 'Zoom link sent' }).expect(200);
      expect(ok.body.data).toMatchObject({ status: 'SCHEDULED', timezone: 'Africa/Lagos', notes: 'Zoom link sent' });
      expect(await prisma.auditLog.count({ where: { action: 'consultation.updated', entityId: consultationId } })).toBe(1);
    });
  });
});
