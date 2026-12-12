import expected from './fixtures/storefront.es.json';
import publicLinks from '../packages/storefront/src/shared/locales/public-links.json';
import { test, expect } from '@playwright/test';

test('all twelve sections align and use the original photos', async ({ page }, info) => {
  await page.goto('/');
  await expect(page.locator('main section')).toHaveCount(12);
  const mobile = info.project.name === 'mobile';
  const hero = page.locator('#campaign .art:visible');
  await expect(hero).toContainText(expected.heroHeadline);
  expect(Math.round((await page.locator('main').boundingBox())!.height)).toBe(mobile ? 6314 : 5492);

  for (const section of ['collections', 'story', 'brands']) {
    const imgs = page.locator(
      '#' + section + ' .art:visible img:is([src$=".png"], [src$=".webp"])',
    );
    expect(await imgs.count()).toBeGreaterThan(0);

    for (const img of await imgs.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth))
        .toBeGreaterThan(50);
    }
  }

  await page.getByRole('button', { name: '05–08' }).click();
  await expect(page.getByRole('button', { name: expected.converseInquiry })).toBeVisible();
});

test('menu navigation preserves a saved theme and restores focus', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('conce.preferences', 'dark:es'));
  await page.goto('/');
  const open = page.getByRole('button', { name: expected.openMenu });
  await open.click();
  const menu = page.getByRole('dialog');
  await expect(menu).toBeVisible();
  expect(await menu.locator(':scope > div').evaluate((el) => el.getAnimations().length)).toBe(0);
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await expect(page.locator('[data-action=appearance]')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  await open.click();
  await page
    .locator('dialog a[href="' + publicLinks.routes.catalog + '"]:visible')
    .first()
    .click();
  await expect(page).toHaveURL(new RegExp(publicLinks.routes.catalog + '$'));
});

test('filters products, persists the cart on reload and completes demo checkout', async ({
  page,
}) => {
  await page.goto(publicLinks.routes.catalog);
  await page.getByRole('combobox', { name: expected.brand, exact: true }).click();
  await page.getByRole('option', { name: 'Nike', exact: true }).click();
  await expect(page.locator('article')).toHaveCount(1);
  await page.getByRole('button', { name: expected.sneakerSize39 }).click();
  await page.getByRole('button', { name: expected.increaseSneakerQuantity }).click();
  await page.getByRole('button', { name: expected.add, exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: expected.added })).toBeVisible();
  await page.getByRole('link', { name: expected.viewCart }).click();
  await expect(page).toHaveURL(new RegExp(publicLinks.routes.cart + '$'));
  await page.reload();
  await expect(page.locator('.summary .total')).toContainText('$69.980');
  await page.getByRole('link', { name: expected.continueToDelivery }).click();
  await page.getByRole('radio', { name: new RegExp(expected.shipping) }).check();
  await expect(page.locator('.summary .total')).toContainText('$73.970');
  await page.getByRole('link', { name: expected.continueToPayment }).click();
  await page.getByRole('button', { name: expected.confirmSimulation }).click();
  await expect(page.getByRole('heading', { name: expected.simulationCompleted })).toBeVisible();
});

test('wholesale inquiries require contact details and allow review before submission', async ({
  page,
}) => {
  await page.goto('/');
  await page.locator('[data-name="Campaign stamp"]:visible').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText(expected.wholesaleOrder);
  await dialog.getByRole('button', { name: expected.reviewMyOrder }).click();
  await expect(dialog.locator(':invalid').first()).toBeVisible();
  await dialog.getByRole('button', { name: expected.useSample }).click();
  await dialog.getByRole('button', { name: expected.reviewMyOrder }).click();
  await expect(dialog).toContainText(expected.reviewOrder);
  await dialog.getByRole('button', { name: expected.simulateConnectionFailure }).click();
  await expect(dialog).toContainText(expected.unconfirmed);
  await dialog.getByRole('button', { name: expected.retry }).click();
  await expect(dialog).toContainText(expected.requestReceived);
});

