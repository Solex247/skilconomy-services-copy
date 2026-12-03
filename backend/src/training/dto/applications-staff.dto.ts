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

class OrderSummaryDto {
  @ApiProperty({ example: 'ORD-2027-9HT4WD' }) reference!: string;
  @ApiProperty({ example: '250000.00' }) amount!: string;
  @ApiProperty() currency!: string;
  @ApiProperty({ enum: ['PENDING_PAYMENT', 'PAID', 'CANCELLED', 'EXPIRED'] }) status!: string;
  @ApiProperty({ nullable: true }) dueAt!: string | null;
}

export class ApplicationDetailDto extends ApplicationSummaryDto {
  @ApiProperty({ type: OrderSummaryDto, nullable: true, description: 'Created when the applicant is admitted' })
  order!: OrderSummaryDto | null;
  @ApiProperty({ description: 'The applicant\'s answers to the programme form' }) answers!: unknown;
  @ApiProperty({ type: [DecisionDto] }) decisions!: DecisionDto[];
}
