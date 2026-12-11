import { chromium, webkit } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const dir = process.env.PREVIEW_DIR || 'docs/revision-escritorio';
const url = process.env.PREVIEW_URL || 'http://127.0.0.1:3100';
await mkdir(dir, { recursive: true });
const isWebKit = process.env.PREVIEW_ENGINE === 'webkit';
const browser = await (isWebKit ? webkit : chromium).launch(
  isWebKit ? {} : { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
);
try {
  const sizes = isWebKit
    ? [
        [768, 1024],
        [1440, 900],
        [2560, 1440],
        [2672, 1522],
        [4096, 1152],
        [390, 844],
      ]
    : [
        [768, 1024],
        [1440, 900],
        [2560, 1440],
        [2672, 1522],
        [3440, 1440],
        [4096, 1152],
        [5120, 1440],
      ];
  for (const [width, height] of sizes) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    for (const el of await page.locator('img:visible').all())
      await el.evaluate((i) => {
        i.loading = 'eager';
      });
    await page.evaluate(() =>
      Promise.all(
        [...document.images].filter((i) => i.getClientRects().length).map((i) => i.decode()),
      ),
    );
    const before = await page
      .locator('main.editorial > section')
      .evaluateAll((sections) =>
        sections.map((s) => ({ id: s.id, y: s.getBoundingClientRect().y, h: s.clientHeight })),
      );
    if (width >= 700 && before.some((v, i) => i > 0 && v.y < before[i - 1].y + before[i - 1].h - 1))
      throw Error('Filas superpuestas');
    const first = await page.locator('#campana').boundingBox();
    if (Math.abs(first.y + first.height - height) > 1) throw Error('Altura incorrecta');
    if (width > 1440) {
      const sizes = await page.evaluate(() =>
        ['.campaign-heading span:last-child', '.story-copy > p:last-of-type'].map((selector) =>
          parseFloat(getComputedStyle(document.querySelector(selector)).fontSize),
        ),
      );
      if (sizes[0] > 208.1 || Math.abs(sizes[1] - 18) > 0.1)
        throw Error(`Tipografía fuera de la escala de escritorio a ${width} px: ${sizes}`);
    }
    const disc = page.locator('.appearance-button:visible');
    if (width < 1100) await page.getByRole('button', { name: 'Abrir menú' }).click();
    const glyph = await disc.locator('.appearance-disc').boundingBox();
    const btn = await disc.boundingBox();
    if (
      glyph.height > btn.height + 1 ||
      Math.abs(glyph.width - glyph.height) > 1 ||
      Math.abs(glyph.y + glyph.height / 2 - (btn.y + btn.height / 2)) > 1
    )
      throw Error('Disco descentrado');
    await disc.click();
    await page.locator('[data-theme="dark"]').waitFor();
    if (width < 1100) await page.getByRole('button', { name: 'Abrir menú' }).click();
    await disc.click();
    await page.locator('[data-theme="light"]').waitFor();
    console.log(
      isWebKit ? 'WebKit' : 'Chromium',
      width,
      height,
      'disco',
      glyph.width,
      glyph.height,
      'filas',
      before.map((v) => v.id + ':' + v.h).join(' '),
    );
    if (width === 2560 && !isWebKit) {
      await page.locator('.masthead-actions').screenshot({ path: dir + '/selector-claro.png' });
      await disc.click();
      await page.locator('[data-theme="dark"]').waitFor();
      await page.locator('.masthead-actions').screenshot({ path: dir + '/selector-oscuro.png' });
      await disc.click();
      await page.locator('[data-theme="light"]').waitFor();
    }
    if ([2560, 4096].includes(width) && !isWebKit) {
      for (const id of [
        'campana',
        'lineas',
        'como-comprar',
        'comunidad',
        'historia',
        'tienda',
        'preguntas',
      ]) {
        await page
          .locator('#' + id)
          .evaluate((el) =>
            window.scrollTo(0, el.id === 'campana' ? 0 : el.getBoundingClientRect().top + scrollY),
          );
        await page.screenshot({
          path: dir + '/' + id + '-' + width + '.jpg',
          quality: 85,
          animations: 'disabled',
        });
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
