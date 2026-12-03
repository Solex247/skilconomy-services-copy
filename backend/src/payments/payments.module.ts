import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { OrderExpiryService } from './order-expiry.service.js';
import { PaymentsReviewController } from './payments-review.controller.js';
import { PaymentsReviewService } from './payments-review.service.js';
import { PaymentsStaffController } from './payments-staff.controller.js';
import { PaymentsStaffService } from './payments-staff.service.js';
import { StudentPaymentsController } from './student-payments.controller.js';
import { StudentPaymentsService } from './student-payments.service.js';

@Module({
  imports: [AuthModule],
  controllers: [StudentPaymentsController, PaymentsStaffController, PaymentsReviewController],
  providers: [StudentPaymentsService, PaymentsStaffService, PaymentsReviewService, OrderExpiryService],
  exports: [OrderExpiryService],
})
export class PaymentsModule {}
