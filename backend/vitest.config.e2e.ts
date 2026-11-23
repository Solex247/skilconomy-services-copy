import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

// Integration + e2e tests: need the test database (`npm run db:test:up` and `db:test:migrate`).
// Run with `npm run test:e2e`.
export default defineConfig({
  test: {
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    fileParallelism: false, // test files share one database, so run them one at a time
    testTimeout: 30_000,
    hookTimeout: 60_000,
    env: { NODE_ENV: 'test' },
  },
  plugins: [swc.vite({ module: { type: 'es6' } })],
});
