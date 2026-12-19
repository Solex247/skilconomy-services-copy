import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { Paginated } from '../common/dto/paginated.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { formatMoney } from '../common/transformers/text.transformers.js';
import { Prisma } from '../generated/prisma/client.js';
import { PublishStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { validateApplicationSchema } from './application-schema.js';
import type { CreateProgrammeDto, ProgrammeAdminDto, ProgrammeListQueryDto, UpdateProgrammeDto } from './dto/catalogue-admin.dto.js';
import { slugFor, uniqueGuard } from './unique.js';

const include = { _count: { select: { cohorts: true } } } as const;
type Row = Prisma.ProgrammeGetPayload<{ include: typeof include }>;

export const toProgrammeAdminDto = (r: Row): ProgrammeAdminDto => ({
  id: r.id, name: r.name, slug: r.slug, summary: r.summary, description: r.description, deliveryMode: r.deliveryMode,
  durationLabel: r.durationLabel, feeAmount: formatMoney(r.feeAmount)!, currency: r.currency, status: r.status,
  applicationSchema: r.applicationSchema ?? null, sortOrder: r.sortOrder, cohortCount: r._count.cohorts,
  publishedAt: r.publishedAt?.toISOString() ?? null, updatedAt: r.updatedAt.toISOString(),
});

const SLUG_TAKEN = ['PROGRAMME_SLUG_TAKEN', 'A programme with this slug already exists. Send a different slug.'] as const;

@Injectable()
export class ProgrammesAdminService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  async list(query: ProgrammeListQueryDto): Promise<Paginated<ProgrammeAdminDto>> {
    const where: Prisma.ProgrammeWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.q ? { OR: [{ name: { contains: query.q, mode: 'insensitive' } }, { summary: { contains: query.q, mode: 'insensitive' } }] } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.programme.findMany({ where, include, orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }], skip: query.skip, take: query.limit }),
      this.prisma.programme.count({ where }),
    ]);
    return Paginated.of(rows.map(toProgrammeAdminDto), total, query.page, query.limit);
  }

  async get(id: string): Promise<ProgrammeAdminDto> {
    return toProgrammeAdminDto(await this.require(id));
  }

  async create(dto: CreateProgrammeDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<ProgrammeAdminDto> {
    this.checkSchema(dto.applicationSchema);
    const slug = slugFor(dto.slug, dto.name);
    const status = dto.status ?? PublishStatus.DRAFT;
    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      const created = await tx.programme.create({
        include,
        data: {
          name: dto.name, slug, summary: dto.summary, description: dto.description, deliveryMode: dto.deliveryMode,
          durationLabel: dto.durationLabel ?? null, feeAmount: Number(dto.feeAmount).toFixed(2), currency: dto.currency ?? 'NGN',
          status, sortOrder: dto.sortOrder ?? 0,
          applicationSchema: (dto.applicationSchema ?? undefined) as Prisma.InputJsonValue | undefined,
          publishedAt: status === PublishStatus.PUBLISHED ? new Date() : null,
        },
      });
      await this.audit.record({
        action: 'programme.created', entityType: 'Programme', entityId: created.id, actorId: actor.id, actorLabel: actor.email,
        after: { name: created.name, slug, status, fee: formatMoney(created.feeAmount) }, ...ctx,
      }, tx);
      return created;
    }), ...SLUG_TAKEN);
    return toProgrammeAdminDto(row);
  }

  async update(id: string, dto: UpdateProgrammeDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<ProgrammeAdminDto> {
    const existing = await this.require(id);
    if (dto.applicationSchema !== undefined) this.checkSchema(dto.applicationSchema);
    const status = dto.status ?? existing.status;

    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      const updated = await tx.programme.update({
        where: { id }, include,
        data: {
          ...(dto.name !== undefined ? { name: dto.name } : {}),
          ...(dto.slug !== undefined ? { slug: dto.slug } : {}),
          ...(dto.summary !== undefined ? { summary: dto.summary } : {}),
          ...(dto.description !== undefined ? { description: dto.description } : {}),
          ...(dto.deliveryMode !== undefined ? { deliveryMode: dto.deliveryMode } : {}),
          ...(dto.durationLabel !== undefined ? { durationLabel: dto.durationLabel } : {}),
          ...(dto.feeAmount !== undefined ? { feeAmount: Number(dto.feeAmount).toFixed(2) } : {}),
          ...(dto.currency !== undefined ? { currency: dto.currency } : {}),
          ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
          ...(dto.applicationSchema !== undefined
            ? { applicationSchema: dto.applicationSchema === null ? Prisma.JsonNull : (dto.applicationSchema as Prisma.InputJsonValue) }
            : {}),
          status,
          ...(status === PublishStatus.PUBLISHED && !existing.publishedAt ? { publishedAt: new Date() } : {}),
        },
      });
      await this.audit.record({
        action: 'programme.updated', entityType: 'Programme', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { name: existing.name, status: existing.status, fee: formatMoney(existing.feeAmount) },
        after: { name: updated.name, status: updated.status, fee: formatMoney(updated.feeAmount), formChanged: dto.applicationSchema !== undefined }, ...ctx,
      }, tx);
      return updated;
    }), ...SLUG_TAKEN);
    return toProgrammeAdminDto(row);
  }

  private checkSchema(schema: unknown): void {
    const issues = validateApplicationSchema(schema);
    if (issues.length) throw new ValidationException(issues);
  }

  private async require(id: string): Promise<Row> {
    const row = await this.prisma.programme.findUnique({ where: { id }, include });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'PROGRAMME_NOT_FOUND', 'Programme not found');
    return row;
  }
}
