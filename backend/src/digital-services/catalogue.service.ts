import { HttpStatus, Injectable } from '@nestjs/common';
import { AppException } from '../common/exceptions/app.exception.js';
import { Paginated } from '../common/dto/paginated.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PublishStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  ListServicesQueryDto, ServiceCategoryDto, ServiceDetailDto, ServiceSummaryDto,
} from './dto/catalogue.dto.js';

const summarySelect = {
  id: true, name: true, slug: true, summary: true,
  pricingModel: true, priceAmount: true, currency: true,
  category: { select: { name: true, slug: true } },
} satisfies Prisma.ServiceSelect;

type SummaryRow = Prisma.ServiceGetPayload<{ select: typeof summarySelect }>;

const toSummary = (row: SummaryRow): ServiceSummaryDto => ({
  id: row.id,
  name: row.name,
  slug: row.slug,
  summary: row.summary,
  category: row.category,
  price: { model: row.pricingModel, amount: formatMoney(row.priceAmount), currency: row.currency },
});

/** Everything here is public, so it only ever reads PUBLISHED services in active categories. */
@Injectable()
export class CatalogueService {
  constructor(private readonly prisma: PrismaService) {}

  async listCategories(): Promise<ServiceCategoryDto[]> {
    return this.prisma.serviceCategory.findMany({
      where: { isActive: true, services: { some: { status: PublishStatus.PUBLISHED } } },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      select: { id: true, name: true, slug: true, description: true },
    });
  }

  async listServices(query: ListServicesQueryDto): Promise<Paginated<ServiceSummaryDto>> {
    const where: Prisma.ServiceWhereInput = {
      status: PublishStatus.PUBLISHED,
      category: { isActive: true, ...(query.categorySlug ? { slug: query.categorySlug } : {}) },
      ...(query.q
        ? {
            OR: [
              { name: { contains: query.q, mode: 'insensitive' } },
              { summary: { contains: query.q, mode: 'insensitive' } },
            ],
          }
        : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.service.findMany({
        where,
        orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
        skip: query.skip,
        take: query.limit,
        select: summarySelect,
      }),
      this.prisma.service.count({ where }),
    ]);
    return Paginated.of(rows.map(toSummary), total, query.page, query.limit);
  }

  async getBySlug(slug: string): Promise<ServiceDetailDto> {
    const row = await this.prisma.service.findFirst({
      where: { slug, status: PublishStatus.PUBLISHED, category: { isActive: true } },
      select: { ...summarySelect, description: true, highlights: true, publishedAt: true },
    });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'SERVICE_NOT_FOUND', 'Service not found');
    return {
      ...toSummary(row),
      description: row.description,
      highlights: row.highlights ?? null,
      publishedAt: row.publishedAt?.toISOString() ?? null,
    };
  }
}