test('Spanish supplier inquiries can be previewed with a saved preference', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('conce.preferences', 'dark:es'));
  await page.goto('/');
  await expect(page.locator('#campaign .art:visible')).toContainText(expected.heroHeadline);
  await page.locator('#suppliers button:visible').first().click();
  await expect(page.getByRole('dialog')).toContainText(expected.offerInventory);
  await page.getByRole('button', { name: expected.useSample }).click();
  await page.getByRole('button', { name: expected.reviewMyLot }).click();
  await expect(page.getByRole('dialog')).toContainText(expected.privateSale);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('empty results offer a filter reset and the empty cart links to the catalog', async ({
  page,
}) => {
  await page.goto(publicLinks.routes.catalog);
  await page.getByRole('button', { name: expected.footwear }).click();
  await page.getByRole('combobox', { name: expected.brand, exact: true }).click();
  await page.getByRole('option', { name: 'GAP', exact: true }).click();
  await expect(page.getByText(expected.noProducts, { exact: false })).toBeVisible();
  await page.getByRole('button', { name: expected.clearFilters }).click();
  await expect(page.locator('article')).toHaveCount(4);
  await page.getByRole('link', { name: expected.viewCart }).click();
  await expect(page.getByRole('heading', { name: expected.emptyCart })).toBeVisible();
});

for (const theme of ['light', 'dark']) {
  test(`the order details action keeps its secondary colors in the ${theme} theme`, async ({
    page,
  }) => {
    await page.addInitScript(
      (value) => localStorage.setItem('conce.preferences', value),
      theme + ':es',
    );
    await page.goto('/');
    await expect(page.locator('[data-theme]')).toHaveAttribute('data-theme', theme);
    await page.locator('.campaign-action:visible').click();
    const dialog = page.getByRole('dialog');
    const action = dialog.getByRole('button', { name: expected.addOrderDetails });

    const expectSecondaryColors = async () => {
      await expect(action).toHaveCSS('background-color', 'rgb(23, 23, 25)');
      await expect(action).toHaveCSS('color', 'rgb(255, 255, 255)');
    };

    await expectSecondaryColors();
    await action.hover();
    await expect(action).toHaveAttribute('data-press-state', 'hover');
    await expectSecondaryColors();
    await expect(action).toHaveCSS('box-shadow', / 6px 6px 0px 0px$/);
    const buttonBox = (await action.boundingBox())!;
    const pageBox = (await dialog.locator('.form-window').boundingBox())!;
    expect(buttonBox.x + buttonBox.width + 6).toBeLessThanOrEqual(pageBox.x + pageBox.width);
    await page.mouse.move(0, 0);
    const submit = dialog.locator('.primary');
    await submit.hover();
    await expect(submit).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await expect(submit).toHaveCSS('color', 'rgb(23, 23, 25)');
    await submit.focus();
    await page.keyboard.press('Tab');
    await expect(action).toBeFocused();
    await expect(action).toHaveCSS('outline-style', 'solid');
    await expectSecondaryColors();
    await page.keyboard.press('Enter');
    await expect(dialog.getByRole('heading', { name: expected.wholesaleOrder })).toBeVisible();
  });
}

test('inquiry inputs match the Figma design and accept typing', async ({ page }, info) => {
  await page.goto('/');
  await page.locator('.campaign-action:visible').click();
  await page.getByRole('button', { name: expected.requestCallback }).click();
  const name = page.getByRole('textbox', { name: new RegExp(expected.name) });
  const family = await page
    .locator('.campaign-heading')
    .evaluate((el) => getComputedStyle(el).fontFamily);
  const form = page.getByRole('dialog');
  await expect(form.getByRole('heading')).toHaveCSS('font-family', family);
  await expect(name).toHaveCSS('font-family', family);
  expect(await name.evaluate((el) => getComputedStyle(el, '::placeholder').fontFamily)).toBe(
    family,
  );
  await expect(name).toHaveCSS('font-stretch', '100%');
  await expect(form.getByRole('heading')).toHaveCSS('font-stretch', '40%');
  await expect(name).toHaveCSS('border-left-color', 'rgb(200, 0, 18)');
  expect((await name.boundingBox())!.height).toBeCloseTo(
    info.project.name === 'mobile' ? 39 : 46,
    0,
  );
  await name.fill('María Soto');
  await page.getByRole('textbox', { name: /WhatsApp/ }).fill('+56912345678');
  await page.getByRole('button', { name: expected.requestContact }).click();
  await expect(page.getByRole('dialog')).toContainText('María Soto');
});

test('canceling keyboard brand selection preserves the previous value', async ({ page }) => {
  await page.goto(publicLinks.routes.catalog);
  await expect(page.locator('.route-loader')).toBeHidden();
  const brand = page.getByRole('combobox', { name: expected.brand, exact: true });
  await brand.focus();
  await page.keyboard.press('Enter');
  await expect(brand).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(brand).toContainText('Nike');
  await expect(page.locator('article')).toHaveCount(1);
  await brand.press('Enter');
  await brand.press('End');
  await brand.press('Escape');
  await expect(brand).toBeFocused();
  await expect(brand).toContainText('Nike');
});

