import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';

// Needs the test database: npm run db:test:up && npm run db:test:migrate
describe('App bootstrap (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  const http = () => request(app.getHttpServer());

  it('GET /api/v1/health/live returns the success envelope', async () => {
    const res = await http().get('/api/v1/health/live').expect(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('ok');
    expect(res.body.meta.requestId).toEqual(expect.any(String));
    expect(res.headers['x-request-id']).toBe(res.body.meta.requestId);
  });

  it('reuses a well-formed inbound X-Request-Id', async () => {
    const res = await http()
      .get('/api/v1/health/live')
      .set('X-Request-Id', 'trace-abcdef123456')
      .expect(200);
    expect(res.body.meta.requestId).toBe('trace-abcdef123456');
  });

  it('GET /api/v1/health/ready confirms the database connection', async () => {
    const res = await http().get('/api/v1/health/ready').expect(200);
    expect(res.body.data).toEqual({ status: 'ok', checks: { database: 'up' } });
  });

  it('returns the error envelope for unknown routes', async () => {
    const res = await http().get('/api/v1/does-not-exist').expect(404);
    expect(res.body).toMatchObject({
      success: false,
      error: { code: 'NOT_FOUND' },
      meta: { path: '/api/v1/does-not-exist' },
    });
  });

  it('returns 400 MALFORMED_JSON for invalid JSON bodies', async () => {
    const res = await http()
      .post('/api/v1/health/live')
      .set('Content-Type', 'application/json')
      .send('{bad json')
      .expect(400);
    expect(res.body.error.code).toBe('MALFORMED_JSON');
  });

  it('sets security headers (helmet)', async () => {
    const res = await http().get('/api/v1/health/live');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

  it('allows credentialed CORS only for configured origins', async () => {
    const allowed = await http()
      .options('/api/v1/health/live')
      .set('Origin', 'http://localhost:3000')
      .set('Access-Control-Request-Method', 'GET');
    expect(allowed.headers['access-control-allow-origin']).toBe('http://localhost:3000');
    expect(allowed.headers['access-control-allow-credentials']).toBe('true');

    const blocked = await http()
      .options('/api/v1/health/live')
      .set('Origin', 'https://evil.example')
      .set('Access-Control-Request-Method', 'GET');
    expect(blocked.headers['access-control-allow-origin']).toBeUndefined();
  });
});
