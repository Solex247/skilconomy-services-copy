import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsISO8601, IsNotEmpty, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';
import { CleanMultiline, CleanText } from '../../common/transformers/text.transformers.js';

const HTTPS_ONLY = { protocols: ['https'], require_protocol: true, require_tld: true };

export class CreateSessionDto {
  @ApiProperty({ example: 'Week 1: Introduction to HTML', maxLength: 200 })
  @CleanText() @IsString() @IsNotEmpty() @MaxLength(200)
  title!: string;

  @ApiPropertyOptional({ maxLength: 2000 })
  @IsOptional() @CleanMultiline() @IsString() @MaxLength(2000)
  description?: string;

  @ApiProperty({ example: '2027-01-18T09:00:00+01:00', description: 'ISO 8601 with a time zone offset' })
  @IsISO8601({ strict: true })
  startsAt!: string;

  @ApiProperty({ example: '2027-01-18T11:00:00+01:00' })
  @IsISO8601({ strict: true })
  endsAt!: string;

  @ApiPropertyOptional({ example: 'Online', maxLength: 200 })
  @IsOptional() @CleanText() @IsString() @MaxLength(200)
  location?: string;

  @ApiPropertyOptional({ example: 'https://meet.google.com/abc-defg-hij', description: 'https only; shown to enrolled students' })
  @IsOptional() @IsUrl(HTTPS_ONLY) @MaxLength(500)
  joinUrl?: string;
}

/** Every field optional; send `null` for description, location or joinUrl to clear it. */
export class UpdateSessionDto {
  @ApiPropertyOptional() @IsOptional() @CleanText() @IsString() @IsNotEmpty() @MaxLength(200) title?: string;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @CleanMultiline() @IsString() @MaxLength(2000) description?: string | null;
  @ApiPropertyOptional() @IsOptional() @IsISO8601({ strict: true }) startsAt?: string;
  @ApiPropertyOptional() @IsOptional() @IsISO8601({ strict: true }) endsAt?: string;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @CleanText() @IsString() @MaxLength(200) location?: string | null;
  @ApiPropertyOptional({ nullable: true }) @IsOptional() @IsUrl(HTTPS_ONLY) @MaxLength(500) joinUrl?: string | null;
}

export class SessionDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) cohortId!: string;
  @ApiProperty() title!: string;
  @ApiProperty({ nullable: true }) description!: string | null;
  @ApiProperty() startsAt!: string;
  @ApiProperty() endsAt!: string;
  @ApiProperty({ nullable: true }) location!: string | null;
  @ApiProperty({ nullable: true }) joinUrl!: string | null;
}
