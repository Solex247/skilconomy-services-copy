import { HttpStatus, Injectable } from '@nestjs/common';
import { Paginated } from '../common/dto/paginated.js';
import { AppException } from '../common/exceptions/app.exception.js';
import type { Prisma } from '../generated/prisma/client.js';
import { ContentType, PublishStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  InsightDetailDto, InsightSummaryDto, LabsListQueryDto, LinkDto, PageDto, ProjectDetailDto, ProjectSummaryDto, SourceDto,
} from './dto/content.dto.js';
import { toCoverImage } from './media.service.js';

const include = { coverImage: { select: { id: true, altText: true, status: true, visibility: true, purpose: true } } } as const;
type Row = Prisma.ContentGetPayload<{ include: typeof include }>;

type Bag = Record<string, unknown>;
const bag = (row: Row): Bag => (typeof row.fields === 'object' && row.fields !== null && !Array.isArray(row.fields) ? (row.fields as Bag) : {});
const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
const published = (type: ContentType): Prisma.ContentWhereInput => ({ type, status: PublishStatus.PUBLISHED });

const projectSummary = (r: Row): ProjectSummaryDto => ({
  slug: r.slug, title: r.title, summary: r.summary, stage: String(bag(r).stage ?? ''), tags: strings(bag(r).tags),
  coverImage: toCoverImage(r.coverImage), publishedAt: r.publishedAt?.toISOString() ?? null,
});

const insightSummary = (r: Row): InsightSummaryDto => {
  const f = bag(r);
  const source = f.source as SourceDto | undefined;
  return {
    slug: r.slug, title: r.title, summary: r.summary, kind: String(f.kind ?? ''), tags: strings(f.tags),
    projectSlug: typeof f.projectSlug === 'string' ? f.projectSlug : null,
    readingMinutes: typeof f.readingMinutes === 'number' ? f.readingMinutes : null,
    source: source ? { name: source.name, url: source.url } : null,
    coverImage: toCoverImage(r.coverImage), publishedAt: r.publishedAt?.toISOString() ?? null,
  };
};

const seo = (r: Row) => ({ title: r.seoTitle ?? r.title, description: r.seoDescription ?? r.summary });

@Injectable()
export class LabsPublicService {
  constructor(private readonly prisma: PrismaService) {}

  async listProjects(query: LabsListQueryDto): Promise<Paginated<ProjectSummaryDto>> {
    const where: Prisma.ContentWhereInput = {
      ...published(ContentType.PROJECT),
      AND: [
        ...(query.stage ? [{ fields: { path: ['stage'], equals: query.stage } }] : []),
        ...(query.tag ? [{ fields: { path: ['tags'], array_contains: [query.tag] } }] : []),
      ],
    };
    const [rows, total] = await Promise.all([
      this.prisma.content.findMany({ where, include, orderBy: { publishedAt: 'desc' }, skip: query.skip, take: query.limit }),
      this.prisma.content.count({ where }),
    ]);
    return Paginated.of(rows.map(projectSummary), total, query.page, query.limit);
  }

  async getProject(slug: string): Promise<ProjectDetailDto> {
    const row = await this.prisma.content.findFirst({ where: { ...published(ContentType.PROJECT), slug }, include });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'PROJECT_NOT_FOUND', 'Project not found');
    const insights = await this.prisma.content.findMany({
      where: { ...published(ContentType.INSIGHT), fields: { path: ['projectSlug'], equals: slug } },
      include, orderBy: { publishedAt: 'desc' }, take: 50,
    });
    const f = bag(row);
    return {
      ...projectSummary(row), body: row.body, links: ((f.links as LinkDto[] | undefined) ?? []).map((l) => ({ label: l.label, url: l.url })),
      highlights: strings(f.highlights), seo: seo(row), insights: insights.map(insightSummary),
    };
  }

  async listInsights(query: LabsListQueryDto): Promise<Paginated<InsightSummaryDto>> {
    const where: Prisma.ContentWhereInput = {
      ...published(ContentType.INSIGHT),
      AND: [
        ...(query.kind ? [{ fields: { path: ['kind'], equals: query.kind } }] : []),
        ...(query.tag ? [{ fields: { path: ['tags'], array_contains: [query.tag] } }] : []),
        ...(query.project ? [{ fields: { path: ['projectSlug'], equals: query.project } }] : []),
      ],
    };
    const [rows, total] = await Promise.all([
      this.prisma.content.findMany({ where, include, orderBy: { publishedAt: 'desc' }, skip: query.skip, take: query.limit }),
      this.prisma.content.count({ where }),
    ]);
    return Paginated.of(rows.map(insightSummary), total, query.page, query.limit);
  }

  async getInsight(slug: string): Promise<InsightDetailDto> {
    const row = await this.prisma.content.findFirst({ where: { ...published(ContentType.INSIGHT), slug }, include });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'INSIGHT_NOT_FOUND', 'Insight not found');
    const summary = insightSummary(row);
    const project = summary.projectSlug
      ? await this.prisma.content.findFirst({ where: { ...published(ContentType.PROJECT), slug: summary.projectSlug }, select: { slug: true, title: true } })
      : null;
    return { ...summary, body: row.body, seo: seo(row), project };
  }

  async getPage(slug: string): Promise<PageDto> {
    const row = await this.prisma.content.findFirst({ where: { ...published(ContentType.PAGE), slug }, include });
    if (!row) throw new AppException(HttpStatus.NOT_FOUND, 'PAGE_NOT_FOUND', 'Page not found');
    return { slug: row.slug, title: row.title, summary: row.summary, body: row.body, coverImage: toCoverImage(row.coverImage), seo: seo(row) };
  }
}
