import { test, expect } from '@playwright/test';
test('las doce secciones quedan alineadas y las fotos son las originales', async ({
  page,
}, info) => {
  await page.goto('/');
  await expect(page.locator('main section')).toHaveCount(12);
  const mobile = info.project.name === 'mobile';
  const hero = page.locator('#campana .art:visible');
  await expect(hero).toContainText('VISTE TU');
  expect(Math.round((await page.locator('main').boundingBox())!.height)).toBe(mobile ? 6314 : 5492);
  for (const section of ['lineas', 'historia', 'marcas']) {
    const imgs = page.locator('#' + section + ' .art:visible img[src$=".png"]');
    expect(await imgs.count()).toBeGreaterThan(0);
    for (const img of await imgs.all()) {
      await expect
        .poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth))
        .toBeGreaterThan(50);
    }
  }
  await page.getByRole('button', { name: '05–08' }).click();
  await expect(page.getByRole('button', { name: 'Consultar por Converse' })).toBeVisible();
});
test('el menú navega, el tema se conserva y el diálogo devuelve el foco', async ({
  page,
}, info) => {
  await page.goto('/');
  const open = page.getByRole('button', { name: 'Abrir menú' });
  await open.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  if (info.project.name === 'mobile') await open.click();
  await page.locator('button[data-action=Apariencia]:visible').click();
  await expect(page.locator('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  await open.click();
  await page.locator('dialog a[href="/catalogo"]:visible').first().click();
  await expect(page).toHaveURL(/catalogo$/);
});
test('filtra, conserva el carrito al recargar y completa el pago de prueba', async ({ page }) => {
  await page.goto('/catalogo');
  await page.getByLabel('Marca', { exact: true }).selectOption('Nike');
  await expect(page.locator('article')).toHaveCount(1);
  await page.getByRole('button', { name: 'Talla 39 para Zapatillas' }).click();
  await page.getByRole('button', { name: 'Sumar una unidad de Zapatillas' }).click();
  await page.getByRole('button', { name: 'Agregar', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Agregado' })).toBeVisible();
  await page.getByRole('link', { name: 'Ver carrito' }).click();
  await expect(page).toHaveURL(/carrito$/);
  await page.reload();
  await expect(page.locator('.summary .total')).toContainText('$69.980');
  await page.getByRole('link', { name: 'Continuar con la entrega' }).click();
  await page.getByRole('radio', { name: /Despacho/ }).check();
  await expect(page.locator('.summary .total')).toContainText('$73.970');
  await page.getByRole('link', { name: 'Continuar al pago' }).click();
  await page.getByRole('button', { name: 'Confirmar simulación' }).click();
  await expect(page.getByRole('heading', { name: 'Simulación completada' })).toBeVisible();
});
test('consulta mayorista exige los campos obligatorios y permite revisar sin enviar datos', async ({
  page,
}) => {
  await page.goto('/');
  await page.locator('[data-name="Sello de campaña"]:visible').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('Pedido mayorista');
  await dialog.getByRole('button', { name: 'Revisar mi pedido' }).click();
  await expect(dialog.locator(':invalid').first()).toBeVisible();
  await dialog.getByRole('button', { name: 'Usar ejemplo' }).click();
  await dialog.getByRole('button', { name: 'Revisar mi pedido' }).click();
  await expect(dialog).toContainText('Revisa tu pedido');
  await dialog.getByRole('button', { name: 'Probar un fallo de conexión' }).click();
  await expect(dialog).toContainText('Sin confirmación');
  await dialog.getByRole('button', { name: 'Reintentar' }).click();
  await expect(dialog).toContainText('Solicitud recibida');
});

test('la apariencia conserva el español y se puede consultar un lote sin enviarlo', async ({
  page,
}, info) => {
  await page.goto('/');
  if (info.project.name === 'mobile')
    await page.getByRole('button', { name: 'Abrir menú' }).click();
  await page.locator('button[data-action=Apariencia]:visible').click();
  await expect(page.locator('#campana .art:visible')).toContainText('VISTE TU');
  await page.locator('#proveedores button:visible').first().click();
  await expect(page.getByRole('dialog')).toContainText('Ofrece tu inventario');
  await page.getByRole('button', { name: 'Usar ejemplo' }).click();
  await page.getByRole('button', { name: 'Revisar mi lote' }).click();
  await expect(page.getByRole('dialog')).toContainText('Venta discreta');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});
test('sin resultados permite limpiar filtros y el carrito vacío vuelve al catálogo', async ({
  page,
}) => {
  await page.goto('/catalogo');
  await page.getByRole('button', { name: 'Calzado' }).click();
  await page.getByLabel('Marca', { exact: true }).selectOption('GAP');
  await expect(page.getByText('No encontramos productos', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'Limpiar filtros' }).click();
  await expect(page.locator('article')).toHaveCount(4);
  await page.getByRole('link', { name: 'Ver carrito' }).click();
  await expect(page.getByRole('heading', { name: 'Tu carrito está vacío' })).toBeVisible();
});
