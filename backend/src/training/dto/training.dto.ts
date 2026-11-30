import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsObject, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from 'class-validator';
import { CleanText, NormalizeEmail } from '../../common/transformers/text.transformers.js';

export class FeeDto {
  @ApiProperty({ example: '250000.00' }) amount!: string;
  @ApiProperty({ example: 'NGN' }) currency!: string;
}

export class CohortDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ example: '2027-JAN' }) code!: string;
  @ApiProperty({ example: 'January 2027 Cohort' }) name!: string;
  @ApiProperty({ example: '2027-01-18' }) startDate!: string;
  @ApiProperty({ nullable: true, example: '2027-04-09' }) endDate!: string | null;
  @ApiProperty({ nullable: true }) applicationOpensAt!: string | null;
  @ApiProperty({ nullable: true }) applicationClosesAt!: string | null;
  @ApiProperty({ enum: ['OPEN', 'WAITLIST', 'CLOSED'], description: 'What applicants can do right now' })
  admissionStatus!: string;
  @ApiProperty({ type: FeeDto }) fee!: FeeDto;
}

export class ProgrammeSummaryDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() slug!: string;
  @ApiProperty() summary!: string;
  @ApiProperty({ enum: ['ONLINE', 'ONSITE', 'HYBRID'] }) deliveryMode!: string;
  @ApiProperty({ nullable: true, example: '12 weeks' }) durationLabel!: string | null;
  @ApiProperty({ type: FeeDto }) fee!: FeeDto;
  @ApiProperty({ type: CohortDto, nullable: true, description: 'The cohort to promote: first open one, else the next one' })
  nextCohort!: CohortDto | null;
}

export class ProgrammeDetailDto extends ProgrammeSummaryDto {
  @ApiProperty() description!: string;
  @ApiProperty({ type: [CohortDto] }) cohorts!: CohortDto[];
  @ApiProperty({
    nullable: true,
    description: 'Form definition: { fields: [{ key, label, type, required, options?, maxLength?, min?, max? }] }. Send answers keyed by `key`.',
  })
  applicationForm!: unknown;
}

export class CreateApplicationDto {
  @ApiProperty({ format: 'uuid' }) @IsUUID() cohortId!: string;
  @ApiProperty() @CleanText() @IsString() @MinLength(1) @MaxLength(80) firstName!: string;
  @ApiProperty() @CleanText() @IsString() @MinLength(1) @MaxLength(80) lastName!: string;
  @ApiProperty() @NormalizeEmail() @IsEmail() @MaxLength(254) email!: string;
  @ApiProperty({ example: '+234 801 234 5678' })
  @CleanText() @Matches(/^[+0-9()\-.\s]{7,25}$/, { message: 'phone must be a valid phone number' })
  phone!: string;

  @ApiPropertyOptional({ description: 'Answers to the programme form, keyed by question `key`', type: 'object', additionalProperties: true })
  @IsOptional() @IsObject()
  answers?: Record<string, unknown>;

  @ApiPropertyOptional({ description: 'Spam trap. Keep empty: render as a hidden input.' })
  @IsOptional() @IsString() @MaxLength(200)
  website?: string;
}

export class ApplicationReceiptDto {
  @ApiProperty({ example: 'APP-2027-K7M2QX' }) reference!: string;
  @ApiProperty({ enum: ['SUBMITTED', 'WAITLISTED'] }) status!: string;
  @ApiProperty() message!: string;
}

export class ApplicationStatusRequestDto {
  @ApiProperty({ example: 'APP-2027-K7M2QX' })
  @CleanText() @IsString() @Matches(/^APP-\d{4}-[A-Z0-9]{6}$/, { message: 'reference is not in the expected format' })
  reference!: string;

  @ApiProperty() @NormalizeEmail() @IsEmail() @MaxLength(254) email!: string;
}

export class ApplicationStatusDto {
  @ApiProperty() reference!: string;
  @ApiProperty({ enum: ['SUBMITTED', 'UNDER_REVIEW', 'ADMITTED', 'WAITLISTED', 'REJECTED', 'WITHDRAWN', 'ENROLLED'] })
  status!: string;
  @ApiProperty() programme!: string;
  @ApiProperty() cohort!: string;
  @ApiProperty({ example: '2027-01-18' }) cohortStartDate!: string;
  @ApiProperty() submittedAt!: string;
}
