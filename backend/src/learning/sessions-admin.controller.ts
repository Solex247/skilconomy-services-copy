import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { CreateSessionDto, SessionDto, UpdateSessionDto } from './dto/sessions.dto.js';
import { SessionsAdminService } from './sessions-admin.service.js';

@ApiTags('Cohort schedule (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Permissions(PERMISSIONS.COHORTS_WRITE)
@Controller()
export class SessionsAdminController {
  constructor(private readonly sessions: SessionsAdminService) {}

  @Get('cohorts/:cohortId/sessions')
  @ApiOperation({ summary: "A cohort's sessions, in date order" })
  @ApiEnvelopeResponse(SessionDto, { isArray: true })
  list(@Param('cohortId', new ParseUUIDPipe()) cohortId: string): Promise<SessionDto[]> {
    return this.sessions.list(cohortId);
  }

  @Post('cohorts/:cohortId/sessions')
  @ApiOperation({ summary: 'Add a class, workshop or live session to a cohort' })
  @ApiEnvelopeResponse(SessionDto, { status: HttpStatus.CREATED })
  create(
    @Param('cohortId', new ParseUUIDPipe()) cohortId: string, @Body() dto: CreateSessionDto,
    @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<SessionDto> {
    return this.sessions.create(cohortId, dto, actor, ctx);
  }

  @Patch('sessions/:id')
  @ApiOperation({ summary: 'Change a session. Send null to clear description, location or joinUrl.' })
  @ApiEnvelopeResponse(SessionDto)
  update(
    @Param('id', new ParseUUIDPipe()) id: string, @Body() dto: UpdateSessionDto,
    @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<SessionDto> {
    return this.sessions.update(id, dto, actor, ctx);
  }

  @Delete('sessions/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove a session' })
  remove(@Param('id', new ParseUUIDPipe()) id: string, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<void> {
    return this.sessions.remove(id, actor, ctx);
  }
}
