import type { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { describe, expect, it } from 'vitest';
import { AppException } from '../../common/exceptions/app.exception.js';
import { ACCESS_COOKIE, CSRF_COOKIE, CSRF_HEADER, REFRESH_COOKIE } from '../auth.constants.js';
import type { AuthenticatedUser } from '../auth.types.js';
import { PERMISSIONS_KEY, SKIP_CSRF_KEY, USER_TYPES_KEY } from '../decorators/auth.decorators.js';
import type { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { TokenService } from '../token.service.js';
import { CsrfGuard } from './csrf.guard.js';
import { PermissionsGuard } from './permissions.guard.js';

/** Fake execution context: `meta` plays the role of the @decorators on the handler. */
function ctx(req: Record<string, unknown>, meta: Record<string, unknown> = {}): ExecutionContext {
  const handler = Object.assign(() => undefined, { __meta: meta });
  class Controller {}
  return {
    getType: () => 'http',
    getHandler: () => handler,
    getClass: () => Controller,
    switchToHttp: () => ({ getRequest: () => req }),
  } as unknown as ExecutionContext;
}

/** A Reflector that reads the fake metadata above. */
const reflector = {
  getAllAndOverride: (key: string, targets: Array<{ __meta?: Record<string, unknown> }>) =>
    targets.map((t) => t.__meta?.[key]).find((v) => v !== undefined),
} as unknown as Reflector;

const user = (permissions: string[], type: 'STAFF' | 'STUDENT' = 'STAFF'): AuthenticatedUser => ({
  id: 'u', email: 'a@b.c', firstName: 'A', lastName: 'B', type, sessionId: 's', roles: [], permissions,
});

describe('PermissionsGuard', () => {
  const guard = new PermissionsGuard(reflector);

  it('allows routes with no requirements', () => {
    expect(guard.canActivate(ctx({ user: user([]) }))).toBe(true);
  });
  it('requires ALL listed permissions', () => {
    const meta = { [PERMISSIONS_KEY]: ['a:read', 'a:write'] };
    expect(guard.canActivate(ctx({ user: user(['a:read', 'a:write']) }, meta))).toBe(true);
    expect(() => guard.canActivate(ctx({ user: user(['a:read']) }, meta))).toThrowError(AppException);
  });
  it('enforces user type', () => {
    const meta = { [USER_TYPES_KEY]: ['STUDENT'] };
    expect(guard.canActivate(ctx({ user: user([], 'STUDENT') }, meta))).toBe(true);
    expect(() => guard.canActivate(ctx({ user: user([], 'STAFF') }, meta))).toThrowError(/permission/);
  });
  it('denies when a requirement exists but nobody is authenticated', () => {
    expect(() => guard.canActivate(ctx({}, { [PERMISSIONS_KEY]: ['a:read'] }))).toThrowError(AppException);
  });
});

describe('CsrfGuard', () => {
  const tokens = new TokenService({
    get: (k: string) => ({ JWT_ACCESS_SECRET: 'x'.repeat(40), ACCESS_TOKEN_TTL_MINUTES: 15 })[k],
  } as unknown as ConfigService<never, true>, new JwtService());
  const guard = new CsrfGuard(reflector, tokens);
  const req = (method: string, cookies: Record<string, string>, headers: Record<string, string> = {}) => ({
    method, cookies, headers,
  });

  it('ignores safe methods', () => {
    expect(guard.canActivate(ctx(req('GET', { [ACCESS_COOKIE]: 'jwt' })))).toBe(true);
  });
  it('ignores requests without auth cookies', () => {
    expect(guard.canActivate(ctx(req('POST', {})))).toBe(true);
  });
  it('rejects cookie-authenticated writes without the header', () => {
    expect(() => guard.canActivate(ctx(req('POST', { [ACCESS_COOKIE]: 'jwt', [CSRF_COOKIE]: 'tok' })))).toThrowError(/CSRF/);
  });
  it('rejects a mismatched header', () => {
    const r = req('DELETE', { [REFRESH_COOKIE]: 'r', [CSRF_COOKIE]: 'tok' }, { [CSRF_HEADER]: 'other' });
    expect(() => guard.canActivate(ctx(r))).toThrowError(AppException);
  });
  it('accepts a matching header', () => {
    const r = req('POST', { [ACCESS_COOKIE]: 'jwt', [CSRF_COOKIE]: 'tok' }, { [CSRF_HEADER]: 'tok' });
    expect(guard.canActivate(ctx(r))).toBe(true);
  });
  it('honours @SkipCsrf()', () => {
    const r = req('POST', { [ACCESS_COOKIE]: 'jwt' });
    expect(guard.canActivate(ctx(r, { [SKIP_CSRF_KEY]: true }))).toBe(true);
  });
});
