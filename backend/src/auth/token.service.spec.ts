import type { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { describe, expect, it } from 'vitest';
import type { EnvironmentVariables } from '../config/env.validation.js';
import { TokenService } from './token.service.js';

const SECRET = 'unit-test-secret-unit-test-secret-1234';
const config = {
  get: (key: string) => ({ JWT_ACCESS_SECRET: SECRET, ACCESS_TOKEN_TTL_MINUTES: 15 })[key],
} as unknown as ConfigService<EnvironmentVariables, true>;

describe('TokenService', () => {
  const service = new TokenService(config, new JwtService());

  it('round-trips access token claims', async () => {
    const token = await service.signAccessToken({ userId: 'u1', sessionId: 's1' });
    await expect(service.verifyAccessToken(token)).resolves.toEqual({ userId: 'u1', sessionId: 's1' });
  });

  it('rejects tampered tokens', async () => {
    const token = await service.signAccessToken({ userId: 'u1', sessionId: 's1' });
    const [h, p, s] = token.split('.');
    const forged = `${h}.${Buffer.from(JSON.stringify({ sub: 'admin', sid: 's1' })).toString('base64url')}.${s}`;
    await expect(service.verifyAccessToken(forged)).resolves.toBeNull();
    expect(p).toBeTruthy();
  });

  const jwt = new JwtService();
  const base = { sub: 'u1', sid: 's1' };
  const opts = { algorithm: 'HS256', issuer: 'skilconomy-api', audience: 'skilconomy-web' } as const;

  it('rejects tokens signed with another secret', async () => {
    const other = jwt.sign(base, { ...opts, secret: 'a-completely-different-secret-value-xyz', expiresIn: 300 });
    await expect(service.verifyAccessToken(other)).resolves.toBeNull();
  });

  it('rejects expired tokens, wrong audience and wrong issuer', async () => {
    const expired = jwt.sign({ ...base, exp: Math.floor(Date.now() / 1000) - 60 }, { ...opts, secret: SECRET });
    const wrongAudience = jwt.sign(base, { ...opts, audience: 'someone-else', secret: SECRET, expiresIn: 300 });
    const wrongIssuer = jwt.sign(base, { ...opts, issuer: 'someone-else', secret: SECRET, expiresIn: 300 });
    await expect(service.verifyAccessToken(expired)).resolves.toBeNull();
    await expect(service.verifyAccessToken(wrongAudience)).resolves.toBeNull();
    await expect(service.verifyAccessToken(wrongIssuer)).resolves.toBeNull();
  });

  it('rejects unsigned "alg: none" tokens', async () => {
    const enc = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url');
    const none = `${enc({ alg: 'none', typ: 'JWT' })}.${enc({ ...base, iss: 'skilconomy-api', aud: 'skilconomy-web', exp: 9999999999 })}.`;
    await expect(service.verifyAccessToken(none)).resolves.toBeNull();
  });

  it('rejects garbage', async () => {
    await expect(service.verifyAccessToken('not-a-jwt')).resolves.toBeNull();
  });

  it('generates unique 256-bit tokens and stable hashes', () => {
    const a = service.randomToken();
    expect(a).not.toBe(service.randomToken());
    expect(Buffer.from(a, 'base64url')).toHaveLength(32);
    expect(service.hash('x')).toBe(service.hash('x'));
    expect(service.hash('x')).not.toBe(service.hash('y'));
  });

  it('compares secrets safely', () => {
    expect(service.safeEqual('abc', 'abc')).toBe(true);
    expect(service.safeEqual('abc', 'abd')).toBe(false);
    expect(service.safeEqual('abc', 'abcd')).toBe(false);
  });
});