test('the maximalist header and navigation omit appearance controls', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-action="appearance"]')).toHaveCount(0);
  await page.getByRole('button', { name: expected.openMenu }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.locator('[data-action="appearance"]')).toHaveCount(0);
  await expect(page.locator('dialog a:visible').first()).toBeVisible();
});

test('the hero, menu and form work when photos are blocked', async ({ page }) => {
  await page.route(/\.(?:png|webp|avif)(?:\?|$)/, (route) => route.abort());
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: new RegExp(expected.heroHeadline) }),
  ).toBeVisible();
  await page.getByRole('button', { name: expected.openMenu }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('.campaign-stamp').click();
  const field = page.getByRole('textbox', { name: new RegExp(expected.contactName) });
  await field.fill('Daniela');
  await expect(field).toHaveValue('Daniela');
});

test('ultrawide hero cards open the clothing or footwear selection', async ({ page }) => {
  await page.setViewportSize({ width: 3440, height: 1440 });
  await page.goto('/');
  const cover = page.locator('#campaign');

  for (const [line, group] of [
    ['Jeans', expected.clothing],
    [expected.hoodies, expected.clothing],
    [expected.footwear, expected.footwear],
  ]) {
    const card = cover.getByRole('button', { name: expected.askSizesPrefix + line, exact: true });
    await card.click({ timeout: 3500 });
    const dialog = page.getByRole('dialog', { name: group, exact: true });
    await expect(dialog).toBeVisible();
    await dialog
      .getByRole('button', {
        name: group === expected.footwear ? new RegExp(expected.sneakers) : /Jeans/,
      })
      .click();
    await expect(dialog.getByRole('button', { name: expected.selectionInquiry })).toBeEnabled();
    await page.keyboard.press('Escape');
    await expect(card).toBeFocused();
  }

  await cover.getByRole('link', { name: expected.viewCatalog }).click();
  await expect(page).toHaveURL(new RegExp(publicLinks.routes.catalog + '$'));
});

test('published collection, filtered catalog and product image URLs remain accessible', async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(expected.publishedCollectionsAnchor);
  const collection = page.locator('#collections');
  await expect(collection).toBeInViewport();
  await expect
    .poll(() => collection.evaluate((section) => Math.abs(section.getBoundingClientRect().top)))
    .toBeLessThan(2);

  await page.goto(expected.publishedFootwearLink);
  await expect(page.locator('article.product')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: expected.sneakers })).toBeVisible();
  await expect(page.getByRole('button', { name: expected.footwear })).toHaveAttribute(
    'aria-pressed',
    'true',
  );

  const photo = await request.get(expected.publishedShoePhoto);
  expect(photo.ok()).toBe(true);
  expect(photo.headers()['content-type']).toContain('image/png');
});

test('community reels open one player on demand and return focus to their poster', async ({
  page,
  context,
}) => {
  const reels = ['DWrrPwkAWVO', 'DWpQ2zwj3Dv', 'DXwyPCIxn3g', 'DW7b-5agTs4', 'DY-g_P-Bcdt'];
  const requested: string[] = [];
  await page.route('https://www.instagram.com/reel/*/embed/', async (route) => {
    requested.push(route.request().url());
    await route.fulfill({ contentType: 'text/html', body: '<main>Video player</main>' });
  });
  await page.goto('/');
  const posters = page.locator('#community .art:visible button[aria-haspopup="dialog"]');
  await expect(posters).toHaveCount(reels.length);
  expect(requested).toHaveLength(0);

  for (const [index, id] of reels.entries()) {
    const poster = posters.nth(index);
    await poster.click();
    const dialog = page.getByRole('dialog');
    const player = dialog.locator('iframe');
    const source = 'https://www.instagram.com/reel/' + id + '/embed/';
    await expect(player).toHaveAttribute('src', source);
    await expect(player.contentFrame().getByRole('main')).toBeVisible();
    expect(requested.at(-1)).toBe(source);

    if (index === 0) {
      await page.keyboard.press('Escape');
    } else {
      await dialog.getByRole('button').first().click();
    }

    await expect(page.locator('.community-player iframe')).toHaveCount(0);
    await expect(poster).toBeFocused();
  }

  expect(context.pages()).toHaveLength(1);
  expect(requested).toHaveLength(reels.length);
});
