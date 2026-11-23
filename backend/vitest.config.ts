import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

// Unit tests: no database, no network. Run with `npm test`.
export default defineConfig({
  test: {
    root: './',
    include: ['src/**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/generated/**', 'src/main.ts', 'src/**/*.module.ts', 'src/**/*.spec.ts'],
    },
  },
  plugins: [
    // SWC compiles the test files so NestJS decorator metadata (dependency injection) works.
    swc.vite({ module: { type: 'es6' } }),
  ],
});
