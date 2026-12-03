import { Module } from '@nestjs/common';
import { OrderExpiryService } from './order-expiry.service.js';
import { PaymentsStaffController } from './payments-staff.controller.js';
import { PaymentsStaffService } from './payments-staff.service.js';
import { StudentPaymentsController } from './student-payments.controller.js';
import { StudentPaymentsService } from './student-payments.service.js';

@Module({
  controllers: [StudentPaymentsController, PaymentsStaffController],
  providers: [StudentPaymentsService, PaymentsStaffService, OrderExpiryService],
  exports: [OrderExpiryService],
})
export class PaymentsModule {}
