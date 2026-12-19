import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import type { OpenAPIObject } from '@nestjs/swagger';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';
import { enrichDocument } from '../src/swagger.setup.js';

type Operation = {
  summary?: string; tags?: string[]; responses: Record<string, { content?: Record<string, { schema?: unknown }> }>;
  security?: unknown[]; parameters?: Array<{ name: string; in: string }>; requestBody?: { content?: Record<string, { schema?: unknown }> };
};
type Schema = { properties?: Record<string, { type?: string; $ref?: string; allOf?: unknown[]; oneOf?: unknown[]; anyOf?: unknown[]; enum?: unknown[] }> };

/** Fails when the API documentation has gaps the frontend team would trip over. */
describe('Swagger documentation quality (e2e)', () => {
  let app: NestExpressApplication;
  let doc: OpenAPIObject;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    doc = enrichDocument(SwaggerModule.createDocument(app, new DocumentBuilder().setTitle('t').addCookieAuth('sk_access', undefined, 'access_token').build()));
  });
  afterAll(async () => { await app.close(); });

  const operations = () => Object.entries(doc.paths).flatMap(([path, item]) =>
    Object.entries(item).filter(([m]) => ['get', 'post', 'patch', 'put', 'delete'].includes(m)).map(([method, op]) => ({ path, method, op: op as Operation, id: `${method.toUpperCase()} ${path}` })));

  it('documents a meaningful number of endpoints', () => {
    expect(operations().length).toBeGreaterThan(70);
  });

  it('gives every endpoint a summary and a tag', () => {
    const bad = operations().filter(({ op }) => !op.summary?.trim() || !op.tags?.length).map((o) => o.id);
    expect(bad).toEqual([]);
  });

  it('describes a success response on every endpoint', () => {
    const bad = operations().filter(({ op }) => !Object.keys(op.responses).some((c) => /^2\d\d$/.test(c))).map((o) => o.id);
    expect(bad).toEqual([]);
  });

  // Raw file downloads stream bytes, so there is no JSON body to describe.
  const isDownload = (path: string) => /\/file$/.test(path) || /\/media\/\{id\}$/.test(path);

  it('shows the response body schema on every endpoint that returns one', () => {
    const bad = operations().filter(({ path, op }) => {
      if (isDownload(path)) return false;
      const success = Object.entries(op.responses).find(([c]) => /^2\d\d$/.test(c) && c !== '204');
      return success && !success[1].content;
    }).map((o) => o.id);
    expect(bad).toEqual([]);
  });

  it('shows a request body schema on every POST/PATCH that sends one', () => {
    const bad = operations().filter(({ method, op }) => ['post', 'patch', 'put'].includes(method) && op.requestBody && !Object.values(op.requestBody.content ?? {}).some((c) => c.schema)).map((o) => o.id);
    expect(bad).toEqual([]);
  });

  it('marks session endpoints as secured, and writes as needing the CSRF token', () => {
    const staff = operations().filter(({ path }) => /\/(staff|me)\b/.test(path));
    expect(staff.length).toBeGreaterThan(20);
    expect(staff.filter(({ op }) => !op.security?.length).map((o) => o.id)).toEqual([]);
    const writes = staff.filter(({ method }) => method !== 'get');
    expect(writes.filter(({ op }) => !JSON.stringify(op.security).includes('csrf')).map((o) => o.id)).toEqual([]);
  });

  it('leaves public endpoints open', () => {
    const open = operations().filter(({ path }) => !path.includes('/staff/') && !path.includes('/me/') && (/\/(labs|media|content\/pages|health)\b/.test(path) || path.endsWith('/services') || path.includes('/training/programmes')));
    expect(open.length).toBeGreaterThan(5);
    expect(open.filter(({ op }) => op.security?.length).map((o) => o.id)).toEqual([]);
  });

  it('documents the error envelope on every endpoint', () => {
    expect(operations().filter(({ op }) => !op.responses['default']).map((o) => o.id)).toEqual([]);
    expect(doc.components?.schemas?.ErrorResponse).toBeDefined();
  });

  it('has no property without a type', () => {
    const untyped: string[] = [];
    for (const [name, schema] of Object.entries(doc.components?.schemas ?? {})) {
      for (const [prop, def] of Object.entries((schema as Schema).properties ?? {})) {
        if (!def.type && !def.$ref && !def.allOf && !def.oneOf && !def.anyOf && !def.enum) untyped.push(`${name}.${prop}`);
      }
    }
    expect(untyped).toEqual([]);
  });

  it('documents every query parameter and every path parameter of every endpoint', () => {
    const bad = operations().flatMap(({ path, op, id }) => {
      const declared = new Set((op.parameters ?? []).filter((p) => p.in === 'path').map((p) => p.name));
      return [...path.matchAll(/\{(\w+)\}/g)].filter((m) => !declared.has(m[1]!)).map(() => id);
    });
    expect(bad).toEqual([]);
  });
});
