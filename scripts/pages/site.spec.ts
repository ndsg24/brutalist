import { expect, test as base } from '@playwright/test';

import links from '../../packages/storefront/src/shared/locales/public-links.json';
import es from '../../packages/storefront/src/shared/locales/es.json';
import en from '../../packages/storefront/src/shared/locales/en.json';
import pt from '../../packages/storefront/src/shared/locales/pt.json';

const locales = [
  { path: '/conceoutlet/', code: 'es', lang: 'es-CL', copy: es },
  { path: '/conceoutlet/en/', code: 'en', lang: 'en', copy: en },
  { path: '/conceoutlet/pt/', code: 'pt', lang: 'pt-BR', copy: pt },
] as const;
const catalog = links.routes.catalog.slice(1) + '/';

const test = base.extend<{ storefront: void }>({
  storefront: [
    async ({ page, baseURL }, use) => {
      const failures: string[] = [];
      page.on('pageerror', (error) => failures.push(error.message));
      page.on('request', (request) => {
        const url = new URL(request.url());

        if (url.origin === baseURL && !url.pathname.startsWith('/conceoutlet/')) {
          failures.push('Outside project: ' + url.pathname);
        }
      });
      page.on('response', (response) => {
        if (response.url().startsWith(baseURL + '/') && response.status() >= 400) {
          failures.push(response.status() + ' ' + response.url());
        }
      });
      await use();
      expect(failures).toEqual([]);
    },
    { auto: true },
  ],
});

for (const locale of locales) {
  test.describe(locale.code + ' without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('reads the cover, follows the catalog, filters by category and switches language', async ({
      page,
    }) => {
      await page.goto(locale.path);
      await expect(page.locator('html')).toHaveAttribute('lang', locale.lang);
      await expect(page).toHaveTitle(locale.copy.common.pageTitle);
      await expect(page.locator('.campaign-heading')).toContainText(locale.copy.campaign.first);
      await expect(page.locator('.route-loader')).toBeHidden();
      await expect(page.locator('#store')).toContainText('Lincoyán 877');
      await page.locator('.campaign-catalog').click();
      await expect(page).toHaveURL((url) => url.pathname === locale.path + catalog);
      await page.reload();
      await expect(page).toHaveTitle(locale.copy.common.catalogTitle);
      await expect(page.locator('main h1')).toHaveText(locale.copy.common.newArrivals);
      await expect(page.locator('article.product')).toHaveCount(4);
      await page
        .locator('noscript nav')
        .getByRole('link', { name: locale.copy.common.footwear, exact: true })
        .click();
      await expect(page.locator('article.product')).toHaveCount(1);
      await expect(page.locator('article.product h2')).toHaveText(locale.copy.common.sneakers);
      const next = locales[(locales.indexOf(locale) + 1) % locales.length];
      await page.locator('a[hreflang="' + next.lang + '"]').click();
      await expect(page).toHaveURL((url) => url.pathname === next.path + catalog + 'footwear/');
      await expect(page.locator('article.product h2')).toHaveText(next.copy.common.sneakers);
    });
  });

  test(
    locale.code + ' hydrates, opens a lazy form, filters products and keeps the cart on reload',
    async ({ page }) => {
      const dictionaries = new Set<string>();
      page.on('request', (req) => {
        if (req.url().includes('/dictionaries/')) {
          dictionaries.add(new URL(req.url()).pathname);
        }
      });

      await page.goto(locale.path);
      await expect(page.locator('.route-loader')).toBeHidden();
      await expect(page.locator('html')).toHaveAttribute('lang', locale.lang);
      await page.locator('.campaign-stamp').click();
      const dialog = page.getByRole('dialog');
      await expect(dialog.locator('input[name=name]')).toBeVisible();
      await page.keyboard.press('Escape');
      await page.locator('.campaign-catalog').click();
      await expect(page.locator('main h1')).toHaveText(locale.copy.common.newArrivals);
      await expect(page.locator('.route-loader')).toBeHidden();
      await page.getByRole('button', { name: locale.copy.common.footwear, exact: true }).click();
      const shoe = page.locator('article.product');
      await expect(shoe).toHaveCount(1);
      await shoe.getByRole('button', { name: locale.copy.common.add, exact: true }).click();
      await page.getByRole('link', { name: locale.copy.common.viewCart, exact: true }).click();
      await expect(page).toHaveURL(
        (url) => url.pathname === locale.path + links.routes.cart.slice(1) + '/',
      );
      await page.reload();
      await expect(page.locator('.order-line h3')).toHaveText(locale.copy.common.sneakers);
      expect([...dictionaries]).toEqual(['/conceoutlet/dictionaries/' + locale.code + '.json']);
    },
  );
}

test('changes the hydrated language and respects the language in a shared URL', async ({
  page,
}) => {
  await page.goto(locales[0].path);
  await page.locator('.language-trigger').click();
  await page.locator('.language-sheet button[lang="pt"]').click();
  await expect(page).toHaveURL((url) => url.pathname === locales[2].path);
  await expect(page.locator('.campaign-heading')).toContainText(pt.campaign.first);
  await page.goto(locales[1].path);
  await expect(page.locator('.route-loader')).toBeHidden();
  await expect(page.locator('.campaign-heading')).toContainText(en.campaign.first);
});
