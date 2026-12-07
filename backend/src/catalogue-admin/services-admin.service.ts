import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { Paginated } from '../common/dto/paginated.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import { Prisma } from '../generated/prisma/client.js';
import { PricingModel, PublishStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateServiceDto, PriceHistoryDto, ServiceAdminDto, ServiceListQueryDto, UpdateServiceDto } from './dto/catalogue-admin.dto.js';
import { slugFor, uniqueGuard } from './unique.js';

const include = { category: { select: { name: true } } } as const;
type Row = Prisma.ServiceGetPayload<{ include: typeof include }>;

const highlightsOf = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []);

export const toServiceAdminDto = (r: Row): ServiceAdminDto => ({
  id: r.id, categoryId: r.categoryId, categoryName: r.category.name, name: r.name, slug: r.slug, summary: r.summary,
  description: r.description, pricingModel: r.pricingModel, priceAmount: formatMoney(r.priceAmount), currency: r.currency,
  status: r.status, sortOrder: r.sortOrder, highlights: highlightsOf(r.highlights),
  publishedAt: r.publishedAt?.toISOString() ?? null, updatedAt: r.updatedAt.toISOString(),
});

/** FIXED and STARTING_FROM need a price; CONTACT_FOR_QUOTE never has one. */
export function checkPricing(model: PricingModel, amount: string | null | undefined): void {
  if (model === PricingModel.CONTACT_FOR_QUOTE) {
    if (amount) throw new ValidationException([{ field: 'priceAmount', messages: ['CONTACT_FOR_QUOTE services must not have a price'] }]);
  } else if (!amount) {
    throw new ValidationException([{ field: 'priceAmount', messages: [`${model} services need a priceAmount`] }]);
  }
}

