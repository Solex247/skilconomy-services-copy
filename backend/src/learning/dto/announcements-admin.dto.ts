import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsISO8601, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CleanMultiline, CleanText } from '../../common/transformers/text.transformers.js';
import { PublishStatus } from '../../generated/prisma/enums.js';

export class CreateAnnouncementDto {
  @ApiProperty({ maxLength: 200 }) @CleanText() @IsString() @IsNotEmpty() @MaxLength(200) title!: string;
  @ApiProperty({ maxLength: 10000 }) @CleanMultiline() @IsString() @IsNotEmpty() @MaxLength(10_000) body!: string;

  @ApiPropertyOptional({ format: 'uuid', description: 'Audience: one programme. With neither programmeId nor cohortId, every enrolled student sees it.' })
  @IsOptional() @IsUUID() programmeId?: string;

  @ApiPropertyOptional({ format: 'uuid', description: 'Audience: one cohort (its programme is filled in for you)' })
  @IsOptional() @IsUUID() cohortId?: string;

  @ApiPropertyOptional({ enum: [PublishStatus.DRAFT, PublishStatus.PUBLISHED], default: PublishStatus.DRAFT })
  @IsOptional() @IsEnum([PublishStatus.DRAFT, PublishStatus.PUBLISHED]) status?: PublishStatus;

  @ApiPropertyOptional({ description: 'With status PUBLISHED: when it goes live (default now). A future time schedules it.', example: '2027-01-15T08:00:00+01:00' })
  @IsOptional() @IsISO8601({ strict: true }) publishAt?: string;

  @ApiPropertyOptional({ description: 'Hidden from students after this time' })
  @IsOptional() @IsISO8601({ strict: true }) expiresAt?: string;
}

/** Send null for programmeId, cohortId or expiresAt to clear it (widens the audience / removes the expiry). */
export class UpdateAnnouncementDto {
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(200) title?: string;
  @ApiPropertyOptional() @IsOptional() @CleanMultiline() @IsString() @IsNotEmpty() @MaxLength(10_000) body?: string;
  @ApiPropertyOptional({ nullable: true, format: 'uuid' }) @IsOptional() @IsUUID() programmeId?: string | null;
  @ApiPropertyOptional({ nullable: true, format: 'uuid' }) @IsOptional() @IsUUID() cohortId?: string | null;
  @ApiPropertyOptional({ enum: PublishStatus }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional() @IsOptional() @IsISO8601({ strict: true }) publishAt?: string;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @IsISO8601({ strict: true }) expiresAt?: string | null;
}

export class AnnouncementListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: PublishStatus }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() programmeId?: string;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() cohortId?: string;
}

export class AnnouncementAdminDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() title!: string;
  @ApiProperty() body!: string;
  @ApiProperty({ nullable: true, format: 'uuid' }) programmeId!: string | null;
  @ApiProperty({ nullable: true, format: 'uuid' }) cohortId!: string | null;
  @ApiProperty({ enum: PublishStatus }) status!: string;
  @ApiProperty({ nullable: true }) publishedAt!: string | null;
  @ApiProperty({ nullable: true }) expiresAt!: string | null;
  @ApiProperty({ description: 'Published, already live and not expired: students can see it now' }) isLive!: boolean;
  @ApiProperty() createdAt!: string;
}
