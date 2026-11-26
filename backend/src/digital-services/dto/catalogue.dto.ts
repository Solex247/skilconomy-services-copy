import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, Matches, MaxLength } from 'class-validator';
import { CleanText } from '../../common/transformers/text.transformers.js';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';

export class ServiceCategoryDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() name!: string;
  @ApiProperty({ example: 'web-development' }) slug!: string;
  @ApiProperty({ nullable: true }) description!: string | null;
}

export class ServicePriceDto {
  @ApiProperty({ enum: ['FIXED', 'STARTING_FROM', 'CONTACT_FOR_QUOTE'], description: 'The pricing state to display' })
  model!: string;
  @ApiProperty({ nullable: true, example: '150000.00', description: 'Decimal string; null when model is CONTACT_FOR_QUOTE' })
  amount!: string | null;
  @ApiProperty({ example: 'NGN' }) currency!: string;
}

class CategoryRefDto {
  @ApiProperty() name!: string;
  @ApiProperty() slug!: string;
}

export class ServiceSummaryDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() slug!: string;
  @ApiProperty() summary!: string;
  @ApiProperty({ type: CategoryRefDto }) category!: CategoryRefDto;
  @ApiProperty({ type: ServicePriceDto }) price!: ServicePriceDto;
}

export class ServiceDetailDto extends ServiceSummaryDto {
  @ApiProperty({ description: 'Full description (plain text / markdown, never raw HTML)' }) description!: string;
  @ApiProperty({
    nullable: true,
    description: 'Structured bullet points such as deliverables and availability, as authored by staff',
  })
  highlights!: unknown;
  @ApiProperty({ nullable: true }) publishedAt!: string | null;
}

export class ListServicesQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'web-development', description: 'Filter by category slug' })
  @IsOptional()
  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  @MaxLength(100)
  categorySlug?: string;

  @ApiPropertyOptional({ description: 'Search in name and summary' })
  @IsOptional()
  @CleanText()
  @IsString()
  @MaxLength(100)
  q?: string;
}
