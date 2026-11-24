import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { Request, Response } from 'express';
import { AppException } from '../common/exceptions/app.exception.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { ACCESS_COOKIE, REFRESH_COOKIE } from './auth.constants.js';
import { AuthService } from './auth.service.js';
import type { IssuedTokens } from './auth.service.js';
import type { AuthenticatedUser } from './auth.types.js';
import { CookieService } from './cookie.service.js';
import { CurrentUser, Public, ReqCtx, SkipCsrf } from './decorators/auth.decorators.js';
import type { RequestContext } from './decorators/auth.decorators.js';
import {
  AcceptInvitationDto, AuthSessionDto, AuthUserDto, ChangePasswordDto, ForgotPasswordDto,
  LoginDto, MessageDto, RefreshResultDto, ResetPasswordDto,
} from './dto/auth.dto.js';
import { TokenService } from './token.service.js';

const STRICT = { default: { limit: 10, ttl: 60_000 } };
const VERY_STRICT = { default: { limit: 5, ttl: 60_000 } };

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly cookies: CookieService,
    private readonly tokens: TokenService,
  ) {}

  private applyTokens(res: Response, tokens: IssuedTokens): void {
    this.cookies.setAuthCookies(res, tokens, this.tokens.accessTtlMs);
  }

  @Public()
  @SkipCsrf()
  @Throttle(STRICT)
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Sign in',
    description:
      'Sets three cookies: `sk_access` (HttpOnly, 15 min), `sk_refresh` (HttpOnly, only sent to /auth/*) and `sk_csrf` ' +
      '(readable). Call every later POST/PUT/PATCH/DELETE with `credentials: "include"` and the header `X-CSRF-Token: <sk_csrf>`.',
  })
  @ApiEnvelopeResponse(AuthSessionDto)
  async login(
    @Body() dto: LoginDto,
    @ReqCtx() ctx: RequestContext,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthSessionDto> {
    const { user, tokens } = await this.auth.login(dto.email, dto.password, ctx);
    this.applyTokens(res, tokens);
    return { user, csrfToken: tokens.csrfToken, accessTokenExpiresAt: tokens.accessExpiresAt.toISOString() };
  }

  @Public()
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Rotate the refresh token and issue a new access token (cookie-based, no body)' })
  @ApiEnvelopeResponse(RefreshResultDto)
  async refresh(
    @Req() req: Request,
    @ReqCtx() ctx: RequestContext,
    @Res({ passthrough: true }) res: Response,
  ): Promise<RefreshResultDto> {
    try {
      const tokens = await this.auth.refresh(readCookie(req, REFRESH_COOKIE), ctx);
      this.applyTokens(res, tokens);
      return { csrfToken: tokens.csrfToken, accessTokenExpiresAt: tokens.accessExpiresAt.toISOString() };
    } catch (error) {
      // A failed refresh means the browser's cookies are useless, so remove them and the UI shows
      // "sign in". REFRESH_TOKEN_ROTATED is the exception: another tab just won and set fresh cookies.
      if (!(error instanceof AppException && error.code === 'REFRESH_TOKEN_ROTATED')) {
        this.cookies.clearAuthCookies(res);
      }
      throw error;
    }
  }

  @Public()
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sign out this device. Always succeeds and clears the cookies.' })
  @ApiEnvelopeResponse(MessageDto)
  async logout(
    @Req() req: Request,
    @ReqCtx() ctx: RequestContext,
    @Res({ passthrough: true }) res: Response,
  ): Promise<MessageDto> {
    await this.auth.logout(readCookie(req, REFRESH_COOKIE), readCookie(req, ACCESS_COOKIE), ctx);
    this.cookies.clearAuthCookies(res);
    return { message: 'Signed out' };
  }

  @Post('logout-all')
  @HttpCode(HttpStatus.OK)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Sign out on every device' })
  @ApiEnvelopeResponse(MessageDto)
  async logoutAll(
    @CurrentUser() user: AuthenticatedUser,
    @ReqCtx() ctx: RequestContext,
    @Res({ passthrough: true }) res: Response,
  ): Promise<MessageDto> {
    await this.auth.logoutAll(user, ctx);
    this.cookies.clearAuthCookies(res);
    return { message: 'Signed out everywhere' };
  }

  @Get('me')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'The signed-in user with roles and permissions' })
  @ApiEnvelopeResponse(AuthUserDto)
  me(@CurrentUser() user: AuthenticatedUser): AuthUserDto {
    return {
      id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName,
      type: user.type, roles: user.roles, permissions: user.permissions,
    };
  }

  @Public()
  @SkipCsrf()
  @Throttle(VERY_STRICT)
  @Post('accept-invitation')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Set the first password from an invitation link (staff and admitted students)' })
  @ApiEnvelopeResponse(MessageDto)
  async acceptInvitation(@Body() dto: AcceptInvitationDto, @ReqCtx() ctx: RequestContext): Promise<MessageDto> {
    await this.auth.acceptInvitation(dto.token, dto.password, ctx);
    return { message: 'Password set. You can now sign in.' };
  }

  @Public()
  @SkipCsrf()
  @Throttle(VERY_STRICT)
  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request a password-reset e-mail', description: 'Always answers 200, whether or not the account exists.' })
  @ApiEnvelopeResponse(MessageDto)
  async forgotPassword(@Body() dto: ForgotPasswordDto, @ReqCtx() ctx: RequestContext): Promise<MessageDto> {
    await this.auth.forgotPassword(dto.email, ctx);
    return { message: 'If an account exists for that e-mail, a reset link has been sent.' };
  }

  @Public()
  @SkipCsrf()
  @Throttle(VERY_STRICT)
  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Choose a new password with a reset token. Signs out every device.' })
  @ApiEnvelopeResponse(MessageDto)
  async resetPassword(@Body() dto: ResetPasswordDto, @ReqCtx() ctx: RequestContext): Promise<MessageDto> {
    await this.auth.resetPassword(dto.token, dto.password, ctx);
    return { message: 'Password updated. Please sign in.' };
  }

  @Post('change-password')
  @Throttle(VERY_STRICT)
  @HttpCode(HttpStatus.OK)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Change password while signed in. Signs out the other devices.' })
  @ApiEnvelopeResponse(MessageDto)
  async changePassword(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: ChangePasswordDto,
    @ReqCtx() ctx: RequestContext,
  ): Promise<MessageDto> {
    await this.auth.changePassword(user, dto.currentPassword, dto.newPassword, ctx);
    return { message: 'Password changed' };
  }
}

function readCookie(req: Request, name: string): string | undefined {
  const value = (req.cookies as Record<string, unknown> | undefined)?.[name];
  return typeof value === 'string' ? value : undefined;
}
