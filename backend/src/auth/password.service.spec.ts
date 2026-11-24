import { describe, expect, it } from 'vitest';
import { PasswordService } from './password.service.js';

describe('PasswordService', () => {
  const service = new PasswordService();

  it('hashes with Argon2id and verifies', async () => {
    const hash = await service.hash('correct horse battery staple');
    expect(hash.startsWith('$argon2id$')).toBe(true);
    await expect(service.verify(hash, 'correct horse battery staple')).resolves.toBe(true);
    await expect(service.verify(hash, 'wrong')).resolves.toBe(false);
  });

  it('uses a different salt each time', async () => {
    expect(await service.hash('same-password-123')).not.toBe(await service.hash('same-password-123'));
  });

  it('never matches when the account has no password hash', async () => {
    await expect(service.verify(null, 'not-a-real-password')).resolves.toBe(false);
  });

  it('returns false for a corrupt hash instead of throwing', async () => {
    await expect(service.verify('garbage', 'x')).resolves.toBe(false);
  });
});
