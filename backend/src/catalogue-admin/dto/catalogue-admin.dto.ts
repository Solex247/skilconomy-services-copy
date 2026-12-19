import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayMaxSize, IsArray, IsBoolean, IsEnum, IsInt, IsISO8601, IsNotEmpty, IsOptional, IsString, IsUUID, Matches, Max, MaxLength, Min,
} from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CleanMultiline, CleanText } from '../../common/transformers/text.transformers.js';
import { SLUG_PATTERN } from '../../common/utils/slug.js';
import { CohortStatus, DeliveryMode, PricingModel, PublishStatus } from '../../generated/prisma/enums.js';

const SLUG = { pattern: SLUG_PATTERN, message: 'slug may only contain lowercase letters, digits and single hyphens' };
const MONEY = /^\d{1,10}(\.\d{1,2})?$/;
const MONEY_MSG = 'must be a non-negative amount with at most 2 decimals, sent as a string, e.g. "150000.00"';
const Upper = () => Transform(({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim().toUpperCase() : value));

// ───────── Service categories ─────────

export class CreateCategoryDto {
  @ApiProperty({ example: 'Web & Mobile', maxLength: 100 }) @CleanText() @IsString() @IsNotEmpty() @MaxLength(100) name!: string;
  @ApiPropertyOptional({ description: 'Generated from the name when omitted' }) @IsOptional() @IsString() @MaxLength(80) @Matches(SLUG.pattern, { message: SLUG.message }) slug?: string;
  @ApiPropertyOptional({ maxLength: 1000 }) @IsOptional() @CleanMultiline() @IsString() @MaxLength(1000) description?: string;
  @ApiPropertyOptional({ default: 0 }) @IsOptional() @IsInt() @Min(0) @Max(10000) sortOrder?: number;
}

export class UpdateCategoryDto {
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(100) name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) @Matches(SLUG.pattern, { message: SLUG.message }) slug?: string;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @CleanMultiline() @IsString() @MaxLength(1000) description?: string | null;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) @Max(10000) sortOrder?: number;
  @ApiPropertyOptional({ description: 'Inactive categories are hidden from the public catalogue' }) @IsOptional() @IsBoolean() isActive?: boolean;
}

export class CategoryDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() slug!: string;
  @ApiProperty({ nullable: true }) description!: string | null;
  @ApiProperty() sortOrder!: number;
  @ApiProperty() isActive!: boolean;
  @ApiProperty() serviceCount!: number;
}

// ───────── Services ─────────

