import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import type { OpenAPIObject } from '@nestjs/swagger';
import { DOCS_PATH } from './app.setup.js';

const ERROR_REF = { $ref: '#/components/schemas/ErrorResponse' };
const errorResponse = (description: string) => ({ description, content: { 'application/json': { schema: ERROR_REF } } });

/**
 * Adds what every endpoint shares, so it is not repeated on 74 controllers: the error envelope, the CSRF header
 * on state-changing requests that use the cookie session, and the common error responses.
 */
export function enrichDocument(document: OpenAPIObject): OpenAPIObject {
  document.components ??= {};
  document.components.schemas ??= {};
  document.components.securitySchemes ??= {};
  document.components.schemas.ErrorResponse = {
    type: 'object',
    required: ['success', 'error', 'meta'],
    properties: {
      success: { type: 'boolean', example: false },
      error: {
        type: 'object',
        required: ['code', 'message'],
        properties: {
          code: { type: 'string', example: 'VALIDATION_ERROR', description: 'Stable, machine-readable. Branch on this, not on the message.' },
          message: { type: 'string', example: 'Some fields are invalid' },
          details: {
            type: 'array', description: 'Present for 422 validation errors',
            items: {
              type: 'object',
              properties: { field: { type: 'string', example: 'email' }, messages: { type: 'array', items: { type: 'string' } } },
            },
          },
        },
      },
      meta: {
        type: 'object',
        properties: { requestId: { type: 'string', description: 'Quote this when reporting a problem' }, timestamp: { type: 'string', format: 'date-time' } },
      },
    },
  };
  document.components.securitySchemes.csrf = {
    type: 'apiKey', in: 'header', name: 'X-CSRF-Token',
    description: 'Send the csrfToken returned by login on every POST, PATCH and DELETE that uses the cookie session. Click Authorize and paste it to try writes here.',
  };

  for (const [path, item] of Object.entries(document.paths)) {
    for (const [method, operation] of Object.entries(item)) {
      if (!['get', 'post', 'patch', 'put', 'delete'].includes(method) || typeof operation !== 'object' || operation === null) continue;
      const op = operation as { security?: Array<Record<string, string[]>>; responses: Record<string, unknown>; requestBody?: unknown };
      const secured = Array.isArray(op.security) && op.security.length > 0;
      if (secured && method !== 'get') op.security = op.security!.map((s) => ({ ...s, csrf: [] }));
      op.responses['default'] ??= errorResponse('Error. See the error envelope.');
      if (secured) {
        op.responses['401'] ??= errorResponse('Not signed in, or the session expired');
        op.responses['403'] ??= errorResponse(method === 'get' ? 'Missing permission' : 'Missing permission, or missing or wrong CSRF token');
      }
      if (op.requestBody) op.responses['422'] ??= errorResponse('Validation error: see error.details');
      if (path.includes('{')) op.responses['404'] ??= errorResponse('Not found');
    }
  }
  return document;
}

export function setupSwagger(app: NestExpressApplication): void {
  const document = enrichDocument(
    SwaggerModule.createDocument(
      app,
      new DocumentBuilder()
        .setTitle('Skilconomy API')
        .setDescription(
          'Skilconomy Phase 1 REST API.\n\n' +
            '**Responses.** Success: `{ success: true, data, meta }` (lists add `meta.pagination`). ' +
            'Error: `{ success: false, error: { code, message, details? }, meta }`; branch on `error.code`.\n\n' +
            '**Authentication.** Staff and students sign in with `POST /auth/login`, which sets HttpOnly cookies. ' +
            'Send `credentials: "include"` from the browser. On every POST, PATCH and DELETE that needs a session, also send the header ' +
            '`X-CSRF-Token` with the `csrfToken` returned by login. Public endpoints (catalogue, enquiries, applications) need neither.\n\n' +
            '**Money** is always a string such as `"150000.00"`. **Dates** are ISO 8601; cohort days are `YYYY-MM-DD`.',
        )
        .setVersion('1.0')
        .addCookieAuth('sk_access', undefined, 'access_token')
        .build(),
    ),
  );

  SwaggerModule.setup(DOCS_PATH, app, document, {
    jsonDocumentUrl: `${DOCS_PATH}-json`,
    swaggerOptions: { persistAuthorization: true },
  });
}
