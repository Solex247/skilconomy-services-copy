import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import type { Paginated } from '../common/dto/paginated.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { CategoriesAdminService } from './categories-admin.service.js';
import { CohortsAdminService } from './cohorts-admin.service.js';
import {
  CategoryDto, CohortAdminDto, CohortListQueryDto, CreateCategoryDto, CreateCohortDto, CreateProgrammeDto, CreateServiceDto,
  PriceHistoryDto, ProgrammeAdminDto, ProgrammeListQueryDto, ServiceAdminDto, ServiceListQueryDto, UpdateCategoryDto,
  UpdateCohortDto, UpdateProgrammeDto, UpdateServiceDto,
} from './dto/catalogue-admin.dto.js';
import { ProgrammesAdminService } from './programmes-admin.service.js';
import { ServicesAdminService } from './services-admin.service.js';

const Id = () => Param('id', new ParseUUIDPipe());

@ApiTags('Service categories (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller('staff/service-categories')
export class CategoriesAdminController {
  constructor(private readonly categories: CategoriesAdminService) {}

  @Get() @Permissions(PERMISSIONS.SERVICES_READ)
  @ApiOperation({ summary: 'All categories with their service counts' })
  @ApiEnvelopeResponse(CategoryDto, { isArray: true })
  list(): Promise<CategoryDto[]> { return this.categories.list(); }

  @Post() @Permissions(PERMISSIONS.SERVICES_WRITE)
  @ApiOperation({ summary: 'Create a category' })
  @ApiEnvelopeResponse(CategoryDto, { status: HttpStatus.CREATED })
  create(@Body() dto: CreateCategoryDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<CategoryDto> {
    return this.categories.create(dto, actor, ctx);
  }

  @Patch(':id') @Permissions(PERMISSIONS.SERVICES_WRITE)
  @ApiOperation({ summary: 'Change a category. Set isActive=false to hide it from the website.' })
  @ApiEnvelopeResponse(CategoryDto)
  update(@Id() id: string, @Body() dto: UpdateCategoryDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<CategoryDto> {
    return this.categories.update(id, dto, actor, ctx);
  }

  @Delete(':id') @HttpCode(HttpStatus.NO_CONTENT) @Permissions(PERMISSIONS.SERVICES_WRITE)
  @ApiOperation({ summary: 'Delete an empty category (409 if it still has services)' })
  remove(@Id() id: string, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<void> {
    return this.categories.remove(id, actor, ctx);
  }
}

@ApiTags('Services (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller('staff/services')
export class ServicesAdminController {
  constructor(private readonly services: ServicesAdminService) {}

  @Get() @Permissions(PERMISSIONS.SERVICES_READ)
  @ApiOperation({ summary: 'List services of every status' })
  @ApiEnvelopeResponse(ServiceAdminDto, { paginated: true })
  list(@Query() query: ServiceListQueryDto): Promise<Paginated<ServiceAdminDto>> { return this.services.list(query); }

  @Get(':id') @Permissions(PERMISSIONS.SERVICES_READ)
  @ApiOperation({ summary: 'One service' })
  @ApiEnvelopeResponse(ServiceAdminDto)
  get(@Id() id: string): Promise<ServiceAdminDto> { return this.services.get(id); }

  @Get(':id/price-history') @Permissions(PERMISSIONS.SERVICES_READ)
  @ApiOperation({ summary: 'Every price or pricing-model change, newest first' })
  @ApiEnvelopeResponse(PriceHistoryDto, { isArray: true })
  history(@Id() id: string): Promise<PriceHistoryDto[]> { return this.services.priceHistory(id); }

  @Post() @Permissions(PERMISSIONS.SERVICES_WRITE)
  @ApiOperation({ summary: 'Create a service (a draft unless status is PUBLISHED)' })
  @ApiEnvelopeResponse(ServiceAdminDto, { status: HttpStatus.CREATED })
  create(@Body() dto: CreateServiceDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<ServiceAdminDto> {
    return this.services.create(dto, actor, ctx);
  }

  @Patch(':id') @Permissions(PERMISSIONS.SERVICES_WRITE)
  @ApiOperation({ summary: 'Change a service, including price and status (PUBLISHED / ARCHIVED). Price changes are recorded in the history.' })
  @ApiEnvelopeResponse(ServiceAdminDto)
  update(@Id() id: string, @Body() dto: UpdateServiceDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<ServiceAdminDto> {
    return this.services.update(id, dto, actor, ctx);
  }
}

@ApiTags('Programmes (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller('staff/programmes')
export class ProgrammesAdminController {
  constructor(private readonly programmes: ProgrammesAdminService) {}

  @Get() @Permissions(PERMISSIONS.PROGRAMMES_WRITE)
  @ApiOperation({ summary: 'List programmes of every status' })
  @ApiEnvelopeResponse(ProgrammeAdminDto, { paginated: true })
  list(@Query() query: ProgrammeListQueryDto): Promise<Paginated<ProgrammeAdminDto>> { return this.programmes.list(query); }

  @Get(':id') @Permissions(PERMISSIONS.PROGRAMMES_WRITE)
  @ApiOperation({ summary: 'One programme, including its application form' })
  @ApiEnvelopeResponse(ProgrammeAdminDto)
  get(@Id() id: string): Promise<ProgrammeAdminDto> { return this.programmes.get(id); }

  @Post() @Permissions(PERMISSIONS.PROGRAMMES_WRITE)
  @ApiOperation({ summary: 'Create a programme (a draft unless status is PUBLISHED)' })
  @ApiEnvelopeResponse(ProgrammeAdminDto, { status: HttpStatus.CREATED })
  create(@Body() dto: CreateProgrammeDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<ProgrammeAdminDto> {
    return this.programmes.create(dto, actor, ctx);
  }

  @Patch(':id') @Permissions(PERMISSIONS.PROGRAMMES_WRITE)
  @ApiOperation({ summary: 'Change a programme, its fee, status or application form. Fee changes apply to new orders only.' })
  @ApiEnvelopeResponse(ProgrammeAdminDto)
  update(@Id() id: string, @Body() dto: UpdateProgrammeDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<ProgrammeAdminDto> {
    return this.programmes.update(id, dto, actor, ctx);
  }
}

@ApiTags('Cohorts (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller('staff/cohorts')
export class CohortsAdminController {
  constructor(private readonly cohorts: CohortsAdminService) {}

  @Get() @Permissions(PERMISSIONS.COHORTS_WRITE)
  @ApiOperation({ summary: 'List cohorts with seats taken and the status visitors see' })
  @ApiEnvelopeResponse(CohortAdminDto, { paginated: true })
  list(@Query() query: CohortListQueryDto): Promise<Paginated<CohortAdminDto>> { return this.cohorts.list(query); }

  @Get(':id') @Permissions(PERMISSIONS.COHORTS_WRITE)
  @ApiOperation({ summary: 'One cohort' })
  @ApiEnvelopeResponse(CohortAdminDto)
  get(@Id() id: string): Promise<CohortAdminDto> { return this.cohorts.get(id); }

  @Post() @Permissions(PERMISSIONS.COHORTS_WRITE)
  @ApiOperation({ summary: 'Create a cohort for a programme' })
  @ApiEnvelopeResponse(CohortAdminDto, { status: HttpStatus.CREATED })
  create(@Body() dto: CreateCohortDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<CohortAdminDto> {
    return this.cohorts.create(dto, actor, ctx);
  }

  @Patch(':id') @Permissions(PERMISSIONS.COHORTS_WRITE)
  @ApiOperation({ summary: 'Change dates, capacity, fee override or status (open, close, start, complete, cancel)' })
  @ApiEnvelopeResponse(CohortAdminDto)
  update(@Id() id: string, @Body() dto: UpdateCohortDto, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<CohortAdminDto> {
    return this.cohorts.update(id, dto, actor, ctx);
  }

  @Delete(':id') @HttpCode(HttpStatus.NO_CONTENT) @Permissions(PERMISSIONS.COHORTS_WRITE)
  @ApiOperation({ summary: 'Delete a cohort nobody has applied to (409 otherwise; cancel it instead)' })
  remove(@Id() id: string, @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext): Promise<void> {
    return this.cohorts.remove(id, actor, ctx);
  }
}
