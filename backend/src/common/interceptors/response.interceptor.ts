import {
  CallHandler,
  ExecutionContext,
  HttpStatus,
  Injectable,
  NestInterceptor,
  StreamableFile,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request, Response } from 'express';
import { map, Observable } from 'rxjs';
import { SKIP_ENVELOPE_KEY } from '../decorators/skip-envelope.decorator.js';
import { Paginated } from '../dto/paginated.js';
import type { ResponseMeta, SuccessResponse } from '../interfaces/api-response.interface.js';
import { getRequestId } from '../request-id.js';

/** Wraps every successful response as { success: true, data, meta }. */
@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const skip = this.reflector.getAllAndOverride<boolean | undefined>(SKIP_ENVELOPE_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (skip) {
      return next.handle();
    }

    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();

    return next.handle().pipe(
      map((payload: unknown) => {
        if (res.statusCode === HttpStatus.NO_CONTENT || payload instanceof StreamableFile) {
          return payload;
        }

        const meta: ResponseMeta = {
          requestId: getRequestId(req),
          timestamp: new Date().toISOString(),
        };

        if (payload instanceof Paginated) {
          const body: SuccessResponse<unknown[]> = {
            success: true,
            data: payload.items,
            meta: { ...meta, pagination: payload.pagination },
          };
          return body;
        }

        const body: SuccessResponse<unknown> = { success: true, data: payload ?? null, meta };
        return body;
      }),
    );
  }
}
