import { randomUUID } from 'node:crypto';
import { access } from 'node:fs/promises';
import { resolve } from 'node:path';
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

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('Staff: cohort schedule, resources and announcements (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  const PASSWORD = 'a-long-test-password-1';
  const run = randomUUID().slice(0, 8);
  const T = (name: string) => `L${run} ${name}`;
  const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(64, 3)]);
  const PDF = Buffer.concat([Buffer.from('%PDF-1.7\n'), Buffer.alloc(64, 4)]);
  const ZIP = Buffer.concat([Buffer.from([0x50, 0x4b, 0x03, 0x04]), Buffer.alloc(64, 5)]);
  const ids = {} as Record<'progA' | 'progB' | 'a1' | 'a2' | 'b1', string>;
  const hour = 3_600_000;
  const at = (ms: number) => new Date(Date.now() + ms).toISOString();

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
    await syncRolesAndPermissions(prisma);

    const prog = (tag: string) => prisma.programme.create({
      data: { name: `LProg ${tag} ${run}`, slug: `learn-${tag}-${run}`, summary: 's', description: 'd', deliveryMode: 'ONLINE', durationLabel: '12 weeks', feeAmount: '1000', status: PublishStatus.PUBLISHED },
    });
    ids.progA = (await prog('a')).id;
    ids.progB = (await prog('b')).id;
    const cohort = (programmeId: string, code: string) => prisma.cohort.create({
      data: { programmeId, code, name: `LCohort ${code}`, startDate: new Date('2027-01-18'), capacity: 50, status: CohortStatus.OPEN },
    });
    ids.a1 = (await cohort(ids.progA, 'A1')).id;
    ids.a2 = (await cohort(ids.progA, 'A2')).id;
    ids.b1 = (await cohort(ids.progB, 'B1')).id;
  });

  afterAll(async () => {
    await prisma.announcement.deleteMany({ where: { title: { startsWith: `L${run} ` } } });
    await prisma.resource.deleteMany({ where: { title: { startsWith: `L${run} ` } } });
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
  const send = (s: Staff, method: 'post' | 'patch' | 'delete', url: string, body?: Record<string, unknown>) => {
    const req = s.agent[method](`/api/v1/${url}`).set('X-CSRF-Token', s.csrf);
    return body ? req.send(body) : req;
  };
  const upload = (s: Staff, fields: Record<string, string>, file?: { data: Buffer; name: string }) => {
    let req = s.agent.post('/api/v1/resources').set('X-CSRF-Token', s.csrf);
    for (const [k, v] of Object.entries(fields)) req = req.field(k, v);
    return file ? req.attach('file', file.data, file.name) : req;
  };

  let manager: Staff;
  const getManager = async () => (manager ??= await staff(ROLE_KEYS.CONTENT_MANAGER));

  /** An enrolled student of the cohort (apply, admit, pay, verify). */
  async function enrolled(cohortId: string) {
    const address = email('student');
    const applied = await request(server()).post('/api/v1/training/applications').send({
      cohortId, firstName: 'Ada', lastName: 'Obi', email: address, phone: '+234 802 111 2222', answers: {},
    }).expect(201);
    const application = await prisma.application.findUniqueOrThrow({ where: { reference: applied.body.data.reference } });
    await send(await staff(ROLE_KEYS.ADMISSIONS_OFFICER), 'post', `applications/${application.id}/decision`, { decision: 'ADMIT' }).expect(200);
    await prisma.user.update({ where: { email: address }, data: { status: UserStatus.ACTIVE, passwordHash: await passwords.hash(PASSWORD) } });
    const agent = request.agent(server());
    const csrf = (await agent.post('/api/v1/auth/login').send({ email: address, password: PASSWORD }).expect(200)).body.data.csrfToken as string;
    const order = await prisma.order.findUniqueOrThrow({ where: { applicationId: application.id }, include: { payment: true } });
    await agent.post(`/api/v1/me/orders/${order.reference}/proof`).set('X-CSRF-Token', csrf).attach('file', PNG, 'r.png').expect(201);
    await send(await staff(ROLE_KEYS.FINANCE_OFFICER), 'post', `payments/${order.payment!.id}/verify`).expect(200);
    return agent;
  }
  const mineTitles = (items: { title: string }[]) => items.filter((i) => i.title.startsWith(`L${run} `)).map((i) => i.title.slice(`L${run} `.length));

  describe('cohort sessions', () => {
    it('creates, lists, edits and deletes sessions, with an audit trail', async () => {
      const m = await getManager();
      const body = { title: T('Week 1'), startsAt: at(48 * hour), endsAt: at(50 * hour), location: 'Online', joinUrl: 'https://meet.google.com/abc-defg-hij' };
      const created = await send(m, 'post', `cohorts/${ids.a1}/sessions`, body).expect(201);
      expect(created.body.data).toMatchObject({ title: T('Week 1'), cohortId: ids.a1, location: 'Online', joinUrl: body.joinUrl });
      const id = created.body.data.id as string;

      await send(m, 'post', `cohorts/${ids.a1}/sessions`, { ...body, title: T('Week 0'), startsAt: at(24 * hour), endsAt: at(26 * hour) }).expect(201);
      const list = await m.agent.get(`/api/v1/cohorts/${ids.a1}/sessions`).expect(200);
      expect(mineTitles(list.body.data)).toEqual(['Week 0', 'Week 1']); // date order

      const edited = await send(m, 'patch', `sessions/${id}`, { title: T('Week 1 (moved)'), joinUrl: null, location: 'Lagos office' }).expect(200);
      expect(edited.body.data).toMatchObject({ title: T('Week 1 (moved)'), joinUrl: null, location: 'Lagos office' });
      expect(await prisma.auditLog.count({ where: { action: 'cohort_session.updated', entityId: id } })).toBe(1);

      await send(m, 'delete', `sessions/${id}`).expect(204);
      expect((await send(m, 'delete', `sessions/${id}`)).status).toBe(404);
      expect(await prisma.auditLog.count({ where: { action: 'cohort_session.deleted', entityId: id } })).toBe(1);
    });

    it('validates times, links and the cohort', async () => {
      const m = await getManager();
      const ok = { title: T('X'), startsAt: at(hour), endsAt: at(2 * hour) };
      const backwards = await send(m, 'post', `cohorts/${ids.a1}/sessions`, { ...ok, endsAt: at(-hour) });
      expect(backwards.status).toBe(422);
      expect(backwards.body.error.details[0].field).toBe('endsAt');
      expect((await send(m, 'post', `cohorts/${ids.a1}/sessions`, { ...ok, joinUrl: 'http://insecure.example.com' })).status).toBe(422);
      expect((await send(m, 'post', `cohorts/${ids.a1}/sessions`, { ...ok, joinUrl: 'javascript:alert(1)' })).status).toBe(422);
      expect((await send(m, 'post', `cohorts/${ids.a1}/sessions`, { ...ok, startsAt: 'tomorrow' })).status).toBe(422);
      expect((await send(m, 'post', `cohorts/${randomUUID()}/sessions`, ok)).status).toBe(404);

      const made = await send(m, 'post', `cohorts/${ids.a1}/sessions`, ok).expect(201);
      expect((await send(m, 'patch', `sessions/${made.body.data.id}`, { endsAt: at(-5 * hour) })).status).toBe(422);
    });

    it('is only for staff with the cohort permission, with a CSRF token', async () => {
      const url = `cohorts/${ids.a1}/sessions`;
      expect((await request(server()).get(`/api/v1/${url}`)).status).toBe(401);
      const finance = await staff(ROLE_KEYS.FINANCE_OFFICER);
      expect((await finance.agent.get(`/api/v1/${url}`)).status).toBe(403);
      const m = await getManager();
      expect((await m.agent.post(`/api/v1/${url}`).send({ title: 'x', startsAt: at(hour), endsAt: at(2 * hour) })).status).toBe(403); // no CSRF header
      const student = await enrolled(ids.a1);
      expect((await student.get(`/api/v1/${url}`)).status).toBe(403);
    });
  });

  describe('resources', () => {
    const base = () => ({ programmeId: ids.progA, title: T('Handout'), kind: 'FILE' });

    it('uploads a file as a draft, hides it from students until published, then serves it privately', async () => {
      const m = await getManager();
      const student = await enrolled(ids.a1);
      const created = await upload(m, { ...base(), cohortId: ids.a1, sortOrder: '5' }, { data: PDF, name: '../../Week 1 notes.pdf' }).expect(201);
      const id = created.body.data.id as string;
      expect(created.body.data).toMatchObject({ kind: 'FILE', status: 'DRAFT', fileName: 'Week 1 notes.pdf', sizeBytes: PDF.length, cohortId: ids.a1, publishedAt: null });

      const file = await prisma.fileObject.findFirstOrThrow({ where: { resources: { some: { id } } } });
      expect(file).toMatchObject({ mimeType: 'application/pdf', purpose: 'STUDENT_RESOURCE', visibility: 'PRIVATE', status: 'READY' });
      expect(file.storageKey).toMatch(/^resources\/[0-9a-f-]{36}\.pdf$/);
      expect(mineTitles((await student.get('/api/v1/me/resources').expect(200)).body.data)).toEqual([]);

      const published = await send(m, 'patch', `resources/${id}`, { status: 'PUBLISHED' }).expect(200);
      expect(published.body.data.publishedAt).not.toBeNull();
      expect(mineTitles((await student.get('/api/v1/me/resources').expect(200)).body.data)).toEqual(['Handout']);
      const dl = await student.get(`/api/v1/me/resources/${id}/file`).expect(200);
      expect(dl.headers['content-type']).toContain('application/pdf');

      // staff can check the upload too
      expect((await m.agent.get(`/api/v1/resources/${id}/file`)).status).toBe(200);

      await send(m, 'delete', `resources/${id}`).expect(204);
      expect(mineTitles((await student.get('/api/v1/me/resources').expect(200)).body.data)).toEqual([]);
      expect((await student.get(`/api/v1/me/resources/${id}/file`)).status).toBe(404);
      expect((await prisma.fileObject.findUniqueOrThrow({ where: { id: file.id } })).status).toBe('DELETED');
      await expect(access(resolve(process.env.STORAGE_LOCAL_DIR ?? './storage', file.storageKey))).rejects.toThrow();
    });

    it('adds links, accepts Office/ZIP files, and can narrow or widen the audience', async () => {
      const m = await getManager();
      const link = await upload(m, { programmeId: ids.progA, title: T('Video'), kind: 'LINK', linkUrl: 'https://youtu.be/abc123', status: 'PUBLISHED' }).expect(201);
      expect(link.body.data).toMatchObject({ kind: 'LINK', linkUrl: 'https://youtu.be/abc123', status: 'PUBLISHED', fileName: null, cohortId: null });
      const docx = await upload(m, { ...base(), title: T('Slides') }, { data: ZIP, name: 'slides.docx' }).expect(201);
      expect(docx.body.data.fileName).toBe('slides.docx');

      const id = link.body.data.id as string;
      const narrowed = await send(m, 'patch', `resources/${id}`, { cohortId: ids.a2, title: T('Video 2'), description: 'Watch first', sortOrder: 3 }).expect(200);
      expect(narrowed.body.data).toMatchObject({ cohortId: ids.a2, description: 'Watch first', sortOrder: 3 });
      const widened = await send(m, 'patch', `resources/${id}`, { cohortId: null, description: null }).expect(200);
      expect(widened.body.data).toMatchObject({ cohortId: null, description: null });

      const bad = await send(m, 'patch', `resources/${id}`, { cohortId: ids.b1 }); // cohort of another programme
      expect(bad.status).toBe(422);
      expect((await send(m, 'patch', `resources/${docx.body.data.id}`, { linkUrl: 'https://example.com' })).status).toBe(422);
    });

    it('rejects invalid uploads', async () => {
      const m = await getManager();
      expect((await upload(m, base())).status).toBe(422); // FILE without a file
      expect((await upload(m, { ...base(), linkUrl: 'https://example.com' }, { data: PDF, name: 'a.pdf' })).status).toBe(422); // FILE with a link
      expect((await upload(m, { programmeId: ids.progA, title: T('L'), kind: 'LINK' })).status).toBe(422); // LINK without a url
      expect((await upload(m, { programmeId: ids.progA, title: T('L'), kind: 'LINK', linkUrl: 'https://x.com/a' }, { data: PDF, name: 'a.pdf' })).status).toBe(422);
      expect((await upload(m, { programmeId: ids.progA, title: T('L'), kind: 'LINK', linkUrl: 'http://insecure.example.com' })).status).toBe(422);
      expect((await upload(m, base(), { data: Buffer.from('MZ\x90\x00 program'), name: 'a.pdf' })).status).toBe(422); // wrong content
      expect((await upload(m, base(), { data: ZIP, name: 'a.exe' })).status).toBe(422); // zip bytes, wrong extension
      expect((await upload(m, { ...base(), cohortId: ids.b1 }, { data: PDF, name: 'a.pdf' })).status).toBe(422); // cohort of another programme
      expect((await upload(m, { ...base(), programmeId: randomUUID() }, { data: PDF, name: 'a.pdf' })).status).toBe(404);
      const big = await upload(m, base(), { data: Buffer.concat([PDF, Buffer.alloc(25 * 1024 * 1024 + 10)]), name: 'big.pdf' });
      expect(big.status).toBe(413);
    });

    it('lists with filters, drafts included', async () => {
      const m = await getManager();
      await upload(m, { programmeId: ids.progB, title: T('B-only'), kind: 'LINK', linkUrl: 'https://example.com/b' }).expect(201);
      const res = await m.agent.get(`/api/v1/resources?programmeId=${ids.progB}&q=B-only`).expect(200);
      expect(mineTitles(res.body.data)).toEqual(['B-only']);
      expect(res.body.data[0].status).toBe('DRAFT');
      expect(res.body.meta.pagination.total).toBeGreaterThanOrEqual(1);
    });

    it('needs the resources permission, authentication and a CSRF token', async () => {
      expect((await request(server()).get('/api/v1/resources')).status).toBe(401);
      expect((await (await staff(ROLE_KEYS.FINANCE_OFFICER)).agent.get('/api/v1/resources')).status).toBe(403);
      expect((await (await staff(ROLE_KEYS.ADMISSIONS_OFFICER)).agent.get('/api/v1/resources')).status).toBe(403);
      const m = await getManager();
      expect((await m.agent.post('/api/v1/resources').field('programmeId', ids.progA).field('title', 'x').field('kind', 'LINK').field('linkUrl', 'https://x.com/a')).status).toBe(403);
    });
  });

  describe('announcements', () => {
    it('drafts, publishes to the right audience, and hides it again when unpublished', async () => {
      const m = await getManager();
      const student = await enrolled(ids.a1);
      const draft = await send(m, 'post', 'announcements', { title: T('Welcome'), body: 'Classes start soon', cohortId: ids.a1 }).expect(201);
      expect(draft.body.data).toMatchObject({ status: 'DRAFT', programmeId: ids.progA, cohortId: ids.a1, isLive: false, publishedAt: null });
      const id = draft.body.data.id as string;
      expect(mineTitles((await student.get('/api/v1/me/announcements').expect(200)).body.data)).toEqual([]);

      const live = await send(m, 'patch', `announcements/${id}`, { status: 'PUBLISHED' }).expect(200);
      expect(live.body.data).toMatchObject({ status: 'PUBLISHED', isLive: true });
      expect(mineTitles((await student.get('/api/v1/me/announcements').expect(200)).body.data)).toEqual(['Welcome']);

      // aimed at another cohort, the student no longer sees it
      await send(m, 'patch', `announcements/${id}`, { cohortId: ids.a2 }).expect(200);
      expect(mineTitles((await student.get('/api/v1/me/announcements').expect(200)).body.data)).toEqual([]);
      // widened to everyone enrolled
      const everyone = await send(m, 'patch', `announcements/${id}`, { cohortId: null, programmeId: null }).expect(200);
      expect(everyone.body.data).toMatchObject({ cohortId: null, programmeId: null });
      expect(mineTitles((await student.get('/api/v1/me/announcements').expect(200)).body.data)).toEqual(['Welcome']);

      await send(m, 'patch', `announcements/${id}`, { status: 'DRAFT' }).expect(200);
      expect(mineTitles((await student.get('/api/v1/me/announcements').expect(200)).body.data)).toEqual([]);
      await send(m, 'delete', `announcements/${id}`).expect(204);
      expect((await send(m, 'delete', `announcements/${id}`)).status).toBe(404);
      expect(await prisma.auditLog.count({ where: { action: 'announcement.deleted', entityId: id } })).toBe(1);
    });

    it('schedules for later and expires', async () => {
      const m = await getManager();
      const student = await enrolled(ids.a1);
      const later = await send(m, 'post', 'announcements', { title: T('Later'), body: 'b', status: 'PUBLISHED', publishAt: at(5 * hour) }).expect(201);
      expect(later.body.data).toMatchObject({ status: 'PUBLISHED', isLive: false });
      const soon = await send(m, 'post', 'announcements', { title: T('Now'), body: 'b', status: 'PUBLISHED', expiresAt: at(hour) }).expect(201);
      expect(soon.body.data.isLive).toBe(true);
      expect(mineTitles((await student.get('/api/v1/me/announcements').expect(200)).body.data)).toEqual(['Now']);
      await prisma.announcement.update({ where: { id: soon.body.data.id }, data: { expiresAt: new Date(Date.now() - 1000) } });
      expect(mineTitles((await student.get('/api/v1/me/announcements').expect(200)).body.data)).toEqual([]);
    });

    it('validates audience, dates and permissions', async () => {
      const m = await getManager();
      const mismatch = await send(m, 'post', 'announcements', { title: T('x'), body: 'b', programmeId: ids.progB, cohortId: ids.a1 });
      expect(mismatch.status).toBe(422);
      expect((await send(m, 'post', 'announcements', { title: T('x'), body: 'b', cohortId: randomUUID() })).status).toBe(404);
      expect((await send(m, 'post', 'announcements', { title: T('x'), body: 'b', programmeId: randomUUID() })).status).toBe(404);
      const early = await send(m, 'post', 'announcements', { title: T('x'), body: 'b', status: 'PUBLISHED', expiresAt: at(-hour) });
      expect(early.status).toBe(422);
      expect(early.body.error.details[0].field).toBe('expiresAt');
      expect((await send(m, 'post', 'announcements', { title: '', body: 'b' })).status).toBe(422);
      expect((await send(m, 'post', 'announcements', { title: T('x'), body: 'b', status: 'ARCHIVED' })).status).toBe(422);

      expect((await request(server()).get('/api/v1/announcements')).status).toBe(401);
      expect((await (await staff(ROLE_KEYS.FINANCE_OFFICER)).agent.get('/api/v1/announcements')).status).toBe(403);
      expect((await m.agent.post('/api/v1/announcements').send({ title: 'x', body: 'y' })).status).toBe(403); // no CSRF
      const list = await m.agent.get(`/api/v1/announcements?status=DRAFT`).expect(200);
      expect(list.body.meta.pagination).toBeDefined();
    });
  });

  describe('student schedule', () => {
    it('shows my cohort sessions with join links, marks past ones, and the next session on the dashboard', async () => {
      const m = await getManager();
      const cohort = (await prisma.cohort.create({
        data: { programmeId: ids.progA, code: `S${run}`, name: 'LSchedule cohort', startDate: new Date('2027-01-18'), capacity: 50, status: CohortStatus.OPEN },
      })).id;
      const link = 'https://meet.google.com/abc-defg-hij';
      await send(m, 'post', `cohorts/${cohort}/sessions`, { title: T('Past'), startsAt: at(-5 * hour), endsAt: at(-4 * hour) }).expect(201);
      await send(m, 'post', `cohorts/${cohort}/sessions`, { title: T('Later'), startsAt: at(72 * hour), endsAt: at(73 * hour), joinUrl: link }).expect(201);
      await send(m, 'post', `cohorts/${cohort}/sessions`, { title: T('Next'), startsAt: at(24 * hour), endsAt: at(25 * hour), location: 'Online', joinUrl: link }).expect(201);
      await send(m, 'post', `cohorts/${ids.a2}/sessions`, { title: T('Other cohort'), startsAt: at(24 * hour), endsAt: at(25 * hour) }).expect(201);

      const student = await enrolled(cohort);
      const res = await student.get('/api/v1/me/schedule').expect(200);
      expect(mineTitles(res.body.data)).toEqual(['Past', 'Next', 'Later']);
      expect(res.body.data.map((s: { isPast: boolean }) => s.isPast)).toEqual([true, false, false]);
      expect(res.body.data[1]).toMatchObject({ cohort: 'LSchedule cohort', joinUrl: link, location: 'Online' });

      const dash = await student.get('/api/v1/me/dashboard').expect(200);
      expect(dash.body.data.enrollments[0].schedule.nextSession).toMatchObject({ title: T('Next'), joinUrl: link });
    });

    it('is empty for a student who is not enrolled yet, and closed to staff and visitors', async () => {
      const address = email('pending');
      const applied = await request(server()).post('/api/v1/training/applications').send({
        cohortId: ids.a1, firstName: 'Ada', lastName: 'Obi', email: address, phone: '+234 802 111 2222', answers: {},
      }).expect(201);
      const application = await prisma.application.findUniqueOrThrow({ where: { reference: applied.body.data.reference } });
      await send(await staff(ROLE_KEYS.ADMISSIONS_OFFICER), 'post', `applications/${application.id}/decision`, { decision: 'ADMIT' }).expect(200);
      await prisma.user.update({ where: { email: address }, data: { status: UserStatus.ACTIVE, passwordHash: await passwords.hash(PASSWORD) } });
      const agent = request.agent(server());
      await agent.post('/api/v1/auth/login').send({ email: address, password: PASSWORD }).expect(200);
      expect((await agent.get('/api/v1/me/schedule').expect(200)).body.data).toEqual([]);

      expect((await request(server()).get('/api/v1/me/schedule')).status).toBe(401);
      expect((await (await getManager()).agent.get('/api/v1/me/schedule')).status).toBe(403);
    });
  });
});
