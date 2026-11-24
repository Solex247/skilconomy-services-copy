import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { EnvironmentVariables } from '../config/env.validation.js';
import { JWT_AUDIENCE, JWT_ISSUER } from './auth.constants.js';

export interface AccessClaims {
  userId: string;
  sessionId: string;
}

@Injectable()
export class TokenService {
  private readonly secret: string;
  private readonly accessTtlSeconds: number;

  constructor(
    config: ConfigService<EnvironmentVariables, true>,
    private readonly jwt: JwtService,
  ) {
    this.secret = config.get('JWT_ACCESS_SECRET', { infer: true });
    this.accessTtlSeconds = config.get('ACCESS_TOKEN_TTL_MINUTES', { infer: true }) * 60;
  }

  get accessTtlMs(): number {
    return this.accessTtlSeconds * 1000;
  }

  signAccessToken(claims: AccessClaims): Promise<string> {
    return this.jwt.signAsync(
      { sid: claims.sessionId },
      {
        secret: this.secret,
        algorithm: 'HS256',
        subject: claims.userId,
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE,
        expiresIn: this.accessTtlSeconds,
      },
    );
  }

  /** Returns null for anything wrong with the token (expired, tampered, wrong algorithm...). */
  async verifyAccessToken(token: string): Promise<AccessClaims | null> {
    try {
      const payload = await this.jwt.verifyAsync<{ sub?: unknown; sid?: unknown }>(token, {
        secret: this.secret,
        algorithms: ['HS256'], // never accept "none" or another algorithm
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE,
      });
      if (typeof payload.sub !== 'string' || typeof payload.sid !== 'string') return null;
      return { userId: payload.sub, sessionId: payload.sid };
    } catch {
      return null;
    }
  }

  /** 256 bits of randomness, URL-safe. */
  randomToken(): string {
    return randomBytes(32).toString('base64url');
  }

  /** Tokens are high-entropy, so a fast hash is correct here (Argon2 is for passwords). */
  hash(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  safeEqual(a: string, b: string): boolean {
    const x = Buffer.from(a);
    const y = Buffer.from(b);
    return x.length === y.length && timingSafeEqual(x, y);
  }
}
