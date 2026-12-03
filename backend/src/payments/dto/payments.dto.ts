import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Max, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { CleanMultiline, CleanText } from '../../common/transformers/text.transformers.js';
import { OrderStatus, PaymentProofStatus, PaymentStatus } from '../../generated/prisma/enums.js';

/** Multipart text fields sent together with the `file` part. */
export class SubmitProofDto {
  @ApiPropertyOptional({ description: 'Name on the sending account', maxLength: 120 })
  @IsOptional() @CleanText() @IsString() @MaxLength(120)
  payerName?: string;

  @ApiPropertyOptional({ description: 'Reference or narration you used on the transfer', maxLength: 120 })
  @IsOptional() @CleanText() @IsString() @MaxLength(120)
  transferReference?: string;

  @ApiPropertyOptional({ format: 'date', example: '2027-01-05', description: 'Date of the transfer (not in the future)' })
  @IsOptional() @IsDateString({ strict: true })
  transferDate?: string;

  @ApiPropertyOptional({ maxLength: 500 })
  @IsOptional() @CleanMultiline() @IsString() @MaxLength(500)
  note?: string;
}

export class BankDetailsDto {
  @ApiProperty() bankName!: string;
  @ApiProperty() accountName!: string;
  @ApiProperty() accountNumber!: string;
  @ApiProperty({ nullable: true }) sortCode!: string | null;
}

export class ProofSummaryDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ enum: PaymentProofStatus }) status!: string;
  @ApiProperty() fileName!: string;
  @ApiProperty() submittedAt!: string;
  @ApiProperty({ nullable: true }) note!: string | null;
  @ApiProperty({ nullable: true, description: 'Why Finance rejected it, so you can send a better proof' }) rejectionReason!: string | null;
}

export class MyPaymentDto {
  @ApiProperty({ enum: PaymentStatus }) status!: string;
  @ApiProperty({ type: [ProofSummaryDto], description: 'Newest first' }) proofs!: ProofSummaryDto[];
  @ApiProperty({ description: 'True when you can upload a proof right now' }) canSubmitProof!: boolean;
  @ApiProperty({ description: 'Uploads left for this order' }) attemptsRemaining!: number;
}

export class MyOrderDto {
  @ApiProperty({ example: 'ORD-2027-K7M2QX', description: 'Use this as your transfer narration' }) reference!: string;
  @ApiProperty({ enum: OrderStatus }) status!: string;
  @ApiProperty({ example: '300000.00' }) amount!: string;
  @ApiProperty({ example: 'NGN' }) currency!: string;
  @ApiProperty({ nullable: true, description: 'Pay before this time or the offer lapses' }) dueAt!: string | null;
  @ApiProperty() programme!: string;
  @ApiProperty() cohort!: string;
  @ApiProperty({ example: '2027-01-18' }) cohortStartDate!: string;
  @ApiProperty({ type: MyPaymentDto }) payment!: MyPaymentDto;
  @ApiProperty({ type: BankDetailsDto, nullable: true, description: 'Only while the order is waiting for payment' })
  bankDetails!: BankDetailsDto | null;
}

// ── staff (Finance) ──

export class PaymentListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: PaymentStatus }) @IsOptional() @IsEnum(PaymentStatus) status?: PaymentStatus;
  @ApiPropertyOptional({ format: 'uuid' }) @IsOptional() @IsUUID() cohortId?: string;
  @ApiPropertyOptional({ description: 'Search order reference, name or e-mail' })
  @IsOptional() @CleanText() @IsString() @MaxLength(100)
  q?: string;
}

export class StaffProofDto extends ProofSummaryDto {
  @ApiProperty() mimeType!: string;
  @ApiProperty() sizeBytes!: number;
  @ApiProperty({ nullable: true }) reviewedAt!: string | null;
}

export class PaymentSummaryDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty({ format: 'uuid' }) orderId!: string;
  @ApiProperty() orderReference!: string;
  @ApiProperty({ enum: PaymentStatus }) status!: string;
  @ApiProperty({ example: '300000.00' }) amount!: string;
  @ApiProperty() currency!: string;
  @ApiProperty() studentName!: string;
  @ApiProperty() studentEmail!: string;
  @ApiProperty() cohort!: string;
  @ApiProperty({ enum: OrderStatus }) orderStatus!: string;
  @ApiProperty({ nullable: true }) dueAt!: string | null;
  @ApiProperty({ nullable: true, description: 'When the latest proof arrived (oldest first is the Finance queue)' }) lastProofAt!: string | null;
}

export class PaymentDetailDto extends PaymentSummaryDto {
  @ApiProperty({ nullable: true }) payerName!: string | null;
  @ApiProperty({ nullable: true }) transferReference!: string | null;
  @ApiProperty({ nullable: true, example: '2027-01-05' }) transferDate!: string | null;
  @ApiProperty({ type: [StaffProofDto] }) proofs!: StaffProofDto[];
}

// ── Finance and Admissions decisions ──

export class VerifyPaymentDto {
  @ApiPropertyOptional({ description: 'Internal note for the audit trail', maxLength: 500 })
  @IsOptional() @CleanMultiline() @IsString() @MaxLength(500)
  note?: string;
}

export class RejectPaymentDto {
  @ApiProperty({
    description: 'Shown to the student so they can send a better proof (e.g. "Amount does not match", "Receipt is unreadable")',
    maxLength: 1000,
  })
  @CleanMultiline() @IsString() @IsNotEmpty() @MaxLength(1000)
  reason!: string;
}

export class ExtendOrderDto {
  @ApiProperty({ minimum: 1, maximum: 30, description: 'New deadline = now + this many days' })
  @Type(() => Number) @IsInt() @Min(1) @Max(30)
  days!: number;

  @ApiProperty({ maxLength: 500, description: 'Why the deadline is being extended or the offer reopened (audited)' })
  @CleanMultiline() @IsString() @IsNotEmpty() @MaxLength(500)
  reason!: string;
}

export class ExtendedOrderDto {
  @ApiProperty() reference!: string;
  @ApiProperty({ enum: OrderStatus }) status!: string;
  @ApiProperty() dueAt!: string;
}
