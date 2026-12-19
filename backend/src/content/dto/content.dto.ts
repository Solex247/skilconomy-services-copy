import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsOptional, IsString, IsUUID, Matches, MaxLength, IsEnum } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CleanMultiline, CleanText } from '../../common/transformers/text.transformers.js';
import { SLUG_PATTERN } from '../../common/utils/slug.js';
import { PublishStatus } from '../../generated/prisma/enums.js';
import { INSIGHT_KINDS, PROJECT_STAGES } from '../content-fields.js';

const SLUG_RULE = { message: 'slug may only contain lowercase letters, digits and single hyphens' };
const FIELDS_HELP =
  'PROJECT: { stage (COMING_SOON | IN_RESEARCH | LIVE | COMPLETED), tags?, links? [{label, url (https)}], highlights? }. ' +
  'INSIGHT: { kind (ARTICLE | RESEARCH_NOTE | MEDIA_COVERAGE), tags?, projectSlug?, readingMinutes?, source? {name, url (https)} (required for MEDIA_COVERAGE) }. PAGE: none.';

export class CreateContentDto {
  @ApiProperty({ enum: ['PROJECT', 'INSIGHT', 'PAGE'] }) @IsIn(['PROJECT', 'INSIGHT', 'PAGE']) type!: 'PROJECT' | 'INSIGHT' | 'PAGE';
  @ApiProperty({ example: 'Smart Invoice Assistant', maxLength: 150 }) @CleanText() @IsString() @IsNotEmpty() @MaxLength(150) title!: string;
  @ApiPropertyOptional({ description: 'Generated from the title when omitted. Unique within the type.' }) @IsOptional() @IsString() @MaxLength(80) @Matches(SLUG_PATTERN, SLUG_RULE) slug?: string;
  @ApiPropertyOptional({ maxLength: 300 }) @IsOptional() @CleanText() @IsString() @MaxLength(300) summary?: string;
  @ApiPropertyOptional({ description: 'Markdown. HTML tags are removed on save.', maxLength: 50000 }) @IsOptional() @CleanMultiline() @IsString() @MaxLength(50000) body?: string;
  @ApiPropertyOptional({ description: FIELDS_HELP, type: 'object', additionalProperties: true }) @IsOptional() fields?: unknown;
  @ApiPropertyOptional({ format: 'uuid', description: 'An id from POST /staff/media' }) @IsOptional() @IsUUID() coverImageId?: string;
  @ApiPropertyOptional({ enum: PublishStatus, default: 'DRAFT' }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional({ maxLength: 70 }) @IsOptional() @CleanText() @IsString() @MaxLength(70) seoTitle?: string;
  @ApiPropertyOptional({ maxLength: 170 }) @IsOptional() @CleanText() @IsString() @MaxLength(170) seoDescription?: string;
}

/** The type cannot change. Send null to clear summary, body, coverImageId, seoTitle or seoDescription. */
export class UpdateContentDto {
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(150) title?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) @Matches(SLUG_PATTERN, SLUG_RULE) slug?: string;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @CleanText() @IsString() @MaxLength(300) summary?: string | null;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @CleanMultiline() @IsString() @MaxLength(50000) body?: string | null;
  @ApiPropertyOptional({ description: `Replaces all fields. ${FIELDS_HELP}`, type: 'object', additionalProperties: true }) @IsOptional() fields?: unknown;
  @ApiPropertyOptional({ format: 'uuid', nullable: true }) @IsOptional() @IsUUID() coverImageId?: string | null;
  @ApiPropertyOptional({ enum: PublishStatus, description: 'PUBLISHED = public, DRAFT = private, ARCHIVED = hidden' }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @CleanText() @IsString() @MaxLength(70) seoTitle?: string | null;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @CleanText() @IsString() @MaxLength(170) seoDescription?: string | null;
}

export class ContentListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: ['PROJECT', 'INSIGHT', 'PAGE'] }) @IsOptional() @IsIn(['PROJECT', 'INSIGHT', 'PAGE']) type?: 'PROJECT' | 'INSIGHT' | 'PAGE';
  @ApiPropertyOptional({ enum: PublishStatus }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional({ description: 'Searches the title' }) @IsOptional() @CleanText() @IsString() @MaxLength(100) q?: string;
}

export class CoverImageDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: '/api/v1/media/0194...', description: 'Public, cacheable image URL' }) url!: string;
  @ApiProperty({ nullable: true }) altText!: string | null;
}

