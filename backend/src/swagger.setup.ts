import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { DOCS_PATH } from './app.setup.js';

export function setupSwagger(app: NestExpressApplication): void {
  const document = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle('Skilconomy API')
      .setDescription(
        'Skilconomy Phase 1 REST API.\n\n' +
          'Success: `{ success: true, data, meta }`. Error: `{ success: false, error: { code, message, details? }, meta }`.\n\n' +
          'Authentication uses HttpOnly cookies set by the login endpoint.',
      )
      .setVersion('1.0')
      .addCookieAuth('sk_access', undefined, 'access_token')
      .build(),
  );

  SwaggerModule.setup(DOCS_PATH, app, document, {
    jsonDocumentUrl: `${DOCS_PATH}-json`,
    swaggerOptions: { persistAuthorization: true },
  });
}
