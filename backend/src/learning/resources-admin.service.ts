import { randomUUID } from 'node:crypto';
import { HttpStatus, Injectable, Logger, StreamableFile } from '@nestjs/common';
import { AuditService } from '../audit/audit.service.js';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { Paginated } from '../common/dto/paginated.js';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import type { Prisma } from '../generated/prisma/client.js';
import { FilePurpose, FileStatus, FileVisibility, PublishStatus, ResourceKind } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { detectResourceFile, RESOURCE_MAX_BYTES, safeFileName, sha256 } from '../storage/file-validation.js';
import { StorageService } from '../storage/storage.service.js';
import type { CreateResourceDto, ResourceAdminDto, ResourceListQueryDto, UpdateResourceDto } from './dto/resources-admin.dto.js';

export interface UploadedResource {
  buffer: Buffer;
  originalname: string;
  size: number;
}

const include = { file: { select: { originalName: true, sizeBytes: true } } } satisfies Prisma.ResourceInclude;
type Row = Prisma.ResourceGetPayload<{ include: typeof include }>;

const toDto = (r: Row): ResourceAdminDto => ({
  id: r.id, programmeId: r.programmeId, cohortId: r.cohortId, title: r.title, description: r.description, kind: r.kind,
  linkUrl: r.linkUrl, fileName: r.file?.originalName ?? null, sizeBytes: r.file?.sizeBytes ?? null, status: r.status,
  sortOrder: r.sortOrder, publishedAt: r.publishedAt?.toISOString() ?? null, createdAt: r.createdAt.toISOString(),
});

const invalid = (field: string, message: string) => new ValidationException([{ field, messages: [message] }]);

@Injectable()
export class ResourcesAdminService {
  private readonly logger = new Logger(ResourcesAdminService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly storage: StorageService,
  ) {}

  /** The cohort, when given, must belong to the programme. */
  private async checkScope(programmeId: string, cohortId: string | null | undefined): Promise<void> {
    const programme = await this.prisma.programme.findUnique({ where: { id: programmeId }, select: { id: true } });
    if (!programme) throw new AppException(HttpStatus.NOT_FOUND, 'PROGRAMME_NOT_FOUND', 'Programme not found');
    if (cohortId) {
      const cohort = await this.prisma.cohort.findUnique({ where: { id: cohortId }, select: { programmeId: true } });
      if (!cohort) throw new AppException(HttpStatus.NOT_FOUND, 'COHORT_NOT_FOUND', 'Cohort not found');
      if (cohort.programmeId !== programmeId) throw invalid('cohortId', 'cohortId does not belong to this programme');
    }
  }

