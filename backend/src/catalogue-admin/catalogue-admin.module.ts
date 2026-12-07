import { Module } from '@nestjs/common';
import { CategoriesAdminService } from './categories-admin.service.js';
import {
  CategoriesAdminController, CohortsAdminController, ProgrammesAdminController, ServicesAdminController,
} from './catalogue-admin.controllers.js';
import { CohortsAdminService } from './cohorts-admin.service.js';
import { ProgrammesAdminService } from './programmes-admin.service.js';
import { ServicesAdminService } from './services-admin.service.js';

@Module({
  controllers: [CategoriesAdminController, ServicesAdminController, ProgrammesAdminController, CohortsAdminController],
  providers: [CategoriesAdminService, ServicesAdminService, ProgrammesAdminService, CohortsAdminService],
})
export class CatalogueAdminModule {}
