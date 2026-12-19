import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvironmentVariables } from '../config/env.validation.js';
import { LocalStorageService } from './local-storage.service.js';
import { S3StorageService } from './s3-storage.service.js';
import { StorageService } from './storage.service.js';

export function createStorage(config: ConfigService<EnvironmentVariables, true>): StorageService {
  if (config.get('STORAGE_DRIVER', { infer: true }) === 's3') {
    return S3StorageService.fromOptions({
      endpoint: config.get('S3_ENDPOINT', { infer: true })!,
      region: config.get('S3_REGION', { infer: true }),
      bucket: config.get('S3_BUCKET', { infer: true })!,
      accessKeyId: config.get('S3_ACCESS_KEY_ID', { infer: true })!,
      secretAccessKey: config.get('S3_SECRET_ACCESS_KEY', { infer: true })!,
    });
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('STORAGE_DRIVER=local is not allowed in production (the disk is wiped on deploy). Set STORAGE_DRIVER=s3.');
  }
  return new LocalStorageService(config);
}

@Global()
@Module({
  providers: [{ provide: StorageService, inject: [ConfigService], useFactory: createStorage }],
  exports: [StorageService],
})
export class StorageModule {}
