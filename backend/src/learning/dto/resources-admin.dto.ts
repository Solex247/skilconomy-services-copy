import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, IsUrl, Max, MaxLength, Min } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CleanMultiline, CleanText } from '../../common/transformers/text.transformers.js';
import { PublishStatus, ResourceKind } from '../../generated/prisma/enums.js';

const HTTPS_ONLY = { protocols: ['https'], require_protocol: true, require_tld: true };
/** HTML forms send empty fields as "". */
const EmptyToUndefined = () => Transform(({ value }: { value: unknown }) => (value === '' ? undefined : value));

/** Multipart fields; the `file` part is required for FILE resources. */
export class CreateResourceDto {
  @ApiProperty({ format: 'uuid' }) @IsUUID() programmeId!: string;

  @ApiPropertyOptional({ format: 'uuid', description: 'Leave empty to share with every cohort of the programme' })
  @EmptyToUndefined() @IsOptional() @IsUUID()
  cohortId?: string;

  @ApiProperty({ maxLength: 200 }) @CleanText() @IsString() @IsNotEmpty() @MaxLength(200) title!: string;

  @ApiPropertyOptional({ maxLength: 1000 }) @EmptyToUndefined() @IsOptional() @CleanMultiline() @IsString() @MaxLength(1000) description?: string;

  @ApiProperty({ enum: ResourceKind, description: 'FILE needs the `file` part; LINK needs `linkUrl` (use links for videos)' })
  @IsEnum(ResourceKind)
  kind!: ResourceKind;

  @ApiPropertyOptional({ example: 'https://youtu.be/abc123', description: 'LINK only; https only' })
  @EmptyToUndefined() @IsOptional() @IsUrl(HTTPS_ONLY) @MaxLength(500)
  linkUrl?: string;

  @ApiPropertyOptional({ default: 0, description: 'Lower numbers first' })
  @EmptyToUndefined() @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(10_000)
  sortOrder?: number;

  @ApiPropertyOptional({ enum: [PublishStatus.DRAFT, PublishStatus.PUBLISHED], default: PublishStatus.DRAFT })
  @EmptyToUndefined() @IsOptional() @IsEnum([PublishStatus.DRAFT, PublishStatus.PUBLISHED])
  status?: PublishStatus;
}

/** Metadata only. To replace a file, delete the resource and upload a new one. Send null to clear cohortId or description. */
export class UpdateResourceDto {
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(200) title?: string;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @CleanMultiline() @IsString() @MaxLength(1000) description?: string | null;
  @ApiPropertyOptional({ nullable: true, format: 'uuid' }) @IsOptional() @IsUUID() cohortId?: string | null;
  @ApiPropertyOptional({ description: 'LINK resources only' }) @IsOptional() @IsUrl(HTTPS_ONLY) @MaxLength(500) linkUrl?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) @Max(10_000) sortOrder?: number;
  @ApiPropertyOptional({ enum: PublishStatus }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
}

export class ResourceListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() programmeId?: string;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() cohortId?: string;
  @ApiPropertyOptional({ enum: PublishStatus }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional({ description: 'Search the title' }) @IsOptional() @CleanText() @IsString() @MaxLength(100) q?: string;
}

export class ResourceAdminDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) programmeId!: string;
  @ApiProperty({ nullable: true, format: 'uuid' }) cohortId!: string | null;
  @ApiProperty() title!: string;
  @ApiProperty({ nullable: true }) description!: string | null;
  @ApiProperty({ enum: ResourceKind }) kind!: string;
  @ApiProperty({ nullable: true }) linkUrl!: string | null;
  @ApiProperty({ nullable: true }) fileName!: string | null;
  @ApiProperty({ nullable: true }) sizeBytes!: number | null;
  @ApiProperty({ enum: PublishStatus }) status!: string;
  @ApiProperty() sortOrder!: number;
  @ApiProperty({ nullable: true }) publishedAt!: string | null;
  @ApiProperty() createdAt!: string;
}