export class CreateServiceDto {
  @ApiProperty({ format: 'uuid' }) @IsUUID() categoryId!: string;
  @ApiProperty({ example: 'Custom Web Application', maxLength: 150 }) @CleanText() @IsString() @IsNotEmpty() @MaxLength(150) name!: string;
  @ApiPropertyOptional({ description: 'Generated from the name when omitted' }) @IsOptional() @IsString() @MaxLength(80) @Matches(SLUG.pattern, { message: SLUG.message }) slug?: string;
  @ApiProperty({ maxLength: 300, description: 'One or two sentences for the catalogue card' }) @CleanText() @IsString() @IsNotEmpty() @MaxLength(300) summary!: string;
  @ApiProperty({ maxLength: 20000 }) @CleanMultiline() @IsString() @IsNotEmpty() @MaxLength(20000) description!: string;
  @ApiProperty({ enum: PricingModel, description: 'FIXED and STARTING_FROM need priceAmount; CONTACT_FOR_QUOTE must not have one' }) @IsEnum(PricingModel) pricingModel!: PricingModel;
  @ApiPropertyOptional({ example: '150000.00' }) @IsOptional() @IsString() @Matches(MONEY, { message: MONEY_MSG }) priceAmount?: string;
  @ApiPropertyOptional({ default: 'NGN' }) @IsOptional() @Upper() @IsString() @Matches(/^[A-Z]{3}$/) currency?: string;
  @ApiPropertyOptional({ enum: PublishStatus, default: 'DRAFT' }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional({ default: 0 }) @IsOptional() @IsInt() @Min(0) @Max(10000) sortOrder?: number;
  @ApiPropertyOptional({ type: [String], description: 'Bullet points shown on the service page (max 12)' })
  @IsOptional() @IsArray() @ArrayMaxSize(12) @CleanTextEach() @IsString({ each: true }) @IsNotEmpty({ each: true }) @MaxLength(160, { each: true }) highlights?: string[];
}

function CleanTextEach() {
  return Transform(({ value }: { value: unknown }) => (Array.isArray(value) ? value.map((v) => (typeof v === 'string' ? v.replace(/[\u0000-\u001F\u007F]/g, '').normalize('NFC').trim() : v)) : value));
}

export class UpdateServiceDto {
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() categoryId?: string;
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(150) name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) @Matches(SLUG.pattern, { message: SLUG.message }) slug?: string;
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(300) summary?: string;
  @ApiPropertyOptional() @IsOptional() @CleanMultiline() @IsString() @IsNotEmpty() @MaxLength(20000) description?: string;
  @ApiPropertyOptional({ enum: PricingModel }) @IsOptional() @IsEnum(PricingModel) pricingModel?: PricingModel;
  @ApiPropertyOptional({ nullable: true, example: '150000.00' }) @IsOptional() @IsString() @Matches(MONEY, { message: MONEY_MSG }) priceAmount?: string | null;
  @ApiPropertyOptional() @IsOptional() @Upper() @IsString() @Matches(/^[A-Z]{3}$/) currency?: string;
  @ApiPropertyOptional({ enum: PublishStatus, description: 'PUBLISHED makes it visible on the website; ARCHIVED hides it' }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) @Max(10000) sortOrder?: number;
  @ApiPropertyOptional({ type: [String], nullable: true }) @IsOptional() @IsArray() @ArrayMaxSize(12) @CleanTextEach() @IsString({ each: true }) @IsNotEmpty({ each: true }) @MaxLength(160, { each: true }) highlights?: string[] | null;
  @ApiPropertyOptional({ description: 'Recorded in the price history when the price or pricing model changes' }) @IsOptional() @CleanText() @IsString() @MaxLength(300) priceChangeReason?: string;
}

export class ServiceListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: PublishStatus }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() categoryId?: string;
  @ApiPropertyOptional({ description: 'Searches name and summary' }) @IsOptional() @CleanText() @IsString() @MaxLength(100) q?: string;
}

export class ServiceAdminDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) categoryId!: string;
  @ApiProperty() categoryName!: string;
  @ApiProperty() name!: string;
  @ApiProperty() slug!: string;
  @ApiProperty() summary!: string;
  @ApiProperty() description!: string;
  @ApiProperty({ enum: PricingModel }) pricingModel!: PricingModel;
  @ApiProperty({ nullable: true, example: '150000.00' }) priceAmount!: string | null;
  @ApiProperty() currency!: string;
  @ApiProperty({ enum: PublishStatus }) status!: PublishStatus;
  @ApiProperty() sortOrder!: number;
  @ApiProperty({ type: [String] }) highlights!: string[];
  @ApiProperty({ nullable: true }) publishedAt!: string | null;
  @ApiProperty() updatedAt!: string;
}

export class PriceHistoryDto {
  @ApiProperty({ enum: PricingModel }) pricingModel!: PricingModel;
  @ApiProperty({ nullable: true }) priceAmount!: string | null;
  @ApiProperty() currency!: string;
  @ApiProperty() effectiveFrom!: string;
  @ApiProperty({ nullable: true }) reason!: string | null;
  @ApiProperty({ nullable: true }) changedBy!: string | null;
}

// ───────── Programmes ─────────

