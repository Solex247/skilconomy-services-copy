import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, ReqCtx } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import { UserTypes } from '../auth/decorators/auth.decorators.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { InviteStaffDto, RoleDto, StaffDto } from './dto/invite-staff.dto.js';
import { StaffService } from './staff.service.js';

@ApiTags('Staff')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller('staff')
export class StaffController {
  constructor(private readonly staff: StaffService) {}

  @Get('roles')
  @Permissions(PERMISSIONS.STAFF_READ)
  @ApiOperation({ summary: 'List assignable roles' })
  @ApiEnvelopeResponse(RoleDto, { isArray: true })
  roles(): Promise<RoleDto[]> {
    return this.staff.listRoles();
  }

  @Post('invitations')
  @HttpCode(HttpStatus.CREATED)
  @Permissions(PERMISSIONS.STAFF_INVITE, PERMISSIONS.ROLES_ASSIGN)
  @ApiOperation({ summary: 'Invite a staff member', description: 'Creates the account (INVITED) and e-mails a 72-hour set-password link.' })
  @ApiEnvelopeResponse(StaffDto, { status: HttpStatus.CREATED })
  invite(
    @Body() dto: InviteStaffDto,
    @CurrentUser() actor: AuthenticatedUser,
    @ReqCtx() ctx: RequestContext,
  ): Promise<StaffDto> {
    return this.staff.invite(dto, actor, ctx);
  }
}
