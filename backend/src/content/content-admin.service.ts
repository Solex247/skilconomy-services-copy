import { HttpStatus, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { slugFor, uniqueGuard } from '../catalogue-admin/unique.js';
import { Paginated } from '../common/dto/paginated.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { Prisma } from '../generated/prisma/client.js';
import { ContentType, FilePurpose, FileStatus, FileVisibility, PublishStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { ContentKind } from './content-fields.js';
import { normalizeFields, sanitizeBody } from './content-fields.js';
import type { ContentAdminDto, ContentListQueryDto, CreateContentDto, UpdateContentDto } from './dto/content.dto.js';
import { toCoverImage } from './media.service.js';

const include = { coverImage: { select: { id: true, altText: true, status: true, visibility: true, purpose: true } } } as const;
type Row = Prisma.ContentGetPayload<{ include: typeof include }>;

export const toContentAdminDto = (r: Row): ContentAdminDto => ({
  id: r.id, type: r.type, slug: r.slug, title: r.title, summary: r.summary, body: r.body, fields: r.fields ?? null,
  coverImage: toCoverImage(r.coverImage), status: r.status, publishedAt: r.publishedAt?.toISOString() ?? null,
  seoTitle: r.seoTitle, seoDescription: r.seoDescription, updatedAt: r.updatedAt.toISOString(),
});

const SLUG_TAKEN = ['CONTENT_SLUG_TAKEN', 'Something of this type already uses this slug. Send a different slug.'] as const;

@Injectable()
export class ContentAdminService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  async list(query: ContentListQueryDto): Promise<Paginated<ContentAdminDto>> {
    const where: Prisma.ContentWhereInput = {
      ...(query.type ? { type: query.type } : {}),
      ...(query.status ? { status: query.status } : {}),
      ...(query.q ? { title: { contains: query.q, mode: 'insensitive' } } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.content.findMany({ where, include, orderBy: { updatedAt: 'desc' }, skip: query.skip, take: query.limit }),
      this.prisma.content.count({ where }),
    ]);
    return Paginated.of(rows.map(toContentAdminDto), total, query.page, query.limit);
  }

  async get(id: string): Promise<ContentAdminDto> {
    return toContentAdminDto(await this.require(id));
  }

  async create(dto: CreateContentDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<ContentAdminDto> {
    const fields = await this.checkFields(dto.type, dto.fields);
    if (dto.coverImageId) await this.checkCover(dto.coverImageId);
    const slug = slugFor(dto.slug, dto.title);
    const status = dto.status ?? PublishStatus.DRAFT;

    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      const created = await tx.content.create({
        include,
        data: {
          type: dto.type as ContentType, slug, title: dto.title, summary: dto.summary ?? null,
          body: dto.body ? sanitizeBody(dto.body) : null,
          fields: fields === null ? Prisma.JsonNull : (fields as Prisma.InputJsonValue),
          coverImageId: dto.coverImageId ?? null, status, seoTitle: dto.seoTitle ?? null, seoDescription: dto.seoDescription ?? null,
          authorId: actor.id, publishedAt: status === PublishStatus.PUBLISHED ? new Date() : null,
        },
      });
      await this.audit.record({
        action: 'content.created', entityType: 'Content', entityId: created.id, actorId: actor.id, actorLabel: actor.email,
        after: { type: created.type, slug, status }, ...ctx,
      }, tx);
      return created;
    }), ...SLUG_TAKEN);
    return toContentAdminDto(row);
  }

  async update(id: string, dto: UpdateContentDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<ContentAdminDto> {
    const existing = await this.require(id);
    const type = existing.type as ContentKind;
    const fields = dto.fields !== undefined ? await this.checkFields(type, dto.fields) : undefined;
    if (dto.coverImageId) await this.checkCover(dto.coverImageId);
    if (dto.slug !== undefined && dto.slug !== existing.slug && existing.type === ContentType.PROJECT) {
      const referenced = await this.prisma.content.count({
        where: { type: ContentType.INSIGHT, fields: { path: ['projectSlug'], equals: existing.slug } },
      });
      if (referenced > 0) {
        throw new AppException(HttpStatus.CONFLICT, 'PROJECT_REFERENCED', 'Insights point to this project by its slug. Change their projectSlug first, or keep the slug.', { insights: referenced });
      }
    }
    const status = dto.status ?? existing.status;

    const row = await uniqueGuard(() => this.prisma.$transaction(async (tx) => {
      const updated = await tx.content.update({
        where: { id }, include,
        data: {
          ...(dto.title !== undefined ? { title: dto.title } : {}),
          ...(dto.slug !== undefined ? { slug: dto.slug } : {}),
          ...(dto.summary !== undefined ? { summary: dto.summary } : {}),
          ...(dto.body !== undefined ? { body: dto.body === null ? null : sanitizeBody(dto.body) } : {}),
          ...(fields !== undefined ? { fields: fields === null ? Prisma.JsonNull : (fields as Prisma.InputJsonValue) } : {}),
          ...(dto.coverImageId !== undefined ? { coverImageId: dto.coverImageId } : {}),
          ...(dto.seoTitle !== undefined ? { seoTitle: dto.seoTitle } : {}),
          ...(dto.seoDescription !== undefined ? { seoDescription: dto.seoDescription } : {}),
          status,
          ...(status === PublishStatus.PUBLISHED && !existing.publishedAt ? { publishedAt: new Date() } : {}),
        },
      });
      await this.audit.record({
        action: 'content.updated', entityType: 'Content', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { slug: existing.slug, status: existing.status }, after: { slug: updated.slug, status: updated.status }, ...ctx,
      }, tx);
      return updated;
    }), ...SLUG_TAKEN);
    return toContentAdminDto(row);
  }

  /** Validates the per-type fields, and that an insight's project exists. Returns what to store (null = none). */
  private async checkFields(type: ContentKind, raw: unknown): Promise<Record<string, unknown> | null> {
    const { value, issues } = normalizeFields(type, raw);
    if (issues.length) throw new ValidationException(issues);
    const projectSlug = value?.projectSlug;
    if (typeof projectSlug === 'string') {
      const project = await this.prisma.content.findUnique({ where: { type_slug: { type: ContentType.PROJECT, slug: projectSlug } }, select: { id: true } });
      if (!project) throw new ValidationException([{ field: 'fields', messages: [`projectSlug "${projectSlug}" does not match any project`] }]);
    }
    return value;
  }

  private async checkCover(fileId: string): Promise<void> {
    const file = await this.prisma.fileObject.findFirst({
      where: { id: fileId, purpose: FilePurpose.MEDIA, visibility: FileVisibility.PUBLIC, status: FileStatus.READY }, select: { id: true },
    });
    if (!file) throw new ValidationException([{ field: 'coverImageId', messages: ['Image not found. Upload it with POST /staff/media first.'] }]);
  }

  private async require(id: string): Promise<Row> {
    const row = await this.prisma.content.findUnique({ where: { id }, include });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'CONTENT_NOT_FOUND', 'Content not found');
    return row;
  }
}
