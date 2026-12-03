import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query, Res, UploadedFile, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import type { Paginated } from '../common/dto/paginated.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { RESOURCE_MAX_BYTES } from '../storage/file-validation.js';
import { CreateResourceDto, ResourceAdminDto, ResourceListQueryDto, UpdateResourceDto } from './dto/resources-admin.dto.js';
import { ResourcesAdminService } from './resources-admin.service.js';
import type { UploadedResource } from './resources-admin.service.js';

@ApiTags('Learning resources (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Permissions(PERMISSIONS.RESOURCES_WRITE)
@Controller('resources')
export class ResourcesAdminController {
  constructor(private readonly resources: ResourcesAdminService) {}

  @Get()
  @ApiOperation({ summary: 'List resources (drafts included). Filter by programme, cohort, status or title.' })
  @ApiEnvelopeResponse(ResourceAdminDto, { paginated: true })
  list(@Query() query: ResourceListQueryDto): Promise<Paginated<ResourceAdminDto>> {
    return this.resources.list(query);
  }

  @Post()
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: RESOURCE_MAX_BYTES, files: 1, fields: 12 } }))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object', required: ['programmeId', 'title', 'kind'],
      properties: {
        file: { type: 'string', format: 'binary', description: 'FILE only. PDF, PNG, JPEG, DOCX, PPTX, XLSX or ZIP, max 25 MB' },
        programmeId: { type: 'string', format: 'uuid' }, cohortId: { type: 'string', format: 'uuid' },
        title: { type: 'string' }, description: { type: 'string' }, kind: { type: 'string', enum: ['FILE', 'LINK'] },
        linkUrl: { type: 'string', description: 'LINK only (https). Use links for videos.' },
        sortOrder: { type: 'integer' }, status: { type: 'string', enum: ['DRAFT', 'PUBLISHED'] },
      },
    },
  })
  @ApiOperation({
    summary: 'Add a learning resource (a file upload or a link)',
    description: 'Students see it only when it is PUBLISHED and matches their programme (and cohort, if one is set).',
  })
  @ApiEnvelopeResponse(ResourceAdminDto, { status: HttpStatus.CREATED })
  create(
    @Body() dto: CreateResourceDto, @UploadedFile() file: UploadedResource | undefined,
    @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<ResourceAdminDto> {
    return this.resources.create(dto, file, actor, ctx);
  }

  @Get(':id/file')
  @ApiOperation({ summary: 'Download the uploaded file (to check it)' })
  async file(@Param('id', new ParseUUIDPipe()) id: string, @Res({ passthrough: true }) res: Response) {
    const { stream, fileName, mimeType } = await this.resources.openFile(id);
    res.set({
      'Content-Type': mimeType,
      'Content-Disposition': `attachment; filename="${fileName.replace(/["\r\n]/g, '')}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    return stream;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Edit details, publish, unpublish or archive. Files cannot be replaced: delete and re-add.' })
  @ApiEnvelopeResponse(ResourceAdminDto)
  update(
    @Param('id', new ParseUUIDPipe()) id: string, @Body() dto: UpdateResourceDto,
    @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<ResourceAdminDto> {
    return this.resources.update(id, dto, actor, ctx);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a resource and its file' })
  remove(@Param('id', new ParseUUIDPipe()) id: string, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<void> {
    return this.resources.remove(id, actor, ctx);
  }
}
