import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/** These classes exist only so Swagger can document the response envelope. */

export class PaginationMetaDto {
  @ApiProperty({ example: 1 }) page!: number;
  @ApiProperty({ example: 20 }) limit!: number;
  @ApiProperty({ example: 57 }) total!: number;
  @ApiProperty({ example: 3 }) totalPages!: number;
  @ApiProperty({ example: true }) hasNext!: boolean;
  @ApiProperty({ example: false }) hasPrev!: boolean;
}

export class ResponseMetaDto {
  @ApiProperty({ example: '5b0d3c2e-8f1a-4c53-9d7e-2a6f0b1c4e88' }) requestId!: string;
  @ApiProperty({ example: '2026-11-16T13:05:00.000Z' }) timestamp!: string;
  @ApiPropertyOptional({ type: PaginationMetaDto }) pagination?: PaginationMetaDto;
}

export class SuccessEnvelopeDto {
  @ApiProperty({ type: Boolean, example: true }) success!: boolean;
  @ApiProperty({ type: ResponseMetaDto }) meta!: ResponseMetaDto;
}

export class ErrorBodyDto {
  @ApiProperty({ example: 'VALIDATION_ERROR' }) code!: string;
  @ApiProperty({ example: 'Request validation failed' }) message!: string;
  @ApiPropertyOptional({ description: 'Structured detail, e.g. per-field validation issues' })
  details?: unknown;
}

export class ErrorMetaDto {
  @ApiProperty({ example: '5b0d3c2e-8f1a-4c53-9d7e-2a6f0b1c4e88' }) requestId!: string;
  @ApiProperty({ example: '2026-11-16T13:05:00.000Z' }) timestamp!: string;
  @ApiProperty({ example: '/api/v1/leads' }) path!: string;
}

export class ErrorEnvelopeDto {
  @ApiProperty({ type: Boolean, example: false }) success!: boolean;
  @ApiProperty({ type: ErrorBodyDto }) error!: ErrorBodyDto;
  @ApiProperty({ type: ErrorMetaDto }) meta!: ErrorMetaDto;
}
