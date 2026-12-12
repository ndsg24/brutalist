import publicLinks from '../packages/storefront/src/shared/locales/public-links.json' with { type: 'json' };
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const dir = process.env.PREVIEW_DIR || 'docs/previews';
const baseURL = process.env.PREVIEW_URL || 'http://127.0.0.1:3100';
await mkdir(dir, { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});

try {
  for (const [device, width, height] of [
    ['desktop', 1440, 900],
    ['mobile', 390, 844],
  ]) {
    for (const theme of ['light', 'dark']) {
      const page = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.addInitScript(
        ({ theme, device, checkoutPaths }) => {
          localStorage.setItem(
            'conce.preferences',
            theme + ':' + (theme === 'dark' ? (device === 'desktop' ? 'en' : 'pt') : 'es'),
          );

          if (!checkoutPaths.includes(location.pathname)) {
            return;
          }

          localStorage.setItem(
            'conce.cart.v1',
            JSON.stringify([
              { sku: 'NK-ZAP-01', size: '39', quantity: 1 },
              { sku: 'GAP-POL-02', size: 'M', quantity: 2 },
            ]),
          );
        },
        {
          theme,
          device,
          checkoutPaths: [
            publicLinks.routes.cart,
            publicLinks.routes.delivery,
            publicLinks.routes.payment,
          ],
        },
      );

      for (const [path, label] of [
        ['/', 'home'],
        [publicLinks.routes.catalog, 'catalog'],
        [publicLinks.routes.cart, 'cart'],
        [publicLinks.routes.delivery, 'delivery'],
        [publicLinks.routes.payment, 'payment'],
      ]) {
        await page.goto(baseURL + path);
        await page.locator('[data-theme="' + theme + '"]').waitFor();
        await page.evaluate(async () => {
          await document.fonts.ready;
          const visibleImages = [...document.images].filter(
            (image) => image.getClientRects().length,
          );

          for (const image of visibleImages) {
            image.loading = 'eager';
          }

          await Promise.all(visibleImages.map((image) => image.decode()));
        });
        await page.screenshot({
          path:
            dir +
            '/' +
            label +
            '-' +
            device +
            '-' +
            theme +
            (['home', 'catalog'].includes(label) ? '.png' : '.jpg'),
          fullPage: true,
          animations: 'disabled',
        });
        console.log(label, device, theme, await page.locator('body').boundingBox(), errors);
      }

      if (errors.length) {
        throw new Error(errors.join('; '));
      }

      await page.close();
    }
  }
} finally {
  await b.close();
}
