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
];
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});
try {
  for (const [width, height] of sizes) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.goto(url);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images]
          .filter((img) => img.getClientRects().length)
          .map((img) => img.decode()),
      );
    });
    await page.screenshot({ path: `${output}/portada-${width}x${height}.jpg`, quality: 86 });
    await page.close();
  }
} finally {
  await browser.close();
}
