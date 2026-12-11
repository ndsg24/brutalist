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
  [1680, 720],
  [1920, 1080],
  [2560, 1440],
  [2560, 1080],
  [3440, 1440],
  [3840, 1600],
  [5120, 1440],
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
      .soft(Math.abs(bottom - height), 'la portada termina exactamente al pie de la ventana')
      .toBeLessThanOrEqual(1);
    expect
      .soft(ctaBox.y + ctaBox.height, 'acción principal en el primer pantallazo')
      .toBeLessThanOrEqual(height);
    expect.soft(menuBox.height, 'control de navegación utilizable').toBeGreaterThanOrEqual(40);
    expect
      .soft(
        await cta.locator('span').evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
        'texto legible de la acción',
      )
      .toBeGreaterThanOrEqual(14);
    expect
      .soft(
        await page.locator('#lineas .art:visible').evaluate((el) => el.clientWidth),
        'composición editorial acotada',
      )
      .toBeLessThanOrEqual(1440);
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
    const frame = (await campaign.boundingBox())!;
    if (width >= 1600 && width / height >= 2) {
      expect
        .soft(frame.width, 'la composición utiliza el ancho panorámico')
        .toBeGreaterThanOrEqual(Math.min(width * 0.8, 2600));
      expect.soft(frame.width, 'límite del contenido panorámico').toBeLessThanOrEqual(2688);
      const headline = campaign.locator('.campaign-heading');
      const text = await headline.boundingBox();
      const photo = await campaign.locator('.campaign-photo').boundingBox();
      expect
        .soft(text!.x + text!.width, 'título y fotografía en columnas diferentes')
        .toBeLessThanOrEqual(photo!.x);
      if (width >= 2440) {
        const brand = await page.locator('#marcas .editorial-frame').boundingBox();
        const collections = await page.locator('#lineas .editorial-frame').boundingBox();
        expect
          .soft(brand!.y + brand!.height / 2, 'dos secciones comparten una fila')
          .toBeGreaterThan(collections!.y);
        expect.soft(brand!.x + brand!.width).toBeLessThanOrEqual(collections!.x + 1);
      }
    } else
      expect.soft(frame.width, 'ancho de la referencia de escritorio').toBe(Math.min(1440, width));
    expect.soft(frame.x, 'columnas centradas').toBeCloseTo((width - frame.width) / 2, 0);
    const stamp = (await campaign.locator('.campaign-stamp').boundingBox())!;
    expect.soft(stamp.x).toBeGreaterThanOrEqual(frame.x);
    expect.soft(stamp.x + stamp.width).toBeLessThanOrEqual(frame.x + frame.width + 1);
    await menu.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.goto('/catalogo');
    await page.evaluate(() => document.fonts.ready);
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
    const cards = page.locator('article.product');
    if (width >= 1600 && width / height >= 2) {
      const shelf = await page.locator('.product-grid').boundingBox();
      const filters = await page.locator('.filters').boundingBox();
      expect
        .soft(filters!.x + filters!.width, 'los filtros se colocan al lado del surtido')
        .toBeLessThanOrEqual(shelf!.x);
    }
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

test('los controles siguen activos en 32:9 y tema oscuro', async ({ page }) => {
  await page.setViewportSize({ width: 5120, height: 1440 });
  await page.addInitScript(() => localStorage.setItem('conce.preferences', 'dark:es'));
  await page.goto('/');
  await expect(page.locator('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: '05–08' }).click();
  await expect(page.getByRole('button', { name: 'Consultar por Converse' })).toBeVisible();
  await page.locator('#como-comprar a[href="/catalogo"]:visible').click();
  await expect(page).toHaveURL(/catalogo$/);
  await expect(page.locator('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  const size = page.getByRole('combobox', { name: 'Talla', exact: true });
  await size.click();
  await page.getByRole('option', { name: '39', exact: true }).click();
  await expect(page.locator('article.product')).toHaveCount(1);
});
