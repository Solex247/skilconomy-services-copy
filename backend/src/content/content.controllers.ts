import {
  Body, Controller, Get, Header, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query, Res, UploadedFile, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiCookieAuth, ApiOperation, ApiParam, ApiProduces, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, Public, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import type { Paginated } from '../common/dto/paginated.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { IMAGE_MAX_BYTES } from '../storage/file-validation.js';
import { ContentAdminService } from './content-admin.service.js';
import {
  ContentAdminDto, ContentListQueryDto, CreateContentDto, InsightDetailDto, InsightSummaryDto, LabsListQueryDto, MediaDto, PageDto,
  ProjectDetailDto, ProjectSummaryDto, UpdateContentDto, UploadMediaDto,
} from './dto/content.dto.js';
import { LabsPublicService } from './labs-public.service.js';
import { MediaService } from './media.service.js';
import type { UploadedImage } from './media.service.js';

const CACHE = 'public, max-age=60, stale-while-revalidate=300';

@ApiTags('Content (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller('staff/content')
export class ContentAdminController {
  constructor(private readonly content: ContentAdminService) {}

  @Get() @Permissions(PERMISSIONS.CONTENT_WRITE)
  @ApiOperation({ summary: 'List projects, insights and pages of every status' })
  @ApiEnvelopeResponse(ContentAdminDto, { paginated: true })
  list(@Query() query: ContentListQueryDto): Promise<Paginated<ContentAdminDto>> { return this.content.list(query); }

  @Get(':id') @Permissions(PERMISSIONS.CONTENT_WRITE)
  @ApiOperation({ summary: 'One item with its body and fields' })
  @ApiEnvelopeResponse(ContentAdminDto)
  get(@Param('id', new ParseUUIDPipe()) id: string): Promise<ContentAdminDto> { return this.content.get(id); }

  @Post() @Permissions(PERMISSIONS.CONTENT_WRITE)
  @ApiOperation({ summary: 'Create a project, insight or page (a draft unless status is PUBLISHED)' })
  @ApiEnvelopeResponse(ContentAdminDto, { status: HttpStatus.CREATED })
  create(@Body() dto: CreateContentDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<ContentAdminDto> {
    return this.content.create(dto, actor, ctx);
  }

  @Patch(':id') @Permissions(PERMISSIONS.CONTENT_WRITE)
  @ApiOperation({ summary: 'Edit, publish (PUBLISHED), make private (DRAFT) or archive (ARCHIVED)' })
  @ApiEnvelopeResponse(ContentAdminDto)
  update(
    @Param('id', new ParseUUIDPipe()) id: string, @Body() dto: UpdateContentDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<ContentAdminDto> { return this.content.update(id, dto, actor, ctx); }
}

@ApiTags('Media (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller('staff/media')
export class MediaAdminController {
  constructor(private readonly media: MediaService) {}

  @Post() @Permissions(PERMISSIONS.FILES_WRITE)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: IMAGE_MAX_BYTES, files: 1, fields: 4 } }))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object', required: ['file'],
      properties: { file: { type: 'string', format: 'binary', description: 'JPEG, PNG or WebP, max 5 MB' }, altText: { type: 'string', maxLength: 200 } },
    },
  })
  @ApiOperation({ summary: 'Upload a website image', description: 'Returns an id to use as coverImageId, and the public URL it will be served from.' })
  @ApiEnvelopeResponse(MediaDto, { status: HttpStatus.CREATED })
  upload(
    @Body() dto: UploadMediaDto, @UploadedFile() file: UploadedImage | undefined, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<MediaDto> { return this.media.upload(dto, file, actor, ctx); }

  @Get() @Permissions(PERMISSIONS.FILES_WRITE)
  @ApiOperation({ summary: 'Uploaded website images, newest first' })
  @ApiEnvelopeResponse(MediaDto, { paginated: true })
  list(@Query() query: PaginationQueryDto): Promise<Paginated<MediaDto>> { return this.media.list(query); }
}

@ApiTags('Media (public)')
@Public()
@Controller('media')
export class MediaPublicController {
  constructor(private readonly media: MediaService) {}

  @Get(':id')
  @ApiOperation({ summary: 'A published website image', description: 'Long-cacheable. Only website images; nothing else is reachable here.' })
  @ApiProduces('image/jpeg', 'image/png', 'image/webp')
  async image(@Param('id', new ParseUUIDPipe()) id: string, @Res({ passthrough: true }) res: Response) {
    const { stream, mimeType } = await this.media.open(id);
    res.set({
      'Content-Type': mimeType,
      'Cache-Control': 'public, max-age=86400',
      'X-Content-Type-Options': 'nosniff',
      // Helmet defaults to same-origin, which would stop the frontends (other subdomains) from showing the image.
      'Cross-Origin-Resource-Policy': 'cross-site',
    });
    return stream;
  }
}

@ApiTags('Labs (public)')
@Public()
@Controller()
export class LabsPublicController {
  constructor(private readonly labs: LabsPublicService) {}

  @Get('labs/projects') @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'Published Labs projects, newest first. Filter by stage or tag.' })
  @ApiEnvelopeResponse(ProjectSummaryDto, { paginated: true })
  projects(@Query() query: LabsListQueryDto): Promise<Paginated<ProjectSummaryDto>> { return this.labs.listProjects(query); }

  @Get('labs/projects/:slug') @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'Project detail with its related insights and media coverage' })
  @ApiParam({ name: 'slug', example: 'smart-invoice-assistant' })
  @ApiEnvelopeResponse(ProjectDetailDto)
  project(@Param('slug') slug: string): Promise<ProjectDetailDto> { return this.labs.getProject(slug); }

  @Get('labs/insights') @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'Published insights, research notes and media coverage. Filter by kind, tag or project.' })
  @ApiEnvelopeResponse(InsightSummaryDto, { paginated: true })
  insights(@Query() query: LabsListQueryDto): Promise<Paginated<InsightSummaryDto>> { return this.labs.listInsights(query); }

  @Get('labs/insights/:slug') @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'Insight detail' })
  @ApiParam({ name: 'slug', example: 'what-we-learned-building-invoice-ai' })
  @ApiEnvelopeResponse(InsightDetailDto)
  insight(@Param('slug') slug: string): Promise<InsightDetailDto> { return this.labs.getInsight(slug); }

  @Get('content/pages/:slug') @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'A simple published page, such as the Labs introduction' })
  @ApiParam({ name: 'slug', example: 'labs' })
  @ApiEnvelopeResponse(PageDto)
  page(@Param('slug') slug: string): Promise<PageDto> { return this.labs.getPage(slug); }
}
