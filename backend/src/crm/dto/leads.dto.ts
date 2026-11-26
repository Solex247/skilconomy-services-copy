import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CleanMultiline, CleanText } from '../../common/transformers/text.transformers.js';
import { ConsultationStatus, LeadSource, LeadStatus } from '../../generated/prisma/enums.js';

export class LeadListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: LeadStatus }) @IsOptional() @IsEnum(LeadStatus) status?: LeadStatus;
  @ApiPropertyOptional({ enum: LeadSource }) @IsOptional() @IsEnum(LeadSource) source?: LeadSource;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() assignedToId?: string;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() serviceId?: string;
  @ApiPropertyOptional({ description: 'Search name, e-mail or company' })
  @IsOptional() @CleanText() @IsString() @MaxLength(100)
  q?: string;
}

export class UpdateLeadDto {
  @ApiPropertyOptional({ enum: LeadStatus }) @IsOptional() @IsEnum(LeadStatus) status?: LeadStatus;

  @ApiPropertyOptional({ format: 'uuid', nullable: true, description: 'Active staff user; null unassigns' })
  @IsOptional() @IsUUID()
  assignedToId?: string | null;

  @ApiPropertyOptional({ description: 'Staff-only notes; replaces the existing notes', maxLength: 10000 })
  @IsOptional() @CleanMultiline() @IsString() @MaxLength(10_000)
  internalNotes?: string;
}

export class UpdateConsultationDto {
  @ApiPropertyOptional({ enum: ConsultationStatus }) @IsOptional() @IsEnum(ConsultationStatus) status?: ConsultationStatus;
  @ApiPropertyOptional({ example: '2026-12-03T10:00:00.000Z' }) @IsOptional() @IsDateString() scheduledAt?: string;
  @ApiPropertyOptional({ example: 'Africa/Lagos' }) @IsOptional() @IsString() @MaxLength(64) timezone?: string;
  @ApiPropertyOptional({ maxLength: 5000 }) @IsOptional() @CleanMultiline() @IsString() @MaxLength(5000) notes?: string;
}

class ServiceRefDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() slug!: string;
}

class AssigneeDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() firstName!: string;
  @ApiProperty() lastName!: string;
}

export class ConsultationDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ nullable: true }) topic!: string | null;
  @ApiProperty({ enum: ConsultationStatus }) status!: string;
  @ApiProperty({ nullable: true }) preferredAt!: string | null;
  @ApiProperty({ nullable: true }) scheduledAt!: string | null;
  @ApiProperty({ nullable: true }) timezone!: string | null;
  @ApiProperty({ nullable: true }) notes!: string | null;
  @ApiProperty() createdAt!: string;
}

export class LeadSummaryDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() email!: string;
  @ApiProperty({ nullable: true }) phone!: string | null;
  @ApiProperty({ nullable: true }) company!: string | null;
  @ApiProperty({ enum: LeadSource }) source!: string;
  @ApiProperty({ enum: LeadStatus }) status!: string;
  @ApiProperty({ type: ServiceRefDto, nullable: true }) service!: ServiceRefDto | null;
  @ApiProperty({ type: AssigneeDto, nullable: true }) assignedTo!: AssigneeDto | null;
  @ApiProperty() createdAt!: string;
  @ApiProperty() updatedAt!: string;
}

export class LeadDetailDto extends LeadSummaryDto {
  @ApiProperty() message!: string;
  @ApiProperty({ nullable: true }) internalNotes!: string | null;
  @ApiProperty({ type: [ConsultationDto] }) consultations!: ConsultationDto[];
}
