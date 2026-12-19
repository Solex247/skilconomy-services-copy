import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { AppException } from '../common/exceptions/app.exception.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CategoryDto, CreateCategoryDto, UpdateCategoryDto } from './dto/catalogue-admin.dto.js';
import { slugFor, uniqueGuard } from './unique.js';

type Row = Prisma.ServiceCategoryGetPayload<{ include: { _count: { select: { services: true } } } }>;

const toDto = (r: Row): CategoryDto => ({
  id: r.id, name: r.name, slug: r.slug, description: r.description, sortOrder: r.sortOrder, isActive: r.isActive, serviceCount: r._count.services,
});
const include = { _count: { select: { services: true } } } as const;
const TAKEN = ['CATEGORY_EXISTS', 'A category with this name or slug already exists'] as const;

@Injectable()
export class CategoriesAdminService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  async list(): Promise<CategoryDto[]> {
    return (await this.prisma.serviceCategory.findMany({ include, orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }] })).map(toDto);
  }

  async create(dto: CreateCategoryDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<CategoryDto> {
    const slug = slugFor(dto.slug, dto.name);
    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      const created = await tx.serviceCategory.create({
        data: { name: dto.name, slug, description: dto.description ?? null, sortOrder: dto.sortOrder ?? 0 }, include,
      });
      await this.audit.record({
        action: 'service_category.created', entityType: 'ServiceCategory', entityId: created.id,
        actorId: actor.id, actorLabel: actor.email, after: { name: created.name, slug }, ...ctx,
      }, tx);
      return created;
    }), ...TAKEN);
    return toDto(row);
  }

  async update(id: string, dto: UpdateCategoryDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<CategoryDto> {
    const existing = await this.prisma.serviceCategory.findUnique({ where: { id } });
    if (!existing) throw new AppException(HttpStatus.NOT_FOUND, 'CATEGORY_NOT_FOUND', 'Category not found');
    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      const updated = await tx.serviceCategory.update({
        where: { id }, include,
        data: {
          ...(dto.name !== undefined ? { name: dto.name } : {}),
          ...(dto.slug !== undefined ? { slug: dto.slug } : {}),
          ...(dto.description !== undefined ? { description: dto.description } : {}),
          ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
          ...(dto.isActive !== undefined ? { isActive: dto.isActive } : {}),
        },
      });
      await this.audit.record({
        action: 'service_category.updated', entityType: 'ServiceCategory', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { name: existing.name, slug: existing.slug, isActive: existing.isActive, sortOrder: existing.sortOrder },
        after: { name: updated.name, slug: updated.slug, isActive: updated.isActive, sortOrder: updated.sortOrder }, ...ctx,
      }, tx);
      return updated;
    }), ...TAKEN);
    return toDto(row);
  }

  /** Only empty categories can be deleted; otherwise deactivate it. */
  async remove(id: string, actor: AuthenticatedUser, ctx: RequestContext): Promise<void> {
    const existing = await this.prisma.serviceCategory.findUnique({ where: { id }, include });
    if (!existing) throw new AppException(HttpStatus.NOT_FOUND, 'CATEGORY_NOT_FOUND', 'Category not found');
    if (existing._count.services > 0) {
      throw new AppException(HttpStatus.CONFLICT, 'CATEGORY_HAS_SERVICES', 'This category still has services. Move them or deactivate the category instead.');
    }
    await this.prisma.$transaction(async (tx) => {
      await tx.serviceCategory.delete({ where: { id } });
      await this.audit.record({
        action: 'service_category.deleted', entityType: 'ServiceCategory', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { name: existing.name, slug: existing.slug }, ...ctx,
      }, tx);
    });
  }
}
