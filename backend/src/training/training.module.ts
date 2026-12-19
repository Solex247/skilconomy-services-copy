import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { AdmissionsController } from './admissions.controller.js';
import { AdmissionsService } from './admissions.service.js';
import { ApplicationsStaffController } from './applications-staff.controller.js';
import { ApplicationsStaffService } from './applications-staff.service.js';
import { ApplicationsService } from './applications.service.js';
import { ProgrammesService } from './programmes.service.js';
import { TrainingController } from './training.controller.js';

@Module({
  imports: [AuthModule],
  controllers: [TrainingController, ApplicationsStaffController, AdmissionsController],
  providers: [ProgrammesService, ApplicationsService, ApplicationsStaffService, AdmissionsService],
})
export class TrainingModule {}
