import { ApiProperty } from '@nestjs/swagger';
import { ResourceKind } from '../../generated/prisma/enums.js';

class ProgrammeInfoDto {
  @ApiProperty() name!: string;
  @ApiProperty() summary!: string;
  @ApiProperty({ example: 'ONLINE' }) deliveryMode!: string;
  @ApiProperty({ nullable: true, example: '12 weeks' }) durationLabel!: string | null;
}

class CohortInfoDto {
  @ApiProperty() name!: string;
  @ApiProperty({ example: '2027-JAN' }) code!: string;
}

export class SessionInfoDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() title!: string;
  @ApiProperty({ nullable: true }) description!: string | null;
  @ApiProperty() startsAt!: string;
  @ApiProperty() endsAt!: string;
  @ApiProperty({ nullable: true }) location!: string | null;
  @ApiProperty({ nullable: true, description: 'Link to join an online session' }) joinUrl!: string | null;
}

export class MySessionDto extends SessionInfoDto {
  @ApiProperty() cohort!: string;
  @ApiProperty({ description: 'The session has finished' }) isPast!: boolean;
}

class ScheduleDto {
  @ApiProperty({ type: SessionInfoDto, nullable: true, description: 'The next session that has not finished yet' })
  nextSession!: SessionInfoDto | null;
  @ApiProperty({ example: '2027-01-18' }) startDate!: string;
  @ApiProperty({ nullable: true, example: '2027-04-12' }) endDate!: string | null;
  @ApiProperty({ nullable: true, example: '12 weeks' }) durationLabel!: string | null;
  @ApiProperty({ example: 'ONLINE' }) deliveryMode!: string;
  @ApiProperty({ description: 'True once the start date has arrived' }) hasStarted!: boolean;
}

class PaidInfoDto {
  @ApiProperty({ example: 'ORD-2027-K7M2QX' }) orderReference!: string;
  @ApiProperty({ example: 'VERIFIED' }) status!: string;
  @ApiProperty({ example: '300000.00' }) amount!: string;
  @ApiProperty() currency!: string;
  @ApiProperty({ nullable: true }) paidAt!: string | null;
}

export class EnrollmentCardDto {
  @ApiProperty({ format: 'uuid' }) enrollmentId!: string;
  @ApiProperty({ enum: ['ACTIVE', 'COMPLETED'] }) status!: string;
  @ApiProperty() enrolledAt!: string;
  @ApiProperty({ type: ProgrammeInfoDto }) programme!: ProgrammeInfoDto;
  @ApiProperty({ type: CohortInfoDto }) cohort!: CohortInfoDto;
  @ApiProperty({ type: ScheduleDto }) schedule!: ScheduleDto;
  @ApiProperty({ type: PaidInfoDto }) payment!: PaidInfoDto;
}

export class PendingPaymentDto {
  @ApiProperty() reference!: string;
  @ApiProperty({ enum: ['PENDING_PAYMENT', 'EXPIRED'] }) status!: string;
  @ApiProperty({ nullable: true }) dueAt!: string | null;
  @ApiProperty() cohort!: string;
  @ApiProperty() paymentStatus!: string;
}

export class AnnouncementDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() title!: string;
  @ApiProperty() body!: string;
  @ApiProperty() publishedAt!: string;
}

export class DashboardDto {
  @ApiProperty({ type: [EnrollmentCardDto], description: 'Empty until Finance verifies the first payment' })
  enrollments!: EnrollmentCardDto[];
  @ApiProperty({ type: [PendingPaymentDto], description: 'Admitted but not yet paid: send the student to the payment page' })
  pendingPayments!: PendingPaymentDto[];
  @ApiProperty({ type: [AnnouncementDto], description: 'The 5 newest. Use /me/announcements for all.' })
  announcements!: AnnouncementDto[];
  @ApiProperty() resourceCount!: number;
}

export class ResourceDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() title!: string;
  @ApiProperty({ nullable: true }) description!: string | null;
  @ApiProperty({ enum: ResourceKind }) kind!: string;
  @ApiProperty({ nullable: true, description: 'LINK resources: the address to open' }) linkUrl!: string | null;
  @ApiProperty({ nullable: true, description: 'FILE resources: download with GET /me/resources/:id/file' }) fileName!: string | null;
  @ApiProperty({ nullable: true }) sizeBytes!: number | null;
  @ApiProperty({ nullable: true }) mimeType!: string | null;
  @ApiProperty() publishedAt!: string;
}
