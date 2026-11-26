import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEmail, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { CleanMultiline, CleanText, NormalizeEmail } from '../../common/transformers/text.transformers.js';

const PHONE = /^[+0-9()\-.\s]{7,25}$/;

class BaseIntakeDto {
  @ApiProperty({ example: 'Ada Obi' })
  @CleanText() @IsString() @MinLength(2) @MaxLength(100)
  name!: string;

  @ApiProperty({ example: 'ada@example.com' })
  @NormalizeEmail() @IsEmail() @MaxLength(254)
  email!: string;

  @ApiPropertyOptional({ example: '+234 801 234 5678' })
  @IsOptional() @CleanText() @Matches(PHONE, { message: 'phone must be a valid phone number' })
  phone?: string;

  @ApiPropertyOptional()
  @IsOptional() @CleanText() @IsString() @MaxLength(150)
  company?: string;

  @ApiPropertyOptional({ example: 'website-design', description: 'Slug of the service the visitor is asking about' })
  @IsOptional() @IsString() @Matches(/^[a-z0-9-]+$/) @MaxLength(120)
  serviceSlug?: string;

  @ApiPropertyOptional({
    description: 'Spam trap. Must stay empty: render it as a hidden input that real visitors never fill.',
  })
  @IsOptional() @IsString() @MaxLength(200)
  website?: string;
}

export class CreateServiceEnquiryDto extends BaseIntakeDto {
  @ApiProperty({ description: 'What the visitor needs', minLength: 10, maxLength: 3000 })
  @CleanMultiline() @IsString() @MinLength(10) @MaxLength(3000)
  message!: string;
}

export class CreateConsultationRequestDto extends BaseIntakeDto {
  @ApiPropertyOptional({ example: 'Planning a mobile app' })
  @IsOptional() @CleanText() @IsString() @MaxLength(200)
  topic?: string;

  @ApiPropertyOptional({ maxLength: 3000 })
  @IsOptional() @CleanMultiline() @IsString() @MaxLength(3000)
  message?: string;

  @ApiPropertyOptional({ example: '2026-12-03T10:00:00.000Z', description: 'Preferred time, ISO 8601, must be in the future' })
  @IsOptional() @IsDateString()
  preferredAt?: string;

  @ApiPropertyOptional({ example: 'Africa/Lagos', description: 'IANA time zone of the visitor' })
  @IsOptional() @IsString() @MaxLength(64)
  timezone?: string;
}

export class IntakeResultDto {
  @ApiProperty({ format: 'uuid', description: 'Reference to quote when contacting Skilconomy' }) reference!: string;
  @ApiProperty() message!: string;
}