export class CreateProgrammeDto {
  @ApiProperty({ example: 'Full-Stack Web Development', maxLength: 150 }) @CleanText() @IsString() @IsNotEmpty() @MaxLength(150) name!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) @Matches(SLUG.pattern, { message: SLUG.message }) slug?: string;
  @ApiProperty({ maxLength: 300 }) @CleanText() @IsString() @IsNotEmpty() @MaxLength(300) summary!: string;
  @ApiProperty({ maxLength: 20000 }) @CleanMultiline() @IsString() @IsNotEmpty() @MaxLength(20000) description!: string;
  @ApiProperty({ enum: DeliveryMode }) @IsEnum(DeliveryMode) deliveryMode!: DeliveryMode;
  @ApiPropertyOptional({ example: '12 weeks', maxLength: 60 }) @IsOptional() @CleanText() @IsString() @MaxLength(60) durationLabel?: string;
  @ApiProperty({ example: '150000.00' }) @IsString() @Matches(MONEY, { message: MONEY_MSG }) feeAmount!: string;
  @ApiPropertyOptional({ default: 'NGN' }) @IsOptional() @Upper() @IsString() @Matches(/^[A-Z]{3}$/) currency?: string;
  @ApiPropertyOptional({ enum: PublishStatus, default: 'DRAFT' }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional({ description: 'Application form: { "fields": [{ "key", "label", "type", "required?", "options?", "maxLength?", "min?", "max?" }] }. Types: text, textarea, select, number, boolean, email, phone.' })
  @IsOptional() applicationSchema?: unknown;
  @ApiPropertyOptional({ default: 0 }) @IsOptional() @IsInt() @Min(0) @Max(10000) sortOrder?: number;
}

export class UpdateProgrammeDto {
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(150) name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(80) @Matches(SLUG.pattern, { message: SLUG.message }) slug?: string;
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(300) summary?: string;
  @ApiPropertyOptional() @IsOptional() @CleanMultiline() @IsString() @IsNotEmpty() @MaxLength(20000) description?: string;
  @ApiPropertyOptional({ enum: DeliveryMode }) @IsOptional() @IsEnum(DeliveryMode) deliveryMode?: DeliveryMode;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @CleanText() @IsString() @MaxLength(60) durationLabel?: string | null;
  @ApiPropertyOptional({ description: 'Applies to new orders only; existing orders keep the amount they were created with.' }) @IsOptional() @IsString() @Matches(MONEY, { message: MONEY_MSG }) feeAmount?: string;
  @ApiPropertyOptional() @IsOptional() @Upper() @IsString() @Matches(/^[A-Z]{3}$/) currency?: string;
  @ApiPropertyOptional({ enum: PublishStatus }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() applicationSchema?: unknown;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) @Max(10000) sortOrder?: number;
}

export class ProgrammeListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: PublishStatus }) @IsOptional() @IsEnum(PublishStatus) status?: PublishStatus;
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @MaxLength(100) q?: string;
}

export class ProgrammeAdminDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() slug!: string;
  @ApiProperty() summary!: string;
  @ApiProperty() description!: string;
  @ApiProperty({ enum: DeliveryMode }) deliveryMode!: DeliveryMode;
  @ApiProperty({ nullable: true }) durationLabel!: string | null;
  @ApiProperty({ example: '150000.00' }) feeAmount!: string;
  @ApiProperty() currency!: string;
  @ApiProperty({ enum: PublishStatus }) status!: PublishStatus;
  @ApiProperty({ nullable: true, type: 'object', additionalProperties: true }) applicationSchema!: unknown;
  @ApiProperty() sortOrder!: number;
  @ApiProperty() cohortCount!: number;
  @ApiProperty({ nullable: true }) publishedAt!: string | null;
  @ApiProperty() updatedAt!: string;
}

// ───────── Cohorts ─────────

const CODE = /^[A-Z0-9][A-Z0-9-]{1,29}$/;
const DAY = { strict: true } as const;

