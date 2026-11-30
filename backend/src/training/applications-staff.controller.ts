import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Permissions, UserTypes } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import type { Paginated } from '../common/dto/paginated.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { ApplicationsStaffService } from './applications-staff.service.js';
import { ApplicationDetailDto, ApplicationListQueryDto, ApplicationSummaryDto } from './dto/applications-staff.dto.js';

@ApiTags('Applications (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller('applications')
export class ApplicationsStaffController {
  constructor(private readonly applications: ApplicationsStaffService) {}

  @Get()
  @Permissions(PERMISSIONS.APPLICATIONS_READ)
  @ApiOperation({ summary: 'List and filter applications (newest first)' })
  @ApiEnvelopeResponse(ApplicationSummaryDto, { paginated: true })
  list(@Query() query: ApplicationListQueryDto): Promise<Paginated<ApplicationSummaryDto>> {
    return this.applications.list(query);
  }

  @Get(':id')
  @Permissions(PERMISSIONS.APPLICATIONS_READ)
  @ApiOperation({ summary: 'Application detail with answers and decision history' })
  @ApiEnvelopeResponse(ApplicationDetailDto)
  get(@Param('id', new ParseUUIDPipe()) id: string): Promise<ApplicationDetailDto> {
    return this.applications.get(id);
  }
}
