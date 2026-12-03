import { Body, Controller, HttpCode, HttpStatus, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import {
  ExtendedOrderDto, ExtendOrderDto, PaymentDetailDto, RejectPaymentDto, VerifyPaymentDto,
} from './dto/payments.dto.js';
import { PaymentsReviewService } from './payments-review.service.js';

@ApiTags('Payments (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller()
export class PaymentsReviewController {
  constructor(private readonly review: PaymentsReviewService) {}

  @Post('payments/:id/verify')
  @HttpCode(HttpStatus.OK)
  @Permissions(PERMISSIONS.PAYMENTS_VERIFY)
  @ApiOperation({
    summary: 'Verify a payment and enrol the student',
    description:
      'Only for payments with a submitted proof. In one transaction: payment VERIFIED, order PAID, a seat taken, ' +
      'enrolment created, application ENROLLED, confirmation e-mail queued. 409 COHORT_FULL if no seat is left ' +
      '(nothing changes, so the student can be moved or refunded); 409 INVALID_PAYMENT_STATE if already reviewed.',
  })
  @ApiEnvelopeResponse(PaymentDetailDto)
  verify(
    @Param('id', new ParseUUIDPipe()) id: string, @Body() dto: VerifyPaymentDto,
    @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<PaymentDetailDto> {
    return this.review.verify(id, dto, actor, ctx);
  }

  @Post('payments/:id/reject')
  @HttpCode(HttpStatus.OK)
  @Permissions(PERMISSIONS.PAYMENTS_REJECT)
  @ApiOperation({
    summary: 'Reject a proof with a reason',
    description: 'The reason is shown to the student, who may upload a new proof (up to 3 per order) while the order is open.',
  })
  @ApiEnvelopeResponse(PaymentDetailDto)
  reject(
    @Param('id', new ParseUUIDPipe()) id: string, @Body() dto: RejectPaymentDto,
    @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<PaymentDetailDto> {
    return this.review.reject(id, dto, actor, ctx);
  }

  @Post('orders/:id/extend')
  @HttpCode(HttpStatus.OK)
  @Permissions(PERMISSIONS.ADMISSIONS_DECIDE)
  @ApiOperation({
    summary: 'Extend the payment deadline, or reopen an expired offer',
    description: 'Sets the deadline to now + `days` and the order back to PENDING_PAYMENT. Not allowed for paid or cancelled orders.',
  })
  @ApiEnvelopeResponse(ExtendedOrderDto)
  extend(
    @Param('id', new ParseUUIDPipe()) id: string, @Body() dto: ExtendOrderDto,
    @CurrentUser() actor: AuthenticatedUser, @ReqCtx() ctx: RequestContext,
  ): Promise<ExtendedOrderDto> {
    return this.review.extendOrder(id, dto, actor, ctx);
  }
}
