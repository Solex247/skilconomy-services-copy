import type { ErrorEvent } from '@sentry/node';
import { describe, expect, it } from 'vitest';
import { initSentry, scrubEvent } from './sentry.js';

describe('Sentry setup', () => {
  it('stays off without a DSN', () => {
    expect(initSentry({} as NodeJS.ProcessEnv)).toBe(false);
    expect(initSentry({ SENTRY_DSN: '  ' } as NodeJS.ProcessEnv)).toBe(false);
  });

  it('scrubs cookies, tokens, bodies, query strings and user data', () => {
    const event = {
      type: undefined,
      request: {
        url: 'https://api.test/api/v1/auth/login',
        cookies: { sk_access: 'secret' },
        data: { password: 'hunter2' },
        query_string: 'token=abc',
        headers: { Authorization: 'Bearer x', Cookie: 'sk_access=y', 'X-CSRF-Token': 'z', 'User-Agent': 'curl', 'X-Forwarded-For': '1.2.3.4' },
      },
      user: { email: 'a@b.test', ip_address: '1.2.3.4' },
    } as unknown as ErrorEvent;
    const clean = scrubEvent(event);
    expect(clean.request?.cookies).toBeUndefined();
    expect(clean.request?.data).toBeUndefined();
    expect(clean.request?.query_string).toBeUndefined();
    expect(clean.request?.headers).toEqual({ 'User-Agent': 'curl' });
    expect(clean.user).toBeUndefined();
    expect(clean.request?.url).toBe('https://api.test/api/v1/auth/login');
  });

  it('copes with events that have no request', () => {
    expect(() => scrubEvent({ type: undefined } as unknown as ErrorEvent)).not.toThrow();
  });
});
