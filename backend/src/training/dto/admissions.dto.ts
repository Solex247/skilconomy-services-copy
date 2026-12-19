import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { CleanMultiline } from '../../common/transformers/text.transformers.js';
import { DecisionType } from '../../generated/prisma/enums.js';

export class DecideApplicationDto {
  @ApiProperty({ enum: DecisionType }) @IsEnum(DecisionType) decision!: DecisionType;

  @ApiPropertyOptional({
    description: 'Required when rejecting. Kept for staff only; it is never e-mailed to the applicant.',
    maxLength: 2000,
  })
  @IsOptional() @CleanMultiline() @IsString() @MaxLength(2000)
  reason?: string;
}
