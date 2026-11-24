import { Injectable } from '@nestjs/common';
import argon2 from 'argon2';

// OWASP-recommended Argon2id baseline: 19 MiB memory, 2 iterations, 1 lane.
const OPTIONS = { type: argon2.argon2id, memoryCost: 19_456, timeCost: 2, parallelism: 1 } as const;

@Injectable()
export class PasswordService {
  /** Hash used to burn the same CPU time when the account does not exist (stops timing probes). */
  private readonly dummyHash = argon2.hash('not-a-real-password', OPTIONS);

  hash(password: string): Promise<string> {
    return argon2.hash(password, OPTIONS);
  }

  async verify(hash: string | null, password: string): Promise<boolean> {
    const target = hash ?? (await this.dummyHash);
    try {
      const matches = await argon2.verify(target, password);
      return hash !== null && matches;
    } catch {
      return false;
    }
  }
}