export class ContentAdminDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ enum: ['PROJECT', 'INSIGHT', 'PAGE', 'LABS_ENTRY'] }) type!: string;
  @ApiProperty() slug!: string;
  @ApiProperty() title!: string;
  @ApiProperty({ nullable: true }) summary!: string | null;
  @ApiProperty({ nullable: true }) body!: string | null;
  @ApiProperty({ nullable: true, type: 'object', additionalProperties: true }) fields!: unknown;
  @ApiProperty({ type: CoverImageDto, nullable: true }) coverImage!: CoverImageDto | null;
  @ApiProperty({ enum: PublishStatus }) status!: PublishStatus;
  @ApiProperty({ nullable: true }) publishedAt!: string | null;
  @ApiProperty({ nullable: true }) seoTitle!: string | null;
  @ApiProperty({ nullable: true }) seoDescription!: string | null;
  @ApiProperty() updatedAt!: string;
}

// ───────── Media ─────────

export class UploadMediaDto {
  @ApiPropertyOptional({ maxLength: 200, description: 'Describes the image for screen readers. Strongly recommended.' })
  @IsOptional() @CleanText() @IsString() @MaxLength(200) altText?: string;
}

export class MediaDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: '/api/v1/media/0194...' }) url!: string;
  @ApiProperty({ nullable: true }) altText!: string | null;
  @ApiProperty({ example: 'image/webp' }) mimeType!: string;
  @ApiProperty() sizeBytes!: number;
  @ApiProperty() createdAt!: string;
}

// ───────── Public Labs ─────────

export class LabsListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: PROJECT_STAGES, description: 'Projects only' }) @IsOptional() @IsIn([...PROJECT_STAGES]) stage?: string;
  @ApiPropertyOptional({ enum: INSIGHT_KINDS, description: 'Insights only' }) @IsOptional() @IsIn([...INSIGHT_KINDS]) kind?: string;
  @ApiPropertyOptional({ example: 'ai-tools' }) @IsOptional() @IsString() @MaxLength(30) tag?: string;
  @ApiPropertyOptional({ description: 'Insights only: slug of the project they belong to' }) @IsOptional() @IsString() @MaxLength(80) project?: string;
}

export class SeoDto {
  @ApiProperty({ nullable: true }) title!: string | null;
  @ApiProperty({ nullable: true }) description!: string | null;
}

export class LinkDto {
  @ApiProperty() label!: string;
  @ApiProperty() url!: string;
}

export class SourceDto {
  @ApiProperty() name!: string;
  @ApiProperty() url!: string;
}

export class InsightSummaryDto {
  @ApiProperty() slug!: string;
  @ApiProperty() title!: string;
  @ApiProperty({ nullable: true }) summary!: string | null;
  @ApiProperty({ enum: INSIGHT_KINDS }) kind!: string;
  @ApiProperty({ type: [String] }) tags!: string[];
  @ApiProperty({ nullable: true }) projectSlug!: string | null;
  @ApiProperty({ nullable: true }) readingMinutes!: number | null;
  @ApiProperty({ type: SourceDto, nullable: true }) source!: SourceDto | null;
  @ApiProperty({ type: CoverImageDto, nullable: true }) coverImage!: CoverImageDto | null;
  @ApiProperty({ nullable: true }) publishedAt!: string | null;
}

export class InsightDetailDto extends InsightSummaryDto {
  @ApiProperty({ nullable: true, description: 'Markdown' }) body!: string | null;
  @ApiProperty({ type: SeoDto }) seo!: SeoDto;
  @ApiProperty({ nullable: true, description: 'The published project this insight belongs to' }) project!: { slug: string; title: string } | null;
}

export class ProjectSummaryDto {
  @ApiProperty() slug!: string;
  @ApiProperty() title!: string;
  @ApiProperty({ nullable: true }) summary!: string | null;
  @ApiProperty({ enum: PROJECT_STAGES }) stage!: string;
  @ApiProperty({ type: [String] }) tags!: string[];
  @ApiProperty({ type: CoverImageDto, nullable: true }) coverImage!: CoverImageDto | null;
  @ApiProperty({ nullable: true }) publishedAt!: string | null;
}

export class ProjectDetailDto extends ProjectSummaryDto {
  @ApiProperty({ nullable: true, description: 'Markdown' }) body!: string | null;
  @ApiProperty({ type: [LinkDto] }) links!: LinkDto[];
  @ApiProperty({ type: [String] }) highlights!: string[];
  @ApiProperty({ type: SeoDto }) seo!: SeoDto;
  @ApiProperty({ type: [InsightSummaryDto], description: 'Published insights and media coverage about this project, newest first' }) insights!: InsightSummaryDto[];
}

export class PageDto {
  @ApiProperty() slug!: string;
  @ApiProperty() title!: string;
  @ApiProperty({ nullable: true }) summary!: string | null;
  @ApiProperty({ nullable: true, description: 'Markdown' }) body!: string | null;
  @ApiProperty({ type: CoverImageDto, nullable: true }) coverImage!: CoverImageDto | null;
  @ApiProperty({ type: SeoDto }) seo!: SeoDto;
}
