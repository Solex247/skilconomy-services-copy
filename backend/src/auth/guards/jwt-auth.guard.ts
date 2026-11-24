import { CanActivate, ExecutionContext, HttpStatus, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { AppException } from '../../common/exceptions/app.exception.js';
import { UserStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { ACCESS_COOKIE } from '../auth.constants.js';
import type { AuthenticatedUser } from '../auth.types.js';
import { IS_PUBLIC_KEY } from '../decorators/auth.decorators.js';
import { TokenService } from '../token.service.js';

const unauthenticated = () =>
  new AppException(HttpStatus.UNAUTHORIZED, 'UNAUTHENTICATED', 'Authentication required');

/**
 * Global guard: every route needs a valid session unless it is marked @Public().
 * The JWT is only a fast first check; the session row and user are re-read on every request,
 * so logout, suspension and permission changes take effect immediately.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly tokens: TokenService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (context.getType() !== 'http') return true;
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()])) {
      return true;
    }

    const req = context.switchToHttp().getRequest<Request>();
    const token = (req.cookies as Record<string, string | undefined> | undefined)?.[ACCESS_COOKIE];
    if (!token) throw unauthenticated();

    const claims = await this.tokens.verifyAccessToken(token);
    if (!claims) throw unauthenticated();

    const session = await this.prisma.session.findUnique({
      where: { id: claims.sessionId },
      include: {
        user: {
          include: {
            userRoles: {
              include: { role: { include: { permissions: { include: { permission: true } } } } },
            },
          },
        },
      },
    });

    if (
      !session ||
      session.userId !== claims.userId ||
      session.revokedAt !== null ||
      session.expiresAt <= new Date() ||
      session.user.status !== UserStatus.ACTIVE
    ) {
      throw unauthenticated();
    }

    const { user } = session;
    const authUser: AuthenticatedUser = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      type: user.type,
      sessionId: session.id,
      roles: user.userRoles.map((ur) => ur.role.key),
      permissions: [
        ...new Set(user.userRoles.flatMap((ur) => ur.role.permissions.map((rp) => rp.permission.key))),
      ],
    };
    req.user = authUser;
    return true;
  }
}
