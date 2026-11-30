import { Module } from '@nestjs/common';
import { ApplicationsStaffController } from './applications-staff.controller.js';
import { ApplicationsStaffService } from './applications-staff.service.js';
import { ApplicationsService } from './applications.service.js';
import { ProgrammesService } from './programmes.service.js';
import { TrainingController } from './training.controller.js';

@Module({
  controllers: [TrainingController, ApplicationsStaffController],
  providers: [ProgrammesService, ApplicationsService, ApplicationsStaffService],
})
export class TrainingModule {}