export class CreateCohortDto {
  @ApiProperty({ format: 'uuid' }) @IsUUID() programmeId!: string;
  @ApiProperty({ example: '2027-JAN', description: 'Unique within the programme' }) @Upper() @IsString() @Matches(CODE, { message: 'code must be 2-30 characters: A-Z, 0-9 and hyphens' }) code!: string;
  @ApiProperty({ example: 'January 2027 Cohort', maxLength: 150 }) @CleanText() @IsString() @IsNotEmpty() @MaxLength(150) name!: string;
  @ApiProperty({ example: '2027-01-18', description: 'Date only' }) @IsISO8601(DAY) startDate!: string;
  @ApiPropertyOptional({ example: '2027-04-09' }) @IsOptional() @IsISO8601(DAY) endDate?: string;
  @ApiPropertyOptional({ example: '2026-12-01T00:00:00+01:00' }) @IsOptional() @IsISO8601(DAY) applicationOpensAt?: string;
  @ApiPropertyOptional({ example: '2027-01-10T23:59:00+01:00' }) @IsOptional() @IsISO8601(DAY) applicationClosesAt?: string;
  @ApiProperty({ minimum: 1, maximum: 10000 }) @IsInt() @Min(1) @Max(10000) capacity!: number;
  @ApiPropertyOptional({ example: '120000.00', description: 'Overrides the programme fee for this cohort' }) @IsOptional() @IsString() @Matches(MONEY, { message: MONEY_MSG }) feeAmount?: string;
  @ApiPropertyOptional({ enum: CohortStatus, default: 'DRAFT' }) @IsOptional() @IsEnum(CohortStatus) status?: CohortStatus;
  @ApiPropertyOptional({ default: true }) @IsOptional() @IsBoolean() waitlistEnabled?: boolean;
}

export class UpdateCohortDto {
  @ApiPropertyOptional() @IsOptional() @Upper() @IsString() @Matches(CODE, { message: 'code must be 2-30 characters: A-Z, 0-9 and hyphens' }) code?: string;
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(150) name?: string;
  @ApiPropertyOptional() @IsOptional() @IsISO8601(DAY) startDate?: string;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @IsISO8601(DAY) endDate?: string | null;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @IsISO8601(DAY) applicationOpensAt?: string | null;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @IsISO8601(DAY) applicationClosesAt?: string | null;
  @ApiPropertyOptional({ description: 'Cannot be lower than the seats already taken' }) @IsOptional() @IsInt() @Min(1) @Max(10000) capacity?: number;
  @ApiPropertyOptional({ nullable: true, description: 'null removes the override, so the programme fee applies' }) @IsOptional() @IsString() @Matches(MONEY, { message: MONEY_MSG }) feeAmount?: string | null;
  @ApiPropertyOptional({ enum: CohortStatus, description: 'OPEN needs a published programme. COMPLETED and CANCELLED are final.' }) @IsOptional() @IsEnum(CohortStatus) status?: CohortStatus;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() waitlistEnabled?: boolean;
}

export class CohortListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() programmeId?: string;
  @ApiPropertyOptional({ enum: CohortStatus }) @IsOptional() @IsEnum(CohortStatus) status?: CohortStatus;
}

export class CohortAdminDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) programmeId!: string;
  @ApiProperty() programmeName!: string;
  @ApiProperty() code!: string;
  @ApiProperty() name!: string;
  @ApiProperty({ example: '2027-01-18' }) startDate!: string;
  @ApiProperty({ nullable: true }) endDate!: string | null;
  @ApiProperty({ nullable: true }) applicationOpensAt!: string | null;
  @ApiProperty({ nullable: true }) applicationClosesAt!: string | null;
  @ApiProperty() capacity!: number;
  @ApiProperty() seatsTaken!: number;
  @ApiProperty({ nullable: true, example: '120000.00' }) feeAmount!: string | null;
  @ApiProperty({ example: '150000.00', description: 'The fee applicants are charged: the cohort override, else the programme fee' }) effectiveFee!: string;
  @ApiProperty({ enum: CohortStatus }) status!: CohortStatus;
  @ApiProperty() waitlistEnabled!: boolean;
  @ApiProperty({ enum: ['OPEN', 'WAITLIST', 'CLOSED'], description: 'What visitors currently see' }) admissionStatus!: string;
  @ApiProperty() applicationCount!: number;
  @ApiProperty() updatedAt!: string;
}

