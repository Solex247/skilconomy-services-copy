import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { CookieOptions, Response } from 'express';
import { NodeEnv } from '../config/env.validation.js';
import type { EnvironmentVariables } from '../config/env.validation.js';
import { ACCESS_COOKIE, CSRF_COOKIE, REFRESH_COOKIE, REFRESH_COOKIE_PATH } from './auth.constants.js';

@Injectable()
export class CookieService {
  private readonly base: CookieOptions;

  constructor(private readonly config: ConfigService<EnvironmentVariables, true>) {
    const sameSite = config.get('COOKIE_SAME_SITE', { infer: true });
    const secure = config.get('NODE_ENV', { infer: true }) === NodeEnv.Production || sameSite === 'none';
    const domain = config.get('COOKIE_DOMAIN', { infer: true });
    this.base = { secure, sameSite, ...(domain ? { domain } : {}) };
  }

  setAuthCookies(
    res: Response,
    tokens: { accessToken: string; refreshToken: string; csrfToken: string; refreshExpiresAt: Date },
    accessTtlMs: number,
  ): void {
    res.cookie(ACCESS_COOKIE, tokens.accessToken, {
      ...this.base, httpOnly: true, path: '/', maxAge: accessTtlMs,
    });
    res.cookie(REFRESH_COOKIE, tokens.refreshToken, {
      ...this.base, httpOnly: true, path: REFRESH_COOKIE_PATH, expires: tokens.refreshExpiresAt,
    });
    // Readable by frontend JavaScript on purpose: it echoes this value in the X-CSRF-Token header.
    res.cookie(CSRF_COOKIE, tokens.csrfToken, {
      ...this.base, httpOnly: false, path: '/', expires: tokens.refreshExpiresAt,
    });
  }

  clearAuthCookies(res: Response): void {
    res.clearCookie(ACCESS_COOKIE, { ...this.base, httpOnly: true, path: '/' });
    res.clearCookie(REFRESH_COOKIE, { ...this.base, httpOnly: true, path: REFRESH_COOKIE_PATH });
    res.clearCookie(CSRF_COOKIE, { ...this.base, httpOnly: false, path: '/' });
  }
}
