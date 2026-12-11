import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
export default defineConfig([
  ...nextVitals,
  { settings: { next: { rootDir: 'apps/web/' } } },
  {
    files: ['apps/web/src/widgets/editorial/art/**/*.tsx', 'apps/web/src/views/shop/**/*.tsx'],
    rules: { '@next/next/no-img-element': 'off' },
  },
  globalIgnores(['**/.next/**', '**/next-env.d.ts', 'test-results/**', 'playwright-report/**']),
]);
