import { expect, test, type Page } from '@playwright/test';

async function measureText(page: Page, scope: string) {
  return page.locator(scope).evaluate((root) => {
    const sizes: Record<string, number> = {};
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      const label = node.textContent?.trim();
      if (!el || !label || !el.checkVisibility() || el.closest('[aria-hidden="true"],.sr-only'))
        continue;
      const key = (el.closest('section')?.id ?? '') + '/' + label;
      sizes[key] = Math.max(sizes[key] ?? 0, parseFloat(getComputedStyle(el).fontSize));
    }
    return sizes;
  });
}

test.describe('tipografía de escritorio', () => {
  for (const [route, scope] of [
    ['/', 'main.editorial'],
    ['/catalogo', '.store'],
  ]) {
    test(`el texto mantiene su escala al ensanchar ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const baseline = await measureText(page, scope);
      expect(Object.keys(baseline).length).toBeGreaterThan(25);
      for (const width of [1441, 1920, 2560, 3440, 4096, 5120]) {
        await page.setViewportSize({ width, height: width === 4096 ? 1152 : 1440 });
        const current = await measureText(page, scope);
        expect(Object.keys(current).length).toBeGreaterThan(25);
        const larger = Object.keys(current).filter(
          (key) => baseline[key] !== undefined && current[key] > baseline[key] + 0.2,
        );
        expect.soft(larger, `Texto por sobre la referencia de 1440 px en ${width} px`).toEqual([]);
        if (route === '/') {
          expect(current['campana/TIENDA.']).toBeCloseTo(baseline['campana/TIENDA.'], 0);
          expect(current['historia/DE CONCE PARA CHILE']).toBeGreaterThanOrEqual(50);
        }
      }
    });
  }
});

test('el titular en inglés conserva dos líneas y deja visible la acción', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('conce.preferences', 'dark:en'));
  await page.goto('/');
  await expect(page.locator('.campaign')).toHaveAttribute('lang', 'en');
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [1441, 900],
    [1680, 720],
    [1920, 540],
    [4096, 1152],
  ]) {
    await page.setViewportSize({ width, height });
    const lines = await page.locator('.campaign-heading span').evaluateAll((spans) =>
      spans.map((span) => {
        const range = document.createRange();
        range.selectNodeContents(span);
        return range.getClientRects().length;
      }),
    );
    expect(lines).toEqual([1, 1]);
    const action = (await page.locator('.campaign-action').boundingBox())!;
    expect(action.y + action.height).toBeLessThanOrEqual(height);
  }
});
