import type { OpenAPIObject } from '@nestjs/swagger';
import { describe, expect, it } from 'vitest';
import { enrichDocument } from './swagger.setup.js';

const doc = (): OpenAPIObject => ({
  openapi: '3.0.0', info: { title: 't', version: '1' },
  paths: {
    '/public': { get: { responses: { '200': { description: 'ok' } } } },
    '/staff/things': { post: { security: [{ access_token: [] }], requestBody: { content: { 'application/json': { schema: { type: 'object' } } } }, responses: { '201': { description: 'ok' } } } },
    '/staff/things/{id}': { get: { security: [{ access_token: [] }], responses: { '200': { description: 'ok' } } } },
  },
});

describe('enrichDocument', () => {
  it('adds the error envelope and CSRF scheme', () => {
    const d = enrichDocument(doc());
    expect(d.components?.schemas?.ErrorResponse).toBeDefined();
    expect(d.components?.securitySchemes?.csrf).toMatchObject({ type: 'apiKey', in: 'header', name: 'X-CSRF-Token' });
  });

  it('documents errors per endpoint and requires CSRF only for secured writes', () => {
    const d = enrichDocument(doc());
    const pub = d.paths['/public']!.get!;
    expect(Object.keys(pub.responses)).toEqual(['200', 'default']);
    expect(pub.security).toBeUndefined();

    const write = d.paths['/staff/things']!.post!;
    expect(write.security).toEqual([{ access_token: [], csrf: [] }]);
    expect(Object.keys(write.responses)).toEqual(expect.arrayContaining(['401', '403', '422', 'default']));

    const read = d.paths['/staff/things/{id}']!.get!;
    expect(read.security).toEqual([{ access_token: [] }]);
    expect(Object.keys(read.responses)).toEqual(expect.arrayContaining(['401', '403', '404']));
  });

  it('keeps responses the controller already documented', () => {
    const d = doc();
    d.paths['/public']!.get!.responses['default'] = { description: 'custom' };
    expect(enrichDocument(d).paths['/public']!.get!.responses['default']).toEqual({ description: 'custom' });
  });
});
