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
describe('Labs, content and media (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;
  const PASSWORD = 'a-long-test-password-1';
  const run = randomUUID().slice(0, 8);
  const T = (name: string) => `Lab${run} ${name}`;
  const slug = (name: string) => `lab${run}-${name}`;
  const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(64, 7)]);
  const WEBP = Buffer.concat([Buffer.from('RIFF'), Buffer.from([1, 2, 3, 4]), Buffer.from('WEBPVP8 '), Buffer.alloc(32, 1)]);
  const PDF = Buffer.concat([Buffer.from('%PDF-1.7\n'), Buffer.alloc(64, 4)]);

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
    await syncRolesAndPermissions(prisma);
  });
  afterAll(async () => { await app.close(); });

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
  const upload = (s: Staff, data: Buffer, name: string, alt?: string) => {
    const req = s.agent.post('/api/v1/staff/media').set('X-CSRF-Token', s.csrf);
    if (alt) req.field('altText', alt);
    return req.attach('file', data, name);
  };

  let manager: Staff;
  const getManager = async () => (manager ??= await staff(ROLE_KEYS.CONTENT_MANAGER));

  describe('media', () => {
    it('uploads an image by signature, serves it publicly with the right headers, and lists it', async () => {
      const m = await getManager();
      const res = await upload(m, WEBP, 'photo.png', 'A team photo').expect(201); // the name lies, the bytes decide
      expect(res.body.data).toMatchObject({ mimeType: 'image/webp', altText: 'A team photo', sizeBytes: WEBP.length });
      expect(res.body.data.url).toBe(`/api/v1/media/${res.body.data.id}`);

      const pub = await request(server()).get(res.body.data.url).expect(200);
      expect(pub.headers['content-type']).toBe('image/webp');
      expect(pub.headers['cache-control']).toContain('public');
      expect(pub.headers['x-content-type-options']).toBe('nosniff');
      expect(pub.headers['cross-origin-resource-policy']).toBe('cross-site');
      expect(Buffer.from(pub.body).length).toBe(WEBP.length);

      const list = await m.agent.get('/api/v1/staff/media').expect(200);
      expect(list.body.data.some((i: { id: string }) => i.id === res.body.data.id)).toBe(true);
      expect(await prisma.auditLog.count({ where: { action: 'media.uploaded', entityId: res.body.data.id } })).toBe(1);
    });

    it('refuses PDFs, junk, missing files and big files; only staff with the files permission may upload', async () => {
      const m = await getManager();
      expect((await upload(m, PDF, 'doc.pdf')).status).toBe(422);
      expect((await upload(m, Buffer.from('not an image at all'), 'x.png')).status).toBe(422);
      expect((await send(m, 'post', 'staff/media')).status).toBe(422);
      const big = Buffer.concat([PNG, Buffer.alloc(5 * 1024 * 1024 + 1)]);
      expect((await upload(m, big, 'big.png')).status).toBe(413);

      expect((await request(server()).get('/api/v1/staff/media')).status).toBe(401);
      const finance = await staff(ROLE_KEYS.FINANCE_OFFICER);
      expect((await upload(finance, PNG, 'a.png')).status).toBe(403);
      const noCsrf = await m.agent.post('/api/v1/staff/media').attach('file', PNG, 'a.png');
      expect(noCsrf.status).toBe(403);
    });

    it('never serves private files or unknown ids through the public endpoint', async () => {
      expect((await request(server()).get(`/api/v1/media/${randomUUID()}`)).status).toBe(404);
      const privateFile = await prisma.fileObject.create({
        data: { storageKey: `proofs/${randomUUID()}.png`, originalName: 'p.png', mimeType: 'image/png', sizeBytes: 3, purpose: 'PAYMENT_PROOF', visibility: 'PRIVATE', status: 'READY' },
      });
      expect((await request(server()).get(`/api/v1/media/${privateFile.id}`)).status).toBe(404);
      expect((await request(server()).get('/api/v1/media/not-a-uuid')).status).toBe(400);
    });
  });

  describe('projects, insights and the public Labs API', () => {
    let coverId: string;
    let projectId: string;

    it('creates a draft project that the public cannot see, then publishes it with a cover image', async () => {
      const m = await getManager();
      coverId = (await upload(m, PNG, 'cover.png', 'Cover').expect(201)).body.data.id;
      const created = await send(m, 'post', 'staff/content', {
        type: 'PROJECT', title: T('Invoice AI'), slug: slug('invoice-ai'), summary: 'Reads invoices', body: '# Hello\n<script>alert(1)</script>[x](javascript:alert(1))',
        fields: { stage: 'IN_RESEARCH', tags: ['AI Tools', 'fintech'], links: [{ label: 'Paper', url: 'https://example.com/paper' }], highlights: ['Fast'] },
        coverImageId: coverId,
      }).expect(201);
      projectId = created.body.data.id;
      expect(created.body.data).toMatchObject({
        status: 'DRAFT', publishedAt: null, fields: { stage: 'IN_RESEARCH', tags: ['ai-tools', 'fintech'] },
      });
      expect(created.body.data.body).toBe('# Hello\nalert(1)[x](#)'); // tags and bad links removed
      expect(created.body.data.coverImage.url).toBe(`/api/v1/media/${coverId}`);
      expect((await request(server()).get(`/api/v1/labs/projects/${slug('invoice-ai')}`)).status).toBe(404);

      const pub = await send(m, 'patch', `staff/content/${projectId}`, { status: 'PUBLISHED' }).expect(200);
      expect(pub.body.data.publishedAt).not.toBeNull();
      const detail = await request(server()).get(`/api/v1/labs/projects/${slug('invoice-ai')}`).expect(200);
      expect(detail.body.data).toMatchObject({
        title: T('Invoice AI'), stage: 'IN_RESEARCH', tags: ['ai-tools', 'fintech'], highlights: ['Fast'], insights: [],
        links: [{ label: 'Paper', url: 'https://example.com/paper' }], coverImage: { id: coverId, altText: 'Cover' },
      });
      expect(detail.body.data.seo.title).toBe(T('Invoice AI'));
    });

    it('lists projects with stage and tag filters, and hides drafts and archived items', async () => {
      const m = await getManager();
      await send(m, 'post', 'staff/content', {
        type: 'PROJECT', title: T('Live Thing'), slug: slug('live-thing'), fields: { stage: 'LIVE', tags: ['fintech'] }, status: 'PUBLISHED',
      }).expect(201);
      const archived = await send(m, 'post', 'staff/content', {
        type: 'PROJECT', title: T('Old Thing'), slug: slug('old-thing'), fields: { stage: 'COMPLETED' }, status: 'PUBLISHED',
      }).expect(201);
      await send(m, 'patch', `staff/content/${archived.body.data.id}`, { status: 'ARCHIVED' }).expect(200);

      const mine = (rows: { slug: string }[]) => rows.filter((r) => r.slug.startsWith(`lab${run}-`)).map((r) => r.slug.slice(`lab${run}-`.length)).sort();
      const all = await request(server()).get('/api/v1/labs/projects').query({ limit: 100 }).expect(200);
      expect(mine(all.body.data)).toEqual(['invoice-ai', 'live-thing']);
      const live = await request(server()).get('/api/v1/labs/projects').query({ stage: 'LIVE', limit: 100 }).expect(200);
      expect(mine(live.body.data)).toEqual(['live-thing']);
      const tagged = await request(server()).get('/api/v1/labs/projects').query({ tag: 'fintech', limit: 100 }).expect(200);
      expect(mine(tagged.body.data)).toEqual(['invoice-ai', 'live-thing']);
      const research = await request(server()).get('/api/v1/labs/projects').query({ tag: 'ai-tools', stage: 'IN_RESEARCH', limit: 100 }).expect(200);
      expect(mine(research.body.data)).toEqual(['invoice-ai']);
      expect((await request(server()).get(`/api/v1/labs/projects/${slug('old-thing')}`)).status).toBe(404);
      expect((await request(server()).get('/api/v1/labs/projects').query({ stage: 'NOPE' })).status).toBe(422);
    });

    it('links insights and media coverage to a project', async () => {
      const m = await getManager();
      const article = await send(m, 'post', 'staff/content', {
        type: 'INSIGHT', title: T('What we learned'), slug: slug('learned'), summary: 'Lessons', body: 'Text',
        fields: { kind: 'ARTICLE', projectSlug: slug('invoice-ai'), readingMinutes: 6, tags: ['lessons'] }, status: 'PUBLISHED',
      }).expect(201);
      expect(article.body.data.id).toBeTruthy();
      await send(m, 'post', 'staff/content', {
        type: 'INSIGHT', title: T('In the news'), slug: slug('news'),
        fields: { kind: 'MEDIA_COVERAGE', projectSlug: slug('invoice-ai'), source: { name: 'TechCabal', url: 'https://techcabal.com/a' } }, status: 'PUBLISHED',
      }).expect(201);
      await send(m, 'post', 'staff/content', {
        type: 'INSIGHT', title: T('Unfinished'), slug: slug('unfinished'), fields: { kind: 'ARTICLE', projectSlug: slug('invoice-ai') },
      }).expect(201); // a draft: never public

      const project = await request(server()).get(`/api/v1/labs/projects/${slug('invoice-ai')}`).expect(200);
      expect(project.body.data.insights.map((i: { slug: string }) => i.slug).sort()).toEqual([slug('learned'), slug('news')].sort());
      const news = project.body.data.insights.find((i: { slug: string }) => i.slug === slug('news'));
      expect(news).toMatchObject({ kind: 'MEDIA_COVERAGE', source: { name: 'TechCabal', url: 'https://techcabal.com/a' } });

      const byKind = await request(server()).get('/api/v1/labs/insights').query({ kind: 'MEDIA_COVERAGE', project: slug('invoice-ai') }).expect(200);
      expect(byKind.body.data.map((i: { slug: string }) => i.slug)).toEqual([slug('news')]);
      const detail = await request(server()).get(`/api/v1/labs/insights/${slug('learned')}`).expect(200);
      expect(detail.body.data).toMatchObject({ kind: 'ARTICLE', readingMinutes: 6, body: 'Text', project: { slug: slug('invoice-ai'), title: T('Invoice AI') } });
      expect((await request(server()).get(`/api/v1/labs/insights/${slug('unfinished')}`)).status).toBe(404);
    });

    it('serves published pages only', async () => {
      const m = await getManager();
      const page = await send(m, 'post', 'staff/content', { type: 'PAGE', title: T('About Labs'), slug: slug('about'), body: 'Welcome', fields: { ignored: true } }).expect(201);
      expect(page.body.data.fields).toBeNull();
      expect((await request(server()).get(`/api/v1/content/pages/${slug('about')}`)).status).toBe(404);
      await send(m, 'patch', `staff/content/${page.body.data.id}`, { status: 'PUBLISHED' }).expect(200);
      const pub = await request(server()).get(`/api/v1/content/pages/${slug('about')}`).expect(200);
      expect(pub.body.data).toMatchObject({ title: T('About Labs'), body: 'Welcome' });
      // a project is not a page
      expect((await request(server()).get(`/api/v1/content/pages/${slug('invoice-ai')}`)).status).toBe(404);
    });

    it('validates fields, covers, projects and slugs', async () => {
      const m = await getManager();
      const bad = (body: Record<string, unknown>) => send(m, 'post', 'staff/content', { title: T('Bad'), ...body });
      expect((await bad({ type: 'PROJECT' })).status).toBe(422); // no stage
      expect((await bad({ type: 'PROJECT', fields: { stage: 'LIVE', links: [{ label: 'x', url: 'http://insecure.test' }] } })).status).toBe(422);
      expect((await bad({ type: 'INSIGHT', fields: { kind: 'MEDIA_COVERAGE' } })).status).toBe(422); // no source
      const missingProject = await bad({ type: 'INSIGHT', fields: { kind: 'ARTICLE', projectSlug: slug('does-not-exist') } });
      expect(missingProject.status).toBe(422);
      expect(missingProject.body.error.details[0].messages[0]).toMatch(/does not match any project/);
      expect((await bad({ type: 'PAGE', coverImageId: randomUUID() })).status).toBe(422);
      expect((await bad({ type: 'LABS_ENTRY' })).status).toBe(422);
      expect((await bad({ type: 'PAGE', slug: 'Not A Slug' })).status).toBe(422);

      const dup = await bad({ type: 'PROJECT', slug: slug('invoice-ai'), fields: { stage: 'LIVE' } });
      expect(dup.status).toBe(409);
      expect(dup.body.error.code).toBe('CONTENT_SLUG_TAKEN');
      // the same slug is fine for a different type
      await bad({ type: 'PAGE', slug: slug('invoice-ai') }).then((r) => expect(r.status).toBe(201));
    });

    it('updates content, clears optional parts, and protects a project slug that insights use', async () => {
      const m = await getManager();
      const edited = await send(m, 'patch', `staff/content/${projectId}`, {
        title: T('Invoice AI 2'), summary: null, coverImageId: null, fields: { stage: 'LIVE', tags: ['fintech'] }, seoTitle: 'Invoice AI | Skilconomy Labs',
      }).expect(200);
      expect(edited.body.data).toMatchObject({ title: T('Invoice AI 2'), summary: null, coverImage: null, fields: { stage: 'LIVE', tags: ['fintech'] } });
      expect((await request(server()).get(`/api/v1/labs/projects/${slug('invoice-ai')}`)).body.data.seo.title).toBe('Invoice AI | Skilconomy Labs');

      const blocked = await send(m, 'patch', `staff/content/${projectId}`, { slug: slug('renamed') });
      expect(blocked.status).toBe(409);
      expect(blocked.body.error.code).toBe('PROJECT_REFERENCED');

      expect((await send(m, 'patch', `staff/content/${projectId}`, { fields: { stage: 'WRONG' } })).status).toBe(422);
      expect((await send(m, 'patch', `staff/content/${randomUUID()}`, { title: 'x' })).status).toBe(404);
      expect(await prisma.auditLog.count({ where: { action: 'content.updated', entityId: projectId } })).toBeGreaterThanOrEqual(2);
    });

    it('lists content for staff with filters, and is for content managers only', async () => {
      const m = await getManager();
      const drafts = await m.agent.get('/api/v1/staff/content').query({ type: 'INSIGHT', status: 'DRAFT', q: T('Unfinished') }).expect(200);
      expect(drafts.body.data).toHaveLength(1);
      const one = await m.agent.get(`/api/v1/staff/content/${drafts.body.data[0].id}`).expect(200);
      expect(one.body.data.title).toBe(T('Unfinished'));

      expect((await request(server()).get('/api/v1/staff/content')).status).toBe(401);
      expect((await (await staff(ROLE_KEYS.FINANCE_OFFICER)).agent.get('/api/v1/staff/content')).status).toBe(403);
      expect((await send(await staff(ROLE_KEYS.ADMISSIONS_OFFICER), 'post', 'staff/content', { type: 'PAGE', title: 'x' })).status).toBe(403);
      expect((await m.agent.post('/api/v1/staff/content').send({ type: 'PAGE', title: 'x' })).status).toBe(403); // no CSRF token
    });
  });
});
