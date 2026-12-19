import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import type { Paginated } from '../common/dto/paginated.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { AnnouncementsAdminService } from './announcements-admin.service.js';
import {
  AnnouncementAdminDto, AnnouncementListQueryDto, CreateAnnouncementDto, UpdateAnnouncementDto,
} from './dto/announcements-admin.dto.js';

@ApiTags('Announcements (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Permissions(PERMISSIONS.ANNOUNCEMENTS_WRITE)
@Controller('announcements')
export class AnnouncementsAdminController {
  constructor(private readonly announcements: AnnouncementsAdminService) {}

  @Get()
  @ApiOperation({ summary: 'List announcements (drafts and scheduled included), newest first' })
  @ApiEnvelopeResponse(AnnouncementAdminDto, { paginated: true })
  list(@Query() query: AnnouncementListQueryDto): Promise<Paginated<AnnouncementAdminDto>> {
    return this.announcements.list(query);
  }

  @Post()
  @ApiOperation({
    summary: 'Write an announcement',
    description: 'Audience: everyone enrolled (no programme or cohort), one programme, or one cohort. Save as DRAFT, publish now, or schedule with `publishAt`.',
  })
  @ApiEnvelopeResponse(AnnouncementAdminDto, { status: HttpStatus.CREATED })
  create(@Body() dto: CreateAnnouncementDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<AnnouncementAdminDto> {
    return this.announcements.create(dto, actor, ctx);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Edit, publish, unpublish or archive an announcement' })
  @ApiEnvelopeResponse(AnnouncementAdminDto)
  update(
    @Param('id', new ParseUUIDPipe()) id: string, @Body() dto: UpdateAnnouncementDto,
    @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<AnnouncementAdminDto> {
    return this.announcements.update(id, dto, actor, ctx);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete an announcement' })
  remove(@Param('id', new ParseUUIDPipe()) id: string, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<void> {
    return this.announcements.remove(id, actor, ctx);
  }
}
