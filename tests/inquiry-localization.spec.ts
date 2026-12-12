import { expect, test } from '@playwright/test';
import copy from './fixtures/localized-inquiries.json';
import links from '../packages/storefront/src/shared/locales/public-links.json';

for (const language of ['en', 'pt'] as const) {
  test(`validates the wholesale form and keeps the selected language in the shop (${language})`, async ({
    page,
  }) => {
    const labels = copy[language];
    await page.addInitScript(
      (code) => localStorage.setItem('conce.preferences', 'light:' + code),
      language,
    );
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', labels.documentLanguage);
    await page.locator('.campaign-stamp').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('heading')).toHaveText(labels.title);
    await dialog.locator('input[name=name]').fill('   ');
    await dialog.locator('input[name=phone]').fill('abc');
    await dialog.locator('input[name=city]').fill('Concepción');
    await dialog.locator('form button[type=submit]').click();
    await expect(dialog.locator('input[name=name]')).toBeFocused();
    await expect(dialog.getByText(labels.required, { exact: true })).toBeVisible();
    await expect(dialog.getByText(labels.phone, { exact: true })).toBeVisible();
    await dialog.locator('input[name=name]').fill('Taylor');
    await dialog.locator('input[name=phone]').fill('+56 9 1234 5678');
    await dialog.locator('form button[type=submit]').click();
    await expect(dialog.getByRole('heading')).toHaveText(labels.review);
    await expect(dialog.locator('dd').first()).toHaveText('Taylor');
    await page.keyboard.press('Escape');
    await page.locator('.campaign-catalog').click();
    await page.waitForURL((url) => url.pathname === links.routes.catalog);
    await expect(page.locator('main h1')).toHaveText(labels.catalog);
    await page.getByRole('button', { name: labels.footwear, exact: true }).click();
    const shoe = page.locator('.product');
    await expect(shoe).toHaveCount(1);
    await expect(shoe.getByRole('heading')).toHaveText(labels.sneakers);
    await shoe.getByRole('button', { name: labels.add, exact: true }).click();
    await page.getByRole('link', { name: labels.viewCart, exact: true }).click();
    await page.waitForURL((url) => url.pathname === links.routes.cart);
    await expect(page.locator('.order-line h3')).toHaveText(labels.sneakers);
  });
}
