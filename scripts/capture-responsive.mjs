import previewPaths from '../docs/preview-paths.json' with { type: 'json' };
import publicLinks from '../packages/storefront/src/shared/locales/public-links.json' with { type: 'json' };
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const output = process.env.PREVIEW_DIR || 'docs/responsive';
const url = process.env.PREVIEW_URL || 'http://127.0.0.1:3100';
const sizes = [
  [375, 667],
  [768, 1024],
  [1366, 768],
  [1440, 900],
  [2560, 1080],
  [3440, 1440],
  [5120, 1440],
];
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});

try {
  for (const [width, height] of sizes) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(url);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images]
          .filter(
            (img) => img.getClientRects().length && img.getBoundingClientRect().top < innerHeight,
          )
          .map((img) => img.decode()),
      );
    });
    await page.screenshot({
      path: `${output}/${previewPaths.hero}-${width}x${height}.jpg`,
      quality: 86,
    });

    if (width === 3440) {
      const brand = page.locator('#brands');
      await brand.scrollIntoViewIfNeeded();
      const { y } = await brand.boundingBox();
      await page.evaluate((by) => window.scrollBy(0, by), y);
      await page.screenshot({ path: output + '/editorial-3440x1440.jpg', quality: 86 });
      await page.goto(url + publicLinks.routes.catalog);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: output + '/' + previewPaths.catalog + '-3440x1440.jpg',
        quality: 86,
      });
    }

    await page.close();
  }
} finally {
  await browser.close();
}
