import { ConfigService } from '@nestjs/config';
import type { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import { AppException } from './common/exceptions/app.exception.js';
import { createValidationPipe } from './common/pipes/validation.pipe.js';
import { requestIdMiddleware } from './common/request-id.js';
import type { EnvironmentVariables } from './config/env.validation.js';

export const API_PREFIX = 'api/v1';
export const DOCS_PATH = 'api/docs';

/**
 * Everything that must be identical in production (main.ts) and in e2e tests.
 * Filters and interceptors are registered in AppModule so they apply in both too.
 */
export function configureApp(app: NestExpressApplication): void {
  const config = app.get(ConfigService<EnvironmentVariables, true>);

  // Render (and most hosts) terminate TLS at a proxy; needed for Secure cookies and real client IPs.
  app.set('trust proxy', 1);

  const strictHelmet = helmet();
  // Swagger UI needs inline scripts/styles, so only the docs path gets a relaxed CSP.
  const docsHelmet = helmet({ contentSecurityPolicy: false });

  app.use(requestIdMiddleware);
  app.use((req: Request, res: Response, next: NextFunction) =>
    req.path.startsWith(`/${DOCS_PATH}`) ? docsHelmet(req, res, next) : strictHelmet(req, res, next),
  );
  app.use(cookieParser());

  const origins = config
    .get('CORS_ORIGINS', { infer: true })
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.enableCors({
    origin: origins,
    credentials: true, // required so browsers send/accept the auth cookies
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept', 'X-Request-Id', 'X-CSRF-Token'],
    exposedHeaders: ['X-Request-Id'],
    maxAge: 86_400,
  });

  // We register the JSON parser ourselves, ahead of Nest's built-in one (which then skips
  // already-parsed bodies). Nest turns parse failures into a generic 400 that echoes the
  // parser's raw message; handling them here gives a stable MALFORMED_JSON error code.
  app.use(express.json({ limit: '1mb' }));
  app.use((err: unknown, _req: Request, _res: Response, next: NextFunction) => {
    const isParseError =
      typeof err === 'object' && err !== null && (err as { type?: unknown }).type === 'entity.parse.failed';
    next(
      isParseError
        ? new AppException(400, 'MALFORMED_JSON', 'Request body is not valid JSON')
        : err,
    );
  });

  app.setGlobalPrefix(API_PREFIX);
  app.useGlobalPipes(createValidationPipe());
}