  async list(query: ResourceListQueryDto): Promise<Paginated<ResourceAdminDto>> {
    const where: Prisma.ResourceWhereInput = {
      ...(query.programmeId ? { programmeId: query.programmeId } : {}),
      ...(query.cohortId ? { cohortId: query.cohortId } : {}),
      ...(query.status ? { status: query.status } : {}),
      ...(query.q ? { title: { contains: query.q, mode: 'insensitive' } } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.resource.findMany({ where, include, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }], skip: query.skip, take: query.limit }),
      this.prisma.resource.count({ where }),
    ]);
    return Paginated.of(rows.map(toDto), total, query.page, query.limit);
  }

  async create(
    dto: CreateResourceDto, file: UploadedResource | undefined, actor: AuthenticatedUser, ctx: RequestContext,
  ): Promise<ResourceAdminDto> {
    await this.checkScope(dto.programmeId, dto.cohortId);
    const status = dto.status ?? PublishStatus.DRAFT;
    const publishedAt = status === PublishStatus.PUBLISHED ? new Date() : null;

    if (dto.kind === ResourceKind.LINK) {
      if (!dto.linkUrl) throw invalid('linkUrl', 'linkUrl is required for a LINK resource');
      if (file) throw invalid('file', 'a LINK resource cannot have a file');
      const row = await this.prisma.$transaction(async (tx) => {
        const created = await tx.resource.create({
          data: {
            programmeId: dto.programmeId, cohortId: dto.cohortId ?? null, title: dto.title, description: dto.description ?? null,
            kind: ResourceKind.LINK, linkUrl: dto.linkUrl, status, sortOrder: dto.sortOrder ?? 0, publishedAt, createdById: actor.id,
          },
          include,
        });
        await this.auditCreated(tx, created, actor, ctx);
        return created;
      });
      return toDto(row);
    }

    // FILE
    if (dto.linkUrl) throw invalid('linkUrl', 'a FILE resource cannot have a linkUrl');
    if (!file?.buffer?.length) throw invalid('file', 'a file is required for a FILE resource');
    if (file.size > RESOURCE_MAX_BYTES) throw new AppException(HttpStatus.PAYLOAD_TOO_LARGE, 'PAYLOAD_TOO_LARGE', 'The file is larger than 25 MB');
    const detected = detectResourceFile(file.buffer, file.originalname);
    if (!detected) throw invalid('file', 'allowed files: PDF, PNG, JPEG, DOCX, PPTX, XLSX or ZIP. Use a LINK for videos.');

    const storageKey = `resources/${randomUUID()}.${detected.extension}`;
    await this.storage.put(storageKey, file.buffer, detected.mimeType);
    try {
      const row = await this.prisma.$transaction(async (tx) => {
        const fileRecord = await tx.fileObject.create({
          data: {
            storageKey, originalName: safeFileName(file.originalname, detected.extension), mimeType: detected.mimeType,
            sizeBytes: file.size, checksumSha256: sha256(file.buffer), purpose: FilePurpose.STUDENT_RESOURCE,
            visibility: FileVisibility.PRIVATE, status: FileStatus.READY, uploadedById: actor.id, confirmedAt: new Date(),
          },
        });
        const created = await tx.resource.create({
          data: {
            programmeId: dto.programmeId, cohortId: dto.cohortId ?? null, title: dto.title, description: dto.description ?? null,
            kind: ResourceKind.FILE, fileId: fileRecord.id, status, sortOrder: dto.sortOrder ?? 0, publishedAt, createdById: actor.id,
          },
          include,
        });
        await this.auditCreated(tx, created, actor, ctx);
        return created;
      });
      return toDto(row);
    } catch (error) {
      await this.storage.delete(storageKey).catch((e: unknown) => this.logger.warn(`Could not remove orphan file ${storageKey}: ${String(e)}`));
      throw error;
    }
  }

  private auditCreated(tx: Prisma.TransactionClient, r: Row, actor: AuthenticatedUser, ctx: RequestContext) {
    return this.audit.record({
      action: 'resource.created', entityType: 'Resource', entityId: r.id, actorId: actor.id, actorLabel: actor.email,
      after: { title: r.title, kind: r.kind, programmeId: r.programmeId, cohortId: r.cohortId, status: r.status }, ...ctx,
    }, tx);
  }

  async update(id: string, dto: UpdateResourceDto, actor: AuthenticatedUser, ctx: RequestContext): Promise<ResourceAdminDto> {
    const existing = await this.prisma.resource.findUnique({ where: { id }, include });
    if (!existing) throw new AppException(HttpStatus.NOT_FOUND, 'RESOURCE_NOT_FOUND', 'Resource not found');
    if (dto.linkUrl !== undefined && existing.kind !== ResourceKind.LINK) throw invalid('linkUrl', 'only LINK resources have a linkUrl');
    if (dto.cohortId !== undefined) await this.checkScope(existing.programmeId, dto.cohortId);

    const publishing = dto.status === PublishStatus.PUBLISHED && !existing.publishedAt;
    const row = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.resource.update({
        where: { id },
        data: {
          ...(dto.title !== undefined ? { title: dto.title } : {}),
          ...(dto.description !== undefined ? { description: dto.description } : {}),
          ...(dto.cohortId !== undefined ? { cohortId: dto.cohortId } : {}),
          ...(dto.linkUrl !== undefined ? { linkUrl: dto.linkUrl } : {}),
          ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
          ...(dto.status !== undefined ? { status: dto.status } : {}),
          ...(publishing ? { publishedAt: new Date() } : {}),
        },
        include,
      });
      await this.audit.record({
        action: 'resource.updated', entityType: 'Resource', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { title: existing.title, status: existing.status, cohortId: existing.cohortId },
        after: { title: updated.title, status: updated.status, cohortId: updated.cohortId }, ...ctx,
      }, tx);
      return updated;
    });
    return toDto(row);
  }

  async remove(id: string, actor: AuthenticatedUser, ctx: RequestContext): Promise<void> {
    const existing = await this.prisma.resource.findUnique({ where: { id }, include: { file: true } });
    if (!existing) throw new AppException(HttpStatus.NOT_FOUND, 'RESOURCE_NOT_FOUND', 'Resource not found');
    await this.prisma.$transaction(async (tx) => {
      await tx.resource.delete({ where: { id } });
      if (existing.fileId) await tx.fileObject.update({ where: { id: existing.fileId }, data: { status: FileStatus.DELETED } });
      await this.audit.record({
        action: 'resource.deleted', entityType: 'Resource', entityId: id, actorId: actor.id, actorLabel: actor.email,
        before: { title: existing.title, kind: existing.kind, programmeId: existing.programmeId }, ...ctx,
      }, tx);
    });
    if (existing.file) {
      await this.storage.delete(existing.file.storageKey).catch((e: unknown) => this.logger.warn(`Could not remove file ${existing.file!.storageKey}: ${String(e)}`));
    }
  }

  /** Lets staff check what they uploaded, whatever its status. */
  async openFile(id: string): Promise<{ stream: StreamableFile; fileName: string; mimeType: string }> {
    const resource = await this.prisma.resource.findFirst({ where: { id, kind: ResourceKind.FILE }, include: { file: true } });
    if (!resource?.file || resource.file.status !== FileStatus.READY) {
      throw new AppException(HttpStatus.NOT_FOUND, 'RESOURCE_NOT_FOUND', 'Resource not found');
    }
    let source;
    try {
      source = await this.storage.getStream(resource.file.storageKey);
    } catch {
      throw new AppException(HttpStatus.NOT_FOUND, 'RESOURCE_NOT_FOUND', 'The file is not available');
    }
    return { stream: new StreamableFile(source), fileName: resource.file.originalName, mimeType: resource.file.mimeType };
  }
}
