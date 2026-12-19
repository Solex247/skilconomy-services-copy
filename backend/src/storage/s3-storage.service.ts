import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import type { Readable } from 'node:stream';
import { Injectable } from '@nestjs/common';
import { StorageService } from './storage.service.js';

/** The only part of S3Client we use; lets tests pass a fake. */
export interface S3Like {
  send(command: unknown): Promise<unknown>;
}

export interface S3StorageOptions {
  endpoint: string;
  region: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
}

/**
 * Private objects in an S3-compatible bucket (Cloudflare R2 recommended). The bucket must NOT be public:
 * files are only ever served through our authenticated endpoints, which stream them from here.
 */
@Injectable()
export class S3StorageService extends StorageService {
  constructor(
    private readonly bucket: string,
    private readonly client: S3Like,
  ) {
    super();
  }

  static fromOptions(options: S3StorageOptions): S3StorageService {
    const client = new S3Client({
      endpoint: options.endpoint,
      region: options.region,
      forcePathStyle: true,
      credentials: { accessKeyId: options.accessKeyId, secretAccessKey: options.secretAccessKey },
    });
    return new S3StorageService(options.bucket, client);
  }

  private assertKey(key: string): void {
    // Keys come from our own code; refuse anything odd rather than let it reach the bucket.
    if (!key || key.startsWith('/') || key.split('/').includes('..')) throw new Error('Invalid storage key');
  }

  async put(key: string, data: Buffer, contentType: string): Promise<void> {
    this.assertKey(key);
    await this.client.send(new PutObjectCommand({ Bucket: this.bucket, Key: key, Body: data, ContentType: contentType, ContentLength: data.length }));
  }

  async getStream(key: string): Promise<Readable> {
    this.assertKey(key);
    const result = (await this.client.send(new GetObjectCommand({ Bucket: this.bucket, Key: key }))) as { Body?: unknown };
    if (!result.Body) throw new Error(`Storage object has no body: ${key}`);
    return result.Body as Readable; // in Node the SDK returns a Readable
  }

  async delete(key: string): Promise<void> {
    this.assertKey(key);
    await this.client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key })); // deleting a missing key succeeds
  }
}
