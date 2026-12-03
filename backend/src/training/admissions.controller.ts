import { Body, Controller, HttpCode, HttpStatus, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { AdmissionsService } from './admissions.service.js';
import { DecideApplicationDto } from './dto/admissions.dto.js';
import { ApplicationDetailDto } from './dto/applications-staff.dto.js';

@ApiTags('Admissions (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller('applications')
export class AdmissionsController {
  constructor(private readonly admissions: AdmissionsService) {}

  @Post(':id/review')
  @HttpCode(HttpStatus.OK)
  @Permissions(PERMISSIONS.APPLICATIONS_REVIEW)
  @ApiOperation({ summary: 'Mark an application as under review' })
  @ApiEnvelopeResponse(ApplicationDetailDto)
  review(
    @Param('id', new ParseUUIDPipe()) id: string,
    @CurrentUser() actor: AuthenticatedUser,
    @ReqCtx() ctx: RequestContext,
  ): Promise<ApplicationDetailDto> {
    return this.admissions.startReview(id, actor, ctx);
  }

  @Post(':id/decision')
  @HttpCode(HttpStatus.OK)
  @Permissions(PERMISSIONS.ADMISSIONS_DECIDE)
  @ApiOperation({
    summary: 'Admit, reject or waitlist an application',
    description:
      'ADMIT creates (or reuses) the student account, the fee order and payment record, and e-mails the admission ' +
      'letter with the bank-transfer instructions and a set-password link. REJECT needs a `reason` (staff only). ' +
      'Decisions are final per status: 409 INVALID_APPLICATION_STATE if it was already decided, 409 COHORT_FULL if no seat is left.',
  })
  @ApiEnvelopeResponse(ApplicationDetailDto)
  decide(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: DecideApplicationDto,
    @CurrentUser() actor: AuthenticatedUser,
    @ReqCtx() ctx: RequestContext,
  ): Promise<ApplicationDetailDto> {
    return this.admissions.decide(id, dto, actor, ctx);
  }
}
