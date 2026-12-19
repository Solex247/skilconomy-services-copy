import { Module } from '@nestjs/common';
import { PaymentsModule } from '../payments/payments.module.js';
import { StudentDashboardController } from './student-dashboard.controller.js';
import { StudentDashboardService } from './student-dashboard.service.js';

@Module({
  imports: [PaymentsModule],
  controllers: [StudentDashboardController],
  providers: [StudentDashboardService],
})
export class StudentModule {}
