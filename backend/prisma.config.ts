import { defineConfig, env } from 'prisma/config';

// Prisma 7 no longer loads .env files itself. Node can: it never overrides variables
// that are already set (Render, Docker, CI), and a missing file is fine in production.
try {
  process.loadEnvFile(process.env.ENV_FILE ?? '.env');
} catch {
  // no .env file: rely on the real environment
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // Migrations should use a DIRECT (non-pooled) connection. Locally it equals DATABASE_URL.
    url: env('DIRECT_URL'),
  },
});
