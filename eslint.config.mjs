import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  { rules: { 'no-debugger': 'error', 'no-duplicate-imports': 'error' } },
  { settings: { next: { rootDir: 'apps/web/' } } },
  {
    files: ['apps/web/src/widgets/editorial/art/**/*.tsx', 'apps/web/src/views/shop/**/*.tsx'],
    rules: { '@next/next/no-img-element': 'off' },
  },
  prettier,
  globalIgnores([
    '.husky/_/**',
    '**/.next/**',
    '**/next-env.d.ts',
    'test-results/**',
    'playwright-report/**',
  ]),
]);
