import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CleanText } from '../../common/transformers/text.transformers.js';
import { ApplicationStatus } from '../../generated/prisma/enums.js';

export class ApplicationListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: ApplicationStatus }) @IsOptional() @IsEnum(ApplicationStatus) status?: ApplicationStatus;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() cohortId?: string;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() programmeId?: string;
  @ApiPropertyOptional({ description: 'Search name, e-mail or reference' })
  @IsOptional() @CleanText() @IsString() @MaxLength(100)
  q?: string;
}

class CohortRefDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() code!: string;
  @ApiProperty() name!: string;
  @ApiProperty() programme!: string;
}

export class ApplicationSummaryDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() reference!: string;
  @ApiProperty() firstName!: string;
  @ApiProperty() lastName!: string;
  @ApiProperty() email!: string;
  @ApiProperty() phone!: string;
  @ApiProperty({ enum: ApplicationStatus }) status!: string;
  @ApiProperty({ type: CohortRefDto }) cohort!: CohortRefDto;
  @ApiProperty() submittedAt!: string;
}

class DecisionDto {
  @ApiProperty({ enum: ['ADMIT', 'REJECT', 'WAITLIST'] }) decision!: string;
  @ApiProperty({ nullable: true }) reason!: string | null;
  @ApiProperty() decidedBy!: string;
  @ApiProperty() decidedAt!: string;
}

export class ApplicationDetailDto extends ApplicationSummaryDto {
  @ApiProperty({ description: 'The applicant\'s answers to the programme form' }) answers!: unknown;
  @ApiProperty({ type: [DecisionDto] }) decisions!: DecisionDto[];
}
