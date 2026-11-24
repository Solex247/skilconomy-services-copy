import { CanActivate, ExecutionContext, HttpStatus, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { AppException } from '../../common/exceptions/app.exception.js';
import {
  ACCESS_COOKIE, CSRF_COOKIE, CSRF_HEADER, REFRESH_COOKIE,
} from '../auth.constants.js';
import { SKIP_CSRF_KEY } from '../decorators/auth.decorators.js';
import { TokenService } from '../token.service.js';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * Double-submit CSRF protection. A state-changing request that carries our auth cookies must also
 * send the X-CSRF-Token header with the same value as the sk_csrf cookie. A malicious site can make
 * the browser attach cookies but cannot read the cookie to copy it into a header.
 * Requests with no auth cookies have no ambient credentials to abuse, so they pass.
 */
@Injectable()
export class CsrfGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly tokens: TokenService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    if (context.getType() !== 'http') return true;
    const req = context.switchToHttp().getRequest<Request>();
    if (SAFE_METHODS.has(req.method)) return true;
    if (this.reflector.getAllAndOverride<boolean>(SKIP_CSRF_KEY, [context.getHandler(), context.getClass()])) {
      return true;
    }

    const cookies = (req.cookies ?? {}) as Record<string, string | undefined>;
    if (!cookies[ACCESS_COOKIE] && !cookies[REFRESH_COOKIE]) return true;

    const cookieToken = cookies[CSRF_COOKIE];
    const headerToken = req.headers[CSRF_HEADER];
    if (!cookieToken || typeof headerToken !== 'string' || !this.tokens.safeEqual(cookieToken, headerToken)) {
      throw new AppException(HttpStatus.FORBIDDEN, 'CSRF_TOKEN_INVALID', 'Missing or invalid CSRF token');
    }
    return true;
  }
}
