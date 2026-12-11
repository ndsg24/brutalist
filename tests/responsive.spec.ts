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
  [2672, 1522],
  [4096, 1152],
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
      .soft(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
    const frame = (await campaign.boundingBox())!;
    if (width > 1440) {
      expect
        .soft(frame.width, 'la portada aprovecha también el monitor 16:9')
        .toBeGreaterThanOrEqual(Math.min(width * 0.82, 3000));
      expect.soft(frame.width, 'límite de la portada').toBeLessThanOrEqual(3264);
      const photo = await campaign.locator('.campaign-photo').boundingBox();
      const title = await campaign.locator('.campaign-heading').boundingBox();
      expect.soft(title!.x + title!.width).toBeLessThanOrEqual(photo!.x);
      const guide = page.locator('#como-comprar .desktop-art');
      const heading = await guide.locator('[data-name$="Escritorio"] > p').boundingBox();
      const step = await guide.locator('[data-name="Paso 01"]').boundingBox();
      expect
        .soft(step!.y, 'los tres pasos tienen una fila debajo del título')
        .toBeGreaterThanOrEqual(heading!.y + heading!.height + 12);
      const size = await page
        .locator('#historia .desktop-art .story-copy > p:last-of-type')
        .evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
      const portrait = (await page
        .locator('#historia .desktop-art [data-name^="Retrato"]')
        .boundingBox())!;
      expect(
        portrait.width / portrait.height,
        'el retrato conserva la cara y los hombros',
      ).toBeLessThanOrEqual(1.41);
      const link = page.locator('#historia .desktop-art a[href="#tienda"]');
      await link.scrollIntoViewIfNeeded();
      expect(
        await link.evaluate((el) => {
          const b = el.getBoundingClientRect();
          return el.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2));
        }),
        'enlace Visitar la tienda sin recortes',
      ).toBeTruthy();
      for (const photo of await page
        .locator('#lineas .desktop-art a[data-name^="Fotografía"]')
        .all()) {
        const outer = (await photo.boundingBox())!;
        const frame = (await page.locator('#lineas .desktop-art').boundingBox())!;
        expect(outer.y).toBeGreaterThanOrEqual(frame.y);
        expect(outer.x + outer.width).toBeLessThanOrEqual(frame.x + frame.width + 1);
        expect(outer.y + outer.height).toBeLessThanOrEqual(frame.y + frame.height + 1);
      }
      expect.soft(size, 'lectura del texto en escritorio').toBeGreaterThanOrEqual(18);
      expect.soft(size, 'el cuerpo no crece con todo el monitor').toBeLessThanOrEqual(26);
    } else expect.soft(frame.width).toBe(width);
    if (width >= 700) {
      const rows = await page.locator('main.editorial > section').evaluateAll((sections) =>
        sections.map((el) => {
          const { top, bottom } = el.getBoundingClientRect();
          return { top, bottom };
        }),
      );
      rows.slice(1).forEach((row, i) => {
        expect
          .soft(row.top, 'cada sección sigue a la anterior')
          .toBeGreaterThanOrEqual(rows[i].bottom - 1);
      });
    }
    expect.soft(frame.x, 'columnas centradas').toBeCloseTo((width - frame.width) / 2, 0);
    const stamp = (await campaign.locator('.campaign-stamp').boundingBox())!;
    expect.soft(stamp.x).toBeGreaterThanOrEqual(frame.x);
    expect.soft(stamp.x + stamp.width).toBeLessThanOrEqual(frame.x + frame.width + 1);
    await menu.scrollIntoViewIfNeeded();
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
