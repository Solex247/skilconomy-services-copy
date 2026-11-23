import { CallHandler, ExecutionContext, StreamableFile } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { lastValueFrom, of } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { SkipEnvelope } from '../decorators/skip-envelope.decorator.js';
import { Paginated } from '../dto/paginated.js';
import { ResponseInterceptor } from './response.interceptor.js';

class SampleController {
  plain(): void {}

  @SkipEnvelope()
  skipped(): void {}
}

function makeContext(handler: () => void, statusCode = 200): ExecutionContext {
  const req = { headers: { 'x-request-id': 'req-12345678' } };
  const res = { statusCode };
  return {
    getType: () => 'http',
    getHandler: () => handler,
    getClass: () => SampleController,
    switchToHttp: () => ({ getRequest: () => req, getResponse: () => res }),
  } as unknown as ExecutionContext;
}

const run = (payload: unknown, handler = SampleController.prototype.plain, status = 200) =>
  lastValueFrom(
    new ResponseInterceptor(new Reflector()).intercept(makeContext(handler, status), {
      handle: () => of(payload),
    } as CallHandler),
  );

describe('ResponseInterceptor', () => {
  it('wraps a payload in { success, data, meta }', async () => {
    const body = (await run({ id: 1 })) as Record<string, any>;
    expect(body.success).toBe(true);
    expect(body.data).toEqual({ id: 1 });
    expect(body.meta.requestId).toBe('req-12345678');
    expect(new Date(body.meta.timestamp).toString()).not.toBe('Invalid Date');
    expect(body.meta.pagination).toBeUndefined();
  });

  it('returns data: null when the handler returns nothing', async () => {
    const body = (await run(undefined)) as Record<string, any>;
    expect(body.data).toBeNull();
  });

  it('moves Paginated results into data + meta.pagination', async () => {
    const body = (await run(Paginated.of([{ id: 1 }], 1, 1, 20))) as Record<string, any>;
    expect(body.data).toEqual([{ id: 1 }]);
    expect(body.meta.pagination).toMatchObject({ page: 1, total: 1, totalPages: 1 });
  });

  it('leaves 204 responses and streamed files untouched', async () => {
    expect(await run(undefined, SampleController.prototype.plain, 204)).toBeUndefined();
    const file = new StreamableFile(Buffer.from('x'));
    expect(await run(file)).toBe(file);
  });

  it('honours @SkipEnvelope()', async () => {
    const raw = { hello: 'world' };
    expect(await run(raw, SampleController.prototype.skipped)).toBe(raw);
  });
});
