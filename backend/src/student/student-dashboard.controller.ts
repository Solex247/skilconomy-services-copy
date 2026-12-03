import { Controller, Get, Param, ParseUUIDPipe, Query, Res } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiProduces, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, UserTypes } from '../auth/decorators/auth.decorators.js';
import { Paginated } from '../common/dto/paginated.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { AnnouncementDto, DashboardDto, MySessionDto, ResourceDto } from './dto/dashboard.dto.js';
import { StudentDashboardService } from './student-dashboard.service.js';

@ApiTags('Student dashboard')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STUDENT)
@Controller('me')
export class StudentDashboardController {
  constructor(private readonly dashboard: StudentDashboardService) {}

  @Get('dashboard')
  @ApiOperation({
    summary: 'Student home: programme, cohort, schedule, payment status, latest announcements',
    description:
      '`enrollments` is empty until payment is verified; an admitted student then sees `pendingPayments` and should be sent to ' +
      '`GET /me/orders`. Once enrolled, everything for the dashboard is here.',
  })
  @ApiEnvelopeResponse(DashboardDto)
  home(@CurrentUser() user: AuthenticatedUser): Promise<DashboardDto> {
    return this.dashboard.dashboard(user);
  }

  @Get('schedule')
  @ApiOperation({ summary: 'All sessions of my cohort(s), in date order, with join links' })
  @ApiEnvelopeResponse(MySessionDto, { isArray: true })
  schedule(@CurrentUser() user: AuthenticatedUser): Promise<MySessionDto[]> {
    return this.dashboard.schedule(user);
  }

  @Get('resources')
  @ApiOperation({ summary: 'Learning resources for my programme and cohort' })
  @ApiEnvelopeResponse(ResourceDto, { isArray: true })
  resources(@CurrentUser() user: AuthenticatedUser): Promise<ResourceDto[]> {
    return this.dashboard.resources(user);
  }

  @Get('resources/:id/file')
  @ApiOperation({ summary: 'Download a FILE resource (only while enrolled in its programme or cohort)' })
  @ApiProduces('application/octet-stream')
  async resourceFile(
    @Param('id', new ParseUUIDPipe()) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { stream, fileName, mimeType } = await this.dashboard.openResource(user, id);
    res.set({
      'Content-Type': mimeType,
      'Content-Disposition': `attachment; filename="${fileName.replace(/["\r\n]/g, '')}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    return stream;
  }

  @Get('announcements')
  @ApiOperation({ summary: 'Announcements for me (newest first)' })
  @ApiEnvelopeResponse(AnnouncementDto, { paginated: true })
  announcements(@CurrentUser() user: AuthenticatedUser, @Query() query: PaginationQueryDto): Promise<Paginated<AnnouncementDto>> {
    return this.dashboard.announcements(user, query);
  }
}
