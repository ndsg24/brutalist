import { defineConfig } from '@playwright/test';

const baseURL = process.env.PREVIEW_URL || 'http://127.0.0.1:3100';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  timeout: 30_000,
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      testIgnore: '**/responsive.spec.ts',
      use: { viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'mobile',
      testIgnore: ['**/responsive.spec.ts', '**/desktop-type.spec.ts'],
      use: { viewport: { width: 390, height: 844 } },
    },
    { name: 'responsive', testMatch: '**/responsive.spec.ts' },
  ],
  webServer: {
    command: 'npm run dev -w @conce/maximalist -- --hostname 127.0.0.1 --port 3100 --webpack',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
