import { createParamDecorator, SetMetadata } from '@nestjs/common';
import type { CustomDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import type { UserType } from '../../generated/prisma/enums.js';
import { getRequestId } from '../../common/request-id.js';
import type { AuthenticatedUser } from '../auth.types.js';

export const IS_PUBLIC_KEY = 'isPublic';
export const PERMISSIONS_KEY = 'requiredPermissions';
export const USER_TYPES_KEY = 'allowedUserTypes';
export const SKIP_CSRF_KEY = 'skipCsrf';

/** No login needed. Everything else requires a valid session by default. */
export const Public = (): CustomDecorator => SetMetadata(IS_PUBLIC_KEY, true);

/** The caller must hold ALL listed permissions. */
export const Permissions = (...keys: string[]): CustomDecorator => SetMetadata(PERMISSIONS_KEY, keys);

/** Restrict a route to staff or students. */
export const UserTypes = (...types: UserType[]): CustomDecorator => SetMetadata(USER_TYPES_KEY, types);

/** For unauthenticated entry points (login, public forms) that must work with stale cookies. */
export const SkipCsrf = (): CustomDecorator => SetMetadata(SKIP_CSRF_KEY, true);

export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext): AuthenticatedUser => {
  const user = ctx.switchToHttp().getRequest<Request>().user;
  if (!user) throw new Error('CurrentUser used on a route that is not authenticated');
  return user;
});

export interface RequestContext {
  ipAddress: string | null;
  userAgent: string | null;
  requestId: string;
}

/** Client details for audit entries and sessions. */
export const ReqCtx = createParamDecorator((_data: unknown, ctx: ExecutionContext): RequestContext => {
  const req = ctx.switchToHttp().getRequest<Request>();
  return {
    ipAddress: req.ip ?? null,
    userAgent: req.get('user-agent')?.slice(0, 300) ?? null,
    requestId: getRequestId(req),
  };
});
