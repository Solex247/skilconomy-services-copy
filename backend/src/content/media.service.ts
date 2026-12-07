import { randomUUID } from 'node:crypto';
import { HttpStatus, Injectable, Logger, StreamableFile } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { Paginated } from '../common/dto/paginated.js';
import type { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { FilePurpose, FileStatus, FileVisibility } from '../generated/prisma/enums.js';
import type { FileObject } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { detectImageFile, IMAGE_MAX_BYTES, safeFileName, sha256 } from '../storage/file-validation.js';
import { StorageService } from '../storage/storage.service.js';
import type { CoverImageDto, MediaDto, UploadMediaDto } from './dto/content.dto.js';

export interface UploadedImage {
  buffer: Buffer;
  originalname: string;
  size: number;
}

/** Public URL of a website image. The API streams it; the bucket itself stays private. */
export const mediaUrl = (id: string): string => `/api/v1/media/${id}`;

export const toCoverImage = (file: Pick<FileObject, 'id' | 'altText' | 'status' | 'visibility' | 'purpose'> | null | undefined): CoverImageDto | null =>
  file && file.status === FileStatus.READY && file.visibility === FileVisibility.PUBLIC && file.purpose === FilePurpose.MEDIA
    ? { id: file.id, url: mediaUrl(file.id), altText: file.altText }
    : null;

const toDto = (f: FileObject): MediaDto => ({
  id: f.id, url: mediaUrl(f.id), altText: f.altText, mimeType: f.mimeType, sizeBytes: f.sizeBytes, createdAt: f.createdAt.toISOString(),
});

@Injectable()
export class MediaService {
  private readonly logger = new Logger(MediaService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: StorageService,
    private readonly audit: AuditService,
  ) {}

  async upload(dto: UploadMediaDto, file: UploadedImage | undefined, actor: AuthenticatedUser, ctx: RequestContext): Promise<MediaDto> {
    if (!file?.buffer?.length) throw new ValidationException([{ field: 'file', messages: ['an image file is required'] }]);
    if (file.size > IMAGE_MAX_BYTES) throw new AppException(HttpStatus.PAYLOAD_TOO_LARGE, 'PAYLOAD_TOO_LARGE', 'The image is larger than 5 MB');
    const detected = detectImageFile(file.buffer);
    if (!detected) throw new ValidationException([{ field: 'file', messages: ['allowed images: JPEG, PNG or WebP'] }]);

    const storageKey = `media/${new Date().getUTCFullYear()}/${randomUUID()}.${detected.extension}`;
    await this.storage.put(storageKey, file.buffer, detected.mimeType);
    try {
      const row = await this.prisma.$transaction(async (tx) => {
        const created = await tx.fileObject.create({
          data: {
            storageKey, originalName: safeFileName(file.originalname, detected.extension, 'image'), mimeType: detected.mimeType,
            sizeBytes: file.size, checksumSha256: sha256(file.buffer), purpose: FilePurpose.MEDIA, visibility: FileVisibility.PUBLIC,
            status: FileStatus.READY, altText: dto.altText ?? null, uploadedById: actor.id, confirmedAt: new Date(),
          },
        });
        await this.audit.record({
          action: 'media.uploaded', entityType: 'FileObject', entityId: created.id, actorId: actor.id, actorLabel: actor.email,
          after: { mimeType: created.mimeType, sizeBytes: created.sizeBytes }, ...ctx,
        }, tx);
        return created;
      });
      return toDto(row);
    } catch (error) {
      await this.storage.delete(storageKey).catch((e: unknown) => this.logger.warn(`Could not remove orphan file ${storageKey}: ${String(e)}`));
      throw error;
    }
  }

  async list(query: PaginationQueryDto): Promise<Paginated<MediaDto>> {
    const where = { purpose: FilePurpose.MEDIA, status: FileStatus.READY };
    const [rows, total] = await Promise.all([
      this.prisma.fileObject.findMany({ where, orderBy: { createdAt: 'desc' }, skip: query.skip, take: query.limit }),
      this.prisma.fileObject.count({ where }),
    ]);
    return Paginated.of(rows.map(toDto), total, query.page, query.limit);
  }

  /** Anyone may fetch a published website image by id. Anything else (proofs, course files) is a 404. */
  async open(id: string): Promise<{ stream: StreamableFile; mimeType: string }> {
    const file = await this.prisma.fileObject.findFirst({
      where: { id, purpose: FilePurpose.MEDIA, visibility: FileVisibility.PUBLIC, status: FileStatus.READY },
    });
    if (!file) throw new AppException(HttpStatus.NOT_FOUND, 'MEDIA_NOT_FOUND', 'Image not found');
    let source;
    try {
      source = await this.storage.getStream(file.storageKey);
    } catch {
      throw new AppException(HttpStatus.NOT_FOUND, 'MEDIA_NOT_FOUND', 'Image not found');
    }
    return { stream: new StreamableFile(source), mimeType: file.mimeType };
  }
}
