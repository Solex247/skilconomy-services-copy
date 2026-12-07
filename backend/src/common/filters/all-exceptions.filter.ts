import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import type { Request, Response } from 'express';
import { AppException } from '../exceptions/app.exception.js';
import type { ErrorResponse } from '../interfaces/api-response.interface.js';
import { captureServerError } from '../../monitoring/sentry.js';
import { getRequestId } from '../request-id.js';

interface NormalizedError {
  status: number;
  code: string;
  message: string;
  details?: unknown;
}

const DEFAULT_CODES: Record<number, string> = {
  400: 'BAD_REQUEST',
  401: 'UNAUTHENTICATED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
  405: 'METHOD_NOT_ALLOWED',
  409: 'CONFLICT',
  413: 'PAYLOAD_TOO_LARGE',
  415: 'UNSUPPORTED_MEDIA_TYPE',
  422: 'VALIDATION_ERROR',
  429: 'TOO_MANY_REQUESTS',
  500: 'INTERNAL_SERVER_ERROR',
  503: 'SERVICE_UNAVAILABLE',
};

const INTERNAL_ERROR: NormalizedError = {
  status: 500,
  code: 'INTERNAL_SERVER_ERROR',
  message: 'An unexpected error occurred',
};

/** Turns every error into { success: false, error, meta } and never leaks internals. */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    if (host.getType() !== 'http') {
      return;
    }

    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();
    const { status, code, message, details } = this.normalize(exception);
    const requestId = getRequestId(req);
    const path = req.originalUrl.split('?')[0];

    if (status >= 500) {
      this.logger.error(
        `${req.method} ${path} -> ${status} ${code} [${requestId}]`,
        exception instanceof Error ? exception.stack : String(exception),
      );
      captureServerError(exception, { requestId, method: req.method, path, status, code });
    } else {
      this.logger.debug(`${req.method} ${path} -> ${status} ${code} [${requestId}]`);
    }

    if (res.headersSent) {
      return;
    }

    const body: ErrorResponse = {
      success: false,
      error: { code, message, ...(details !== undefined ? { details } : {}) },
      meta: { requestId, timestamp: new Date().toISOString(), path },
    };
    res.status(status).json(body);
  }

  private normalize(exception: unknown): NormalizedError {
    if (exception instanceof AppException) {
      return {
        status: exception.getStatus(),
        code: exception.code,
        message: exception.message,
        details: exception.details,
      };
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse();
      const fallbackCode = DEFAULT_CODES[status] ?? 'HTTP_ERROR';

      if (typeof response === 'string') {
        return { status, code: fallbackCode, message: response };
      }
      const body = response as { message?: unknown; code?: unknown; details?: unknown };
      const code = typeof body.code === 'string' ? body.code : fallbackCode;
      if (Array.isArray(body.message)) {
        return { status, code, message: 'Request failed', details: body.message };
      }
      return {
        status,
        code,
        message: typeof body.message === 'string' ? body.message : exception.message,
        details: body.details,
      };
    }

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      return this.fromPrisma(exception);
    }

    if (exception instanceof Prisma.PrismaClientInitializationError) {
      return {
        status: 503,
        code: 'DATABASE_UNAVAILABLE',
        message: 'The service is temporarily unavailable',
      };
    }

    const parserError = this.asBodyParserError(exception);
    if (parserError) {
      return parserError;
    }

    return INTERNAL_ERROR;
  }

  private fromPrisma(error: Prisma.PrismaClientKnownRequestError): NormalizedError {
    switch (error.code) {
      case 'P2002':
        return {
          status: 409,
          code: 'RESOURCE_ALREADY_EXISTS',
          message: 'A record with the same unique value already exists',
          details: { fields: error.meta?.target },
        };
      case 'P2025':
        return { status: 404, code: 'RESOURCE_NOT_FOUND', message: 'The requested record was not found' };
      case 'P2003':
        return {
          status: 409,
          code: 'RELATION_CONSTRAINT_VIOLATION',
          message: 'The operation conflicts with related records',
        };
      case 'P2034':
        return {
          status: 409,
          code: 'TRANSACTION_CONFLICT',
          message: 'A concurrent update conflicted with this request, please retry',
        };
      default:
        return INTERNAL_ERROR;
    }
  }

  /** Malformed JSON / oversized bodies are raised by body-parser, not by Nest. */
  private asBodyParserError(exception: unknown): NormalizedError | null {
    if (typeof exception !== 'object' || exception === null) {
      return null;
    }
    const { type, status } = exception as Record<string, unknown>;
    if (typeof type !== 'string' || typeof status !== 'number') {
      return null;
    }
    switch (type) {
      case 'entity.parse.failed':
        return { status: 400, code: 'MALFORMED_JSON', message: 'Request body is not valid JSON' };
      case 'entity.too.large':
        return { status: 413, code: 'PAYLOAD_TOO_LARGE', message: 'Request body is too large' };
      case 'charset.unsupported':
      case 'encoding.unsupported':
        return {
          status: 415,
          code: 'UNSUPPORTED_MEDIA_TYPE',
          message: 'Unsupported request encoding',
        };
      default:
        return null;
    }
  }
}
