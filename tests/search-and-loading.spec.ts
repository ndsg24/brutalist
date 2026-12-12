import { expect, test } from '@playwright/test';

import publicLinks from '../packages/storefront/src/shared/locales/public-links.json';
import copy from './fixtures/localized-inquiries.json';

test.describe('Server-rendered storefront', () => {
  test.use({ javaScriptEnabled: false });

  test('shows the cover, store information and catalog links without JavaScript', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.locator('.route-loader')).toBeHidden();
    await expect(page.locator('.campaign-heading')).toBeVisible();
    await expect(page.locator('#store')).toContainText('Lincoyán 877');
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText())[
      '@graph'
    ];
    const shop = graph.find((node: { '@type': string }) => node['@type'] === 'ClothingStore');
    expect(shop.address.streetAddress).toBe('Lincoyán 877');
    const faq = graph.find((node: { '@type': string }) => node['@type'] === 'FAQPage');

    for (const question of faq.mainEntity) {
      await expect(page.locator('#questions .art:visible')).toContainText(
        question.acceptedAnswer.text,
      );
    }

    const homeTitle = await page.title();
    await page.locator('.campaign-catalog').click();
    await expect(page).toHaveURL(new RegExp(publicLinks.routes.catalog + '$'));
    await expect(page.locator('article.product').first()).toBeVisible();
    await expect(page).not.toHaveTitle(homeTitle);
  });

  test('serves the language in a shared catalog URL even with a different saved cookie', async ({
    page,
    context,
    baseURL,
  }) => {
    await context.addCookies([{ name: 'conce.language', value: 'pt', url: baseURL! }]);
    await page.goto(publicLinks.routes.catalog + '?lang=en');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('.catalog-hero h1')).toHaveText(copy.en.catalog);
    await expect(page.locator('.route-loader')).toBeHidden();
  });
});

test('releases the hydrated cover while a noncritical document resource is pending', async ({
  page,
}) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  // This real image request holds window.load. It is independent of the cover.
  await page.route('**/delayed-decoration.svg', async (route) => {
    await gate;
    await route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg"/>',
    });
  });
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const image = new Image();
      image.src = '/delayed-decoration.svg';
      image.hidden = true;
      document.body.append(image);
    });
  });

  try {
    const pending = page.waitForRequest('**/delayed-decoration.svg');
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await pending;
    await expect(page.locator('.route-loader')).toBeHidden();
    await page.locator('.campaign-stamp').click();
    await expect(page.getByRole('dialog').locator('input[name="name"]')).toBeVisible();
    expect(await page.evaluate(() => document.readyState)).not.toBe('complete');
  } finally {
    release();
  }
});
