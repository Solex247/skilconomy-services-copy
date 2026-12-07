import { Module } from '@nestjs/common';
import { ContentAdminService } from './content-admin.service.js';
import { ContentAdminController, LabsPublicController, MediaAdminController, MediaPublicController } from './content.controllers.js';
import { LabsPublicService } from './labs-public.service.js';
import { MediaService } from './media.service.js';

@Module({
  controllers: [ContentAdminController, MediaAdminController, MediaPublicController, LabsPublicController],
  providers: [ContentAdminService, MediaService, LabsPublicService],
})
export class ContentModule {}
