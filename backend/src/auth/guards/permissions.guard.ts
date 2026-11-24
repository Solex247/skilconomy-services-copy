import { CanActivate, ExecutionContext, HttpStatus, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { AppException } from '../../common/exceptions/app.exception.js';
import type { UserType } from '../../generated/prisma/enums.js';
import { PERMISSIONS_KEY, USER_TYPES_KEY } from '../decorators/auth.decorators.js';

/** Runs after JwtAuthGuard. Enforces @Permissions() and @UserTypes() on the server, always. */
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    if (context.getType() !== 'http') return true;
    const targets = [context.getHandler(), context.getClass()];
    const required = this.reflector.getAllAndOverride<string[] | undefined>(PERMISSIONS_KEY, targets);
    const allowedTypes = this.reflector.getAllAndOverride<UserType[] | undefined>(USER_TYPES_KEY, targets);
    if (!required?.length && !allowedTypes?.length) return true;

    const user = context.switchToHttp().getRequest<Request>().user;
    // Public routes never reach here with a requirement; if they do, deny rather than allow.
    if (!user) throw new AppException(HttpStatus.UNAUTHORIZED, 'UNAUTHENTICATED', 'Authentication required');

    const typeOk = !allowedTypes?.length || allowedTypes.includes(user.type);
    const permissionsOk = !required?.length || required.every((key) => user.permissions.includes(key));
    if (!typeOk || !permissionsOk) {
      throw new AppException(HttpStatus.FORBIDDEN, 'FORBIDDEN', 'You do not have permission to perform this action');
    }
    return true;
  }
}
