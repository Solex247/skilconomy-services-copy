import { Controller, Get, Header, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { Public } from '../auth/decorators/auth.decorators.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { CatalogueService } from './catalogue.service.js';
import {
  ListServicesQueryDto, ServiceCategoryDto, ServiceDetailDto, ServiceSummaryDto,
} from './dto/catalogue.dto.js';
import type { Paginated } from '../common/dto/paginated.js';

// Public, read-only and safe to cache briefly at the edge (Cloudflare) and in the browser.
const CACHE = 'public, max-age=60, stale-while-revalidate=300';

@ApiTags('Services (public)')
@Public()
@Controller('services')
export class CatalogueController {
  constructor(private readonly catalogue: CatalogueService) {}

  @Get('categories')
  @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'Service categories that have at least one published service' })
  @ApiEnvelopeResponse(ServiceCategoryDto, { isArray: true })
  categories(): Promise<ServiceCategoryDto[]> {
    return this.catalogue.listCategories();
  }

  @Get()
  @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'Service catalogue', description: 'Published services only, with the pricing state to display.' })
  @ApiEnvelopeResponse(ServiceSummaryDto, { paginated: true })
  list(@Query() query: ListServicesQueryDto): Promise<Paginated<ServiceSummaryDto>> {
    return this.catalogue.listServices(query);
  }

  @Get(':slug')
  @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'Service detail: description, deliverables, pricing state' })
  @ApiParam({ name: 'slug', example: 'website-design' })
  @ApiEnvelopeResponse(ServiceDetailDto)
  detail(@Param('slug') slug: string): Promise<ServiceDetailDto> {
    return this.catalogue.getBySlug(slug);
  }
}
