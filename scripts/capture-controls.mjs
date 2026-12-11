import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const dir = process.env.PREVIEW_DIR || 'docs/controles';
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
      await page.getByRole('button', { name: 'Prefiero que me contacten' }).click();
      await page.evaluate(() => document.fonts.ready);
      await page
        .getByRole('dialog')
        .screenshot({ path: dir + '/consulta-' + device + '-' + theme + '.png' });
      await page.goto(url + '/catalogo');
      const brand = page.getByRole('combobox', { name: 'Marca', exact: true });
      await brand.click();
      await page.screenshot({
        path: dir + '/marcas-' + device + '-' + theme + '.jpg',
        quality: 86,
      });
      await page.close();
    }
  }
} finally {
  await browser.close();
}
