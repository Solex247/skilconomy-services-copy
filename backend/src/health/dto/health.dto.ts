import { ApiProperty } from '@nestjs/swagger';

export class LivenessDto {
  @ApiProperty({ example: 'ok' }) status!: string;
  @ApiProperty({ example: 1234, description: 'Process uptime in seconds' }) uptimeSeconds!: number;
}

export class ReadinessChecksDto {
  @ApiProperty({ example: 'up' }) database!: string;
}

export class ReadinessDto {
  @ApiProperty({ example: 'ok' }) status!: string;
  @ApiProperty({ type: ReadinessChecksDto }) checks!: ReadinessChecksDto;
}
