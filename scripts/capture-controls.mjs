import previewPaths from '../docs/preview-paths.json' with { type: 'json' };
import expected from '../tests/fixtures/storefront.es.json' with { type: 'json' };
import publicLinks from '../packages/storefront/src/shared/locales/public-links.json' with { type: 'json' };
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const dir = process.env.PREVIEW_DIR || previewPaths.controls;
const url = process.env.PREVIEW_URL || 'http://127.0.0.1:3100';
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});

try {
  for (const [device, width, height] of [
    ['desktop', 1440, 900],
    ['mobile', 390, 844],
  ]) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
      await page.addInitScript((t) => localStorage.setItem('conce.preferences', t + ':es'), theme);
      await page.goto(url);
      await page.locator('[data-theme="' + theme + '"]').waitFor();
      await page.locator('.campaign-action').click();
      await page.getByRole('button', { name: expected.requestCallback }).click();
      await page.evaluate(() => document.fonts.ready);
      await page.getByRole('dialog').screenshot({
        path: dir + '/' + previewPaths.inquiry + '-' + device + '-' + theme + '.png',
      });
      await page.goto(url + publicLinks.routes.catalog);
      const brand = page.getByRole('combobox', { name: expected.brand, exact: true });
      await brand.click();
      await page.screenshot({
        path: dir + '/' + previewPaths.brands + '-' + device + '-' + theme + '.jpg',
        quality: 86,
      });
      await page.close();
    }
  }
} finally {
  await browser.close();
}