@Injectable()
export class ServicesAdminService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  async list(query: ServiceListQueryDto): Promise<Paginated<ServiceAdminDto>> {
    const where: Prisma.ServiceWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.categoryId ? { categoryId: query.categoryId } : {}),
      ...(query.q ? { OR: [{ name: { contains: query.q, mode: 'insensitive' } }, { summary: { contains: query.q, mode: 'insensitive' } }] } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.service.findMany({ where, include, orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }], skip: query.skip, take: query.limit }),
      this.prisma.service.count({ where }),
    ]);
    return Paginated.of(rows.map(toServiceAdminDto), total, query.page, query.limit);
  }

  async get(id: string): Promise<ServiceAdminDto> {
    return toServiceAdminDto(await this.require(id));
  }

  async priceHistory(id: string): Promise<PriceHistoryDto[]> {
    await this.require(id);
    const rows = await this.prisma.servicePriceHistory.findMany({
      where: { serviceId: id }, orderBy: { effectiveFrom: 'desc' }, include: { changedBy: { select: { firstName: true, lastName: true } } },
    });
    return rows.map((r) => ({
      pricingModel: r.pricingModel, priceAmount: formatMoney(r.priceAmount), currency: r.currency, effectiveFrom: r.effectiveFrom.toISOString(),
      reason: r.reason, changedBy: r.changedBy ? `${r.changedBy.firstName} ${r.changedBy.lastName}` : null,
    }));
  }

  async create(dto: CreateServiceDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<ServiceAdminDto> {
    checkPricing(dto.pricingModel, dto.priceAmount);
    await this.requireCategory(dto.categoryId);
    const slug = slugFor(dto.slug, dto.name);
    const status = dto.status ?? PublishStatus.DRAFT;
    const currency = dto.currency ?? 'NGN';

    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      const created = await tx.service.create({
        include,
        data: {
          categoryId: dto.categoryId, name: dto.name, slug, summary: dto.summary, description: dto.description,
          pricingModel: dto.pricingModel, priceAmount: dto.pricingModel === PricingModel.CONTACT_FOR_QUOTE ? null : dto.priceAmount!,
          currency, status, sortOrder: dto.sortOrder ?? 0, highlights: dto.highlights ?? undefined,
          publishedAt: status === PublishStatus.PUBLISHED ? new Date() : null,
        },
      });
      await tx.servicePriceHistory.create({
        data: { serviceId: created.id, pricingModel: created.pricingModel, priceAmount: created.priceAmount, currency, changedById: actor.id, reason: 'Initial price' },
      });
      await this.audit.record({
        action: 'service.created', entityType: 'Service', entityId: created.id, actorId: actor.id, actorLabel: actor.email,
        after: { name: created.name, slug, status, pricingModel: created.pricingModel }, ...ctx,
      }, tx);
      return created;
    }), 'SERVICE_SLUG_TAKEN', 'A service with this slug already exists. Send a different slug.');
    return toServiceAdminDto(row);
  }

  async update(id: string, dto: UpdateServiceDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<ServiceAdminDto> {
    const existing = await this.require(id);
    if (dto.categoryId !== undefined) await this.requireCategory(dto.categoryId);

    const model = dto.pricingModel ?? existing.pricingModel;
    // Switching to a quote-only model clears the price; otherwise keep the old one unless a new one was sent.
    const amount = model === PricingModel.CONTACT_FOR_QUOTE
      ? (dto.priceAmount ?? null)
      : dto.priceAmount !== undefined ? dto.priceAmount : formatMoney(existing.priceAmount);
    checkPricing(model, amount);
    const amountN = amount ? Number(amount).toFixed(2) : null; // "150000" and "150000.00" are the same price
    const currency = dto.currency ?? existing.currency;
    const priceChanged = model !== existing.pricingModel
      || amountN !== formatMoney(existing.priceAmount) || currency !== existing.currency;
    const status = dto.status ?? existing.status;

    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      const updated = await tx.service.update({
        where: { id }, include,
        data: {
          ...(dto.categoryId !== undefined ? { categoryId: dto.categoryId } : {}),
          ...(dto.name !== undefined ? { name: dto.name } : {}),
          ...(dto.slug !== undefined ? { slug: dto.slug } : {}),
          ...(dto.summary !== undefined ? { summary: dto.summary } : {}),
          ...(dto.description !== undefined ? { description: dto.description } : {}),
          ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
          ...(dto.highlights !== undefined ? { highlights: dto.highlights === null ? Prisma.JsonNull : dto.highlights } : {}),
          pricingModel: model, priceAmount: amountN, currency, status,
          ...(status === PublishStatus.PUBLISHED && !existing.publishedAt ? { publishedAt: new Date() } : {}),
        },
      });
      if (priceChanged) {
        await tx.servicePriceHistory.create({
          data: { serviceId: id, pricingModel: model, priceAmount: updated.priceAmount, currency, changedById: actor.id, reason: dto.priceChangeReason ?? null },
        });
      }
      await this.audit.record({
        action: 'service.updated', entityType: 'Service', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { name: existing.name, status: existing.status, pricingModel: existing.pricingModel, priceAmount: formatMoney(existing.priceAmount), categoryId: existing.categoryId },
        after: { name: updated.name, status: updated.status, pricingModel: updated.pricingModel, priceAmount: formatMoney(updated.priceAmount), categoryId: updated.categoryId }, ...ctx,
      }, tx);
      return updated;
    }), 'SERVICE_SLUG_TAKEN', 'A service with this slug already exists. Send a different slug.');
    return toServiceAdminDto(row);
  }

  private async require(id: string): Promise<Row> {
    const row = await this.prisma.service.findUnique({ where: { id }, include });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'SERVICE_NOT_FOUND', 'Service not found');
    return row;
  }

  private async requireCategory(id: string): Promise<void> {
    const category = await this.prisma.serviceCategory.findUnique({ where: { id }, select: { id: true } });
    if (!category) throw new ValidationException([{ field: 'categoryId', messages: ['Category not found'] }]);
  }
}

