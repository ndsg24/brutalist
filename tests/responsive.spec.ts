import { expect, test } from '@playwright/test';
const screens = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [600, 800],
  [767, 900],
  [768, 1024],
  [844, 390],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1080],
  [3440, 1440],
] as const;
for (const [width, height] of screens) {
  test(`portada y catálogo se adaptan a ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const campaign = page.locator('#campana .art:visible');
    const cta = campaign.locator('button[data-action="Acción / Negro"]');
    const menu = page.getByRole('button', { name: 'Abrir menú' });
    const ctaBox = (await cta.boundingBox())!,
      menuBox = (await menu.boundingBox())!;
    const bottom = await campaign.evaluate((el) => el.getBoundingClientRect().bottom);
    expect
      .soft(bottom, 'la primera campaña cabe en la ventana, incluso en ultrawide')
      .toBeLessThanOrEqual(height + 1);
    expect
      .soft(ctaBox.y + ctaBox.height, 'acción principal en el primer pantallazo')
      .toBeLessThanOrEqual(height);
    expect.soft(menuBox.height, 'control de navegación utilizable').toBeGreaterThanOrEqual(40);
    expect
      .soft(
        await cta.locator('p').evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
        'texto legible de la acción',
      )
      .toBeGreaterThanOrEqual(14);
    expect
      .soft(
        await page.locator('#lineas .art:visible').evaluate((el) => el.clientWidth),
        'composición editorial acotada',
      )
      .toBeLessThanOrEqual(1600);
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
    if (width > 1600) {
      const photo = await campaign.locator('.campaign-photo').boundingBox();
      expect
        .soft(photo!.x + photo!.width, 'la fotografía llega hasta el borde de ultrawide')
        .toBeCloseTo(width, 0);
    }
    await menu.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.goto('/catalogo');
    await page.evaluate(() => document.fonts.ready);
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
    const cards = page.locator('article.product');
    const cardWidth = (await cards.first().boundingBox())!.width;
    if (width >= 600)
      expect.soft(cardWidth, 'tarjetas cómodas en anchos intermedios').toBeGreaterThanOrEqual(200);
    expect.soft(cardWidth, 'la foto de producto no crece indefinidamente').toBeLessThanOrEqual(400);
    for (const card of await cards.all()) {
      const add = card.getByRole('button', { name: 'Agregar' });
      const inside = (await add.boundingBox())!,
        outer = (await card.boundingBox())!;
      expect.soft(inside.x + inside.width).toBeLessThanOrEqual(outer.x + outer.width + 1);
    }
  });
}

for (const [width, height] of [
  [320, 568],
  [844, 390],
  [1366, 768],
  [3440, 1440],
]) {
  test(`resumen y acciones del pedido a ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(() =>
      localStorage.setItem(
        'conce.cart.v1',
        JSON.stringify([{ sku: 'NK-ZAP-01', size: '39', quantity: 2 }]),
      ),
    );
    for (const route of ['/carrito', '/entrega', '/pago']) {
      await page.goto(route);
      const primary = page.locator('.summary .primary');
      await expect(primary).toBeVisible();
      await primary.scrollIntoViewIfNeeded();
      const bounds = (await primary.boundingBox())!;
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      );
    }
  });
}
