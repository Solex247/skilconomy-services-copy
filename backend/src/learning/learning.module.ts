import { Module } from '@nestjs/common';
import { AnnouncementsAdminController } from './announcements-admin.controller.js';
import { AnnouncementsAdminService } from './announcements-admin.service.js';
import { ResourcesAdminController } from './resources-admin.controller.js';
import { ResourcesAdminService } from './resources-admin.service.js';
import { SessionsAdminController } from './sessions-admin.controller.js';
import { SessionsAdminService } from './sessions-admin.service.js';

@Module({
  controllers: [SessionsAdminController, ResourcesAdminController, AnnouncementsAdminController],
  providers: [SessionsAdminService, ResourcesAdminService, AnnouncementsAdminService],
})
export class LearningModule {}
