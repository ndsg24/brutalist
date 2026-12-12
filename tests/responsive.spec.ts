import expected from './fixtures/storefront.es.json';
import publicLinks from '../packages/storefront/src/shared/locales/public-links.json';
import { expect, test, type Locator } from '@playwright/test';

const screens = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [480, 320],
  [568, 320],
  [600, 800],
  [767, 900],
  [768, 1024],
  [844, 390],
  [1024, 768],
  [1100, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1680, 720],
  [1920, 900],
  [1920, 1080],
  [2560, 1440],
  [2672, 1522],
  [4096, 1152],
  [2560, 1080],
  [3440, 1440],
  [3840, 1600],
  [3840, 2160],
  [5120, 1440],
] as const;

for (const [width, height] of screens) {
  test(`hero and catalog adapt to ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(page.locator('.route-loader')).toBeHidden();
    const campaign = page.locator('#campaign .art:visible');
    const cta = campaign.locator('button[data-action="whatsapp"]');
    const menu = page.getByRole('button', { name: expected.openMenu });
    const ctaBox = (await cta.boundingBox())!;
    const menuBox = (await menu.boundingBox())!;
    const bottom = await campaign.evaluate((el) => el.getBoundingClientRect().bottom);
    expect
      .soft(Math.abs(bottom - height), 'hero ends at the bottom of the viewport')
      .toBeLessThanOrEqual(1);

    if (width > height && width <= 740 && height <= 360) {
      await cta.scrollIntoViewIfNeeded();
      await cta.click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
    } else {
      expect
        .soft(ctaBox.y + ctaBox.height, 'primary action above the fold')
        .toBeLessThanOrEqual(height);
    }

    expect.soft(menuBox.height, 'navigation hit target').toBeGreaterThanOrEqual(40);
    expect
      .soft(
        await cta.evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
        'legible action label',
      )
      .toBeGreaterThanOrEqual(14);
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
    const frame = (await campaign.boundingBox())!;
    const panoramic = width >= 1600 && width * 9 >= height * 21;
    const prints = campaign.locator('.collection-print:visible');
    await expect(prints).toHaveCount(panoramic ? 3 : 0);
    await expect(campaign.locator('.campaign-catalog:visible')).toHaveCount(1);
    const photoBounds = (await campaign.locator('.campaign-image').boundingBox())!;
    expect(photoBounds.height, 'the photograph retains a usable crop').toBeGreaterThan(125);
    const source = await campaign
      .locator('.campaign-image img')
      .evaluate((img: HTMLImageElement) => img.currentSrc);
    expect(source.includes('/design/panoramic/')).toBe(panoramic);

    if (!panoramic) {
      const loads = await page.evaluate(() =>
        performance
          .getEntriesByType('resource')
          .map((entry) => new URL(entry.name).pathname)
          .filter((path) => path.startsWith('/design/panoramic/')),
      );
      // Wide desktops share the rack photo source. Other sections use their classic crops.
      const unexpected =
        width > 1440 ? loads.filter((path) => !path.startsWith('/design/panoramic/rack-')) : loads;
      expect(unexpected).toEqual([]);
    }

    for (const print of await prints.all()) {
      const inFront = await print.evaluate((el) => {
        const box = el.getBoundingClientRect();

        return el.contains(
          document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2),
        );
      });
      expect.soft(inFront, 'each visible card accepts input').toBe(true);
    }

    if (width > 1440) {
      expect
        .soft(frame.width, 'hero uses the available 16:9 width')
        .toBeGreaterThanOrEqual(Math.min(width * 0.82, 3000));

      if (panoramic) {
        expect.soft(frame.width, 'Figma collage width').toBe(Math.min(width, 3440));
      } else {
        expect.soft(frame.width).toBeCloseTo(Math.min(3264, Math.max(1440, width * 0.88)), 0);
        const photo = (await campaign.locator('.campaign-image img').boundingBox())!;
        const title = (await campaign.locator('.campaign-heading').boundingBox())!;
        expect.soft(title.x + title.width).toBeLessThanOrEqual(photo.x + 1);
      }

      const guide = page.locator('#purchase-guide .desktop-art');
      const heading = await guide.locator('[data-name$="Desktop"] > p').boundingBox();
      const step = await guide.locator('[data-name="Step 01"]').boundingBox();
      expect
        .soft(step!.y, 'all three steps share a row below the heading')
        .toBeGreaterThanOrEqual(heading!.y + heading!.height + 12);
      const size = await page
        .locator('#story .desktop-art .story-copy > p:last-of-type')
        .evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
      const portrait = (await page
        .locator('#story .desktop-art [data-name^="Portrait"]')
        .boundingBox())!;
      expect(
        portrait.width / portrait.height,
        'portrait preserves face and shoulders',
      ).toBeLessThanOrEqual(1.41);
      const link = page.locator('#story .desktop-art a[href="#store"]');
      await link.scrollIntoViewIfNeeded();
      expect(
        await link.evaluate((el) => {
          const b = el.getBoundingClientRect();

          return el.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2));
        }),
        'store link fits without clipping',
      ).toBeTruthy();

      for (const photo of await page
        .locator('#collections .desktop-art a[data-name^="Photo"]')
        .all()) {
        const outer = (await photo.boundingBox())!;
        const frame = (await page.locator('#collections .desktop-art').boundingBox())!;
        expect(outer.y).toBeGreaterThanOrEqual(frame.y);
        expect(outer.x + outer.width).toBeLessThanOrEqual(frame.x + frame.width + 1);
        expect(outer.y + outer.height).toBeLessThanOrEqual(frame.y + frame.height + 1);
      }

      expect.soft(size, 'desktop text legibility').toBeGreaterThanOrEqual(18);
      expect.soft(size, 'body text stays within the desktop scale').toBeLessThanOrEqual(26);
    } else {
      expect.soft(frame.width).toBe(width);
    }

    if (width >= 700) {
      const rows = await page.locator('main.editorial > section').evaluateAll((sections) =>
        sections.map((el) => {
          const { top, bottom } = el.getBoundingClientRect();

          return { id: el.id, top, bottom };
        }),
      );
      rows.slice(1).forEach((row, i) => {
        if (panoramic && width >= 2500 && (row.id === 'story' || row.id === 'questions')) {
          expect.soft(row.top, 'related sections share the spread').toBeCloseTo(rows[i].top, 0);

          return;
        }

        expect
          .soft(row.top, 'sections follow one another')
          .toBeGreaterThanOrEqual(rows[i].bottom - 1);
      });
    }

    expect.soft(frame.x, 'centered columns').toBeCloseTo((width - frame.width) / 2, 0);
    const stamp = (await campaign.locator('.campaign-stamp').boundingBox())!;
    expect.soft(stamp.x).toBeGreaterThanOrEqual(frame.x);
    expect.soft(stamp.x + stamp.width).toBeLessThanOrEqual(frame.x + frame.width + 1);
    await menu.scrollIntoViewIfNeeded();
    await menu.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.goto(publicLinks.routes.catalog);
    await page.evaluate(() => document.fonts.ready);
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
    const cards = page.locator('article.product');

    if (width >= 1600 && width / height >= 2) {
      const shelf = await page.locator('.product-grid').boundingBox();
      const filters = await page.locator('.filters').boundingBox();
      expect
        .soft(filters!.x + filters!.width, 'filters sit alongside the product grid')
        .toBeLessThanOrEqual(shelf!.x);
    }

    const cardWidth = (await cards.first().boundingBox())!.width;

    if (width >= 600) {
      expect
        .soft(cardWidth, 'cards remain usable at intermediate widths')
        .toBeGreaterThanOrEqual(200);
    }

    expect.soft(cardWidth, 'product photo width is capped').toBeLessThanOrEqual(400);

    for (const card of await cards.all()) {
      const add = card.getByRole('button', { name: expected.add });
      const inside = (await add.boundingBox())!;
      const outer = (await card.boundingBox())!;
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
  test(`order summary and actions fit at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(() =>
      localStorage.setItem(
        'conce.cart.v1',
        JSON.stringify([{ sku: 'NK-ZAP-01', size: '39', quantity: 2 }]),
      ),
    );

    for (const route of [
      publicLinks.routes.cart,
      publicLinks.routes.delivery,
      publicLinks.routes.payment,
    ]) {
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

for (const [width, height] of [
  [390, 844],
  [1440, 900],
  [3440, 1440],
]) {
  test(`inquiry opens over the page at ${width} × ${height}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const trigger = page.locator('.campaign-stamp');
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: expected.wholesaleOrder });
    const bounds = (await dialog.boundingBox())!;
    expect(bounds.y).toBeGreaterThanOrEqual(12);

    if (width === 390) {
      expect(bounds.x).toBe(0);
      expect(bounds.width).toBe(width);
      expect(bounds.y + bounds.height).toBeCloseTo(height, 0);
    } else {
      expect(bounds.x).toBeGreaterThanOrEqual(12);
      expect(bounds.x * 2 + bounds.width).toBeCloseTo(width, 0);
      expect(bounds.y * 2 + bounds.height).toBeCloseTo(height, 0);
      expect(bounds.width).toBeLessThanOrEqual(920);
    }

    await expect(dialog.locator('.form-pager')).toBeHidden();
    expect(await dialog.evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0);
    await page.mouse.click(5, 5);
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
}

test('mobile inquiry flows stay docked through form changes and rotation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const dialog = page.getByRole('dialog');

  const expectSheet = async () => {
    await expect
      .poll(() =>
        dialog.evaluate((el) => {
          const { left, right, top, bottom } = el.getBoundingClientRect();
          const viewport = window.visualViewport!;

          return (
            left === 0 &&
            Math.abs(right - viewport.width) < 1 &&
            top >= viewport.offsetTop + 23 &&
            Math.abs(bottom - viewport.offsetTop - viewport.height) < 1 &&
            el.scrollHeight === el.clientHeight
          );
        }),
      )
      .toBe(true);
  };

  await page.locator('.campaign-action').click();
  await expectSheet();
  await dialog.getByRole('button', { name: expected.requestCallback }).click();
  await expectSheet();
  await dialog.locator('input[name="name"]').fill('Taylor');
  await page.setViewportSize({ width: 844, height: 390 });
  await expectSheet();
  await expect(dialog.locator('input[name="name"]')).toHaveValue('Taylor');
  await dialog.locator('.inquiry-bar button').click();
  await page.locator('#suppliers button:visible').click();
  await expectSheet();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('a compact inquiry preserves input and reveals the first invalid field across pages', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  await page.locator('.campaign-stamp').click();
  const dialog = page.getByRole('dialog');
  const pager = dialog.locator('.form-pager');
  const name = dialog.locator('input[name="name"]');
  const detail = dialog.locator('input[name="detail"]');
  const submit = dialog.getByRole('button', { name: expected.reviewMyOrder });
  const reachable = (control: Locator) =>
    control.evaluate((el) => {
      const rect = el.getBoundingClientRect();

      return el.contains(
        document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2),
      );
    });
  await expect(pager).toBeVisible();
  await name.fill('Taylor');
  await pager.getByRole('button').last().click();
  await expect.poll(() => reachable(detail)).toBe(true);
  await detail.fill('Denim');
  await pager.getByRole('button').first().click();
  await expect.poll(() => reachable(name)).toBe(true);
  await expect(name).toHaveValue('Taylor');
  await pager.getByRole('button').last().click();
  await submit.click();
  const phone = dialog.locator('input[name="phone"]');
  await expect(phone).toBeFocused();
  await expect.poll(() => reachable(phone)).toBe(true);
  await page.setViewportSize({ width: 320, height: 340 });
  await expect.poll(() => reachable(phone)).toBe(true);
  expect(await dialog.evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0);
  await expect(detail).toHaveValue('Denim');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('controls work in dark mode at 32:9', async ({ page }) => {
  await page.setViewportSize({ width: 5120, height: 1440 });
  await page.addInitScript(() => localStorage.setItem('conce.preferences', 'dark:es'));
  await page.goto('/');
  await expect(page.locator('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: '05–08' }).click();
  await expect(page.getByRole('button', { name: expected.converseInquiry })).toBeVisible();
  await page
    .locator('#purchase-guide a[href="' + publicLinks.routes.catalog + '"]:visible')
    .click();
  await expect(page).toHaveURL(new RegExp(publicLinks.routes.catalog + '$'));
  await expect(page.locator('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  const size = page.getByRole('combobox', { name: expected.size, exact: true });
  await size.click();
  await page.getByRole('option', { name: '39', exact: true }).click();
  await expect(page.locator('article.product')).toHaveCount(1);
});

test('the hero responds to monitor changes and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 3440, height: 1440 });
  await page.goto('/');
  const cards = page.locator('.collection-print');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.campaign-plate')).toHaveCSS('transform', 'none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(cards.first()).toHaveCSS('animation-name', 'none');
  await expect(cards.first()).toHaveCSS('transition-duration', '0s');
  await page.setViewportSize({ width: 2560, height: 1440 });
  await expect(cards.first()).toBeHidden();
  await expect(page.locator('.campaign-action-label')).toBeVisible();
  await page.setViewportSize({ width: 3440, height: 1440 });
  await expect(cards.first()).toBeVisible();
});

test('the ribbon and rack photo reach both edges outside the panoramic layout', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const ribbon = page.locator('#news .art:visible a');
  const rack = page.locator('#brands .art:visible');
  const photo = rack.locator('[data-name="Rack / garments"] img');

  for (const [width, height] of [
    [390, 844],
    [600, 800],
    [1680, 945],
    [2560, 1440],
    [3840, 2160],
  ]) {
    await page.setViewportSize({ width, height });
    await ribbon.evaluate((node) => node.scrollIntoView({ block: 'start', behavior: 'instant' }));

    for (const surface of [ribbon, photo, rack.locator('[data-name="Reading contrast"]')]) {
      const box = (await surface.boundingBox())!;
      expect(box.x).toBeCloseTo(0, 1);
      expect(box.width).toBeCloseTo(width, 1);
    }

    const red = (await ribbon.locator(':scope > div').boundingBox())!;
    expect(red.x).toBeCloseTo(0, 1);
    expect(
      await ribbon.evaluate((node) =>
        node.contains(
          document.elementFromPoint(1, node.getBoundingClientRect().top + node.clientHeight / 2),
        ),
      ),
    ).toBe(true);

    if (width > 1440) {
      await photo.evaluate((img: HTMLImageElement) => img.decode());
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.currentSrc))
        .toMatch(/rack-\d+\.webp$/);
      const innerWidth = Math.min(2304, Math.max(1440, 0.88 * width));
      const headline = (await rack.locator('[data-name="Headline"]').boundingBox())!;
      expect(headline.x).toBeCloseTo((width - innerWidth) / 2 + (62 * innerWidth) / 1440, 0);
    }
  }
});

test('the catalog ribbon spans both edges and links to the rack on ultrawide screens', async ({
  page,
}) => {
  for (const [width, inset] of [
    [3440, 466],
    [5120, 1168],
  ]) {
    await page.setViewportSize({ width, height: 1440 });
    await page.goto('/');
    const ribbon = page.locator('#news');
    const rack = page.locator('#brands .desktop-art');
    const top = (await ribbon.boundingBox())!;
    const photo = (await rack.locator('[data-name="Rack / garments"]').boundingBox())!;
    const title = (await rack.locator('[data-name="Headline"]').boundingBox())!;
    const ranges = rack.locator('[data-name="Browse all 16 brands"]');
    const tape = ribbon.getByRole('link');
    const red = tape.locator(':scope > div');
    const categories = tape.locator(':scope > p');
    const origin = (width - 1728) / 2;
    const panel = (await red.boundingBox())!;
    expect([top.x, top.width, panel.x]).toEqual([0, width, 0]);
    expect(top.height).toBeCloseTo(134.4, 1);
    expect(panel.height).toBeCloseTo(top.height, 1);
    expect(panel.width).toBeCloseTo(origin + 439.2, 1);
    const label = (await red.locator('p').boundingBox())!;
    expect(label.x + label.width / 2).toBeCloseTo(origin + 219.6, 1);
    expect((await categories.boundingBox())!.x).toBeCloseTo(origin + 487.2, 1);
    await expect(tape).toHaveCSS('background-color', 'rgb(16, 16, 17)');
    await expect(red).toHaveCSS('background-color', 'rgb(200, 0, 18)');
    await expect(red.locator('p')).toHaveCSS('font-size', '42px');
    await expect(categories).toHaveCSS('font-size', '43px');
    expect([photo.x, photo.width, photo.height]).toEqual([0, width, 734]);
    expect(photo.y - top.y).toBeCloseTo(top.height, 1);
    expect(title.x).toBe(inset);
    expect((await ranges.boundingBox())!.x).toBe(inset);
    await expect(rack.getByRole('link', { name: expected.viewCatalog })).toHaveCount(0);

    for (const [range, brand] of [
      ['05–08', 'Converse'],
      ['09–12', 'HOKA'],
      ['13–16', 'Umbro'],
      ['01–04', 'Levi’s'],
    ]) {
      await ranges.getByRole('button', { name: range, exact: true }).click();
      await rack.getByRole('button', { name: expected.inquireAbout + brand }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
    }

    await ribbon.getByRole('link').click();
    await expect(page).toHaveURL(new RegExp(publicLinks.routes.catalog + '$'));
  }
});

test('the rack responds to entry, group changes and tag focus', async ({ page }) => {
  await page.setViewportSize({ width: 3440, height: 1440 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const rack = page.locator('#brands .desktop-art');
  const live = rack.locator('.rack-slide:not([inert]) button[data-brand-slot]').first();
  await page.locator('#news').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  const motion = (id: string) =>
    expect
      .poll(() =>
        live.evaluate(
          (el, name) => el.getAnimations().some((animation) => animation.id === name),
          id,
        ),
      )
      .toBe(true);
  await motion('rack-arrival');
  const range = (name: string) => rack.getByRole('button', { name, exact: true });
  await range('05–08').click();
  await motion('rack-turn');
  await range('13–16').click();
  await expect(live).toHaveAccessibleName(expected.umbroInquiry);
  await range('01–04').focus();
  const focusedTag = rack.getByRole('button', { name: expected.zappaInquiry });
  const tagHandle = await focusedTag.elementHandle();
  await Promise.all([
    page.waitForFunction(
      (el) =>
        el?.matches(':focus') &&
        el.getAnimations().some((animation) => animation.id === 'rack-touch') &&
        el
          .querySelector('.barcode-reader')
          ?.getAnimations()
          .some((animation) => animation.id === 'read-barcode'),
      tagHandle,
    ),
    page.keyboard.press('Shift+Tab'),
  ]);
  await expect(focusedTag).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(focusedTag).toBeFocused();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await range('01–04').click();
  await expect(live).toHaveAccessibleName(expected.levisInquiry);
  await expect.poll(() => live.evaluate((el) => el.getAnimations().length)).toBe(0);
});

test('the carousel supports dragging a tag, trackpad scrolling and keyboard navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 3440, height: 1440 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const rail = page.getByRole('region', { name: expected.brandCarousel });
  await rail.scrollIntoViewIfNeeded();
  const first = rail.getByRole('button', { name: expected.levisInquiry });
  const box = (await first.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 160, y + 3, { steps: 12 });
  await page.mouse.up();
  await expect(page.getByRole('button', { name: '05–08' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await rail.hover();
  await page.mouse.wheel((await rail.boundingBox())!.width, 0);
  await expect(page.getByRole('button', { name: '09–12' })).toHaveAttribute('aria-pressed', 'true');
  await rail.focus();
  await page.keyboard.press('End');
  await expect(rail.getByRole('button', { name: expected.zappaInquiry })).toBeInViewport();
  await page.keyboard.press('Home');
  await expect(first).toBeInViewport();
  await first.click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

for (const [width, height] of [
  [320, 568],
  [1440, 900],
  [3440, 1440],
]) {
  test(`brand controls wrap in both directions and preserve tag selection at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const rack = page.locator('#brands');
    const controls = rack.getByRole('group', { name: expected.brandCarousel });
    const previous = controls.getByRole('button', { name: expected.previousBrands });
    const next = controls.getByRole('button', { name: expected.nextBrands });
    await expect(controls.getByRole('button', { name: expected.playBrands })).toBeVisible();
    await previous.click();
    await expect(rack.getByRole('button', { name: '13–16' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await next.click();
    await expect(rack.getByRole('button', { name: '01–04' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await next.press('Enter');
    await expect(next).toBeFocused();
    await rack.getByRole('button', { name: expected.converseInquiry }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });
}

test('brand autoplay waits for the rack, gives control to the reader and can resume', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.clock.install();
  await page.goto('/');
  await expect(page.locator('.route-loader')).toBeHidden();
  const rack = page.locator('#brands');
  const active = (range: string) =>
    expect(rack.getByRole('button', { name: range })).toHaveAttribute('aria-pressed', 'true');
  await page.clock.fastForward(7500);
  await active('01–04');
  await rack.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const rail = rack.getByRole('region', { name: expected.brandCarousel });
  await rail.hover();
  await page.clock.fastForward(7500);
  await active('01–04');
  await page.mouse.move(0, 0);
  await page.clock.fastForward(7500);
  await active('05–08');
  await rack.getByRole('button', { name: expected.pauseBrands }).click();
  await page.clock.fastForward(7500);
  await active('05–08');
  await rack.getByRole('button', { name: expected.playBrands }).click();
  await page.clock.fastForward(7500);
  await active('09–12');
  await rail.focus();
  await page.clock.fastForward(7500);
  await active('09–12');
  await expect(rack.getByRole('button', { name: expected.playBrands })).toBeVisible();
});

test('a reader can scroll vertically into the rack on a short touch screen and let it play', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 568, height: 320 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'no-preference',
  });

  try {
    await page.clock.install();
    await page.goto('/');
    await expect(page.locator('.route-loader')).toBeHidden();
    await page
      .locator('#brands')
      .evaluate((rack) => rack.scrollIntoView({ block: 'center', behavior: 'instant' }));
    const touch = await page.context().newCDPSession(page);
    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: 280, y: 245 }],
    });
    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: 280, y: 200 }],
    });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    const rack = page.locator('#brands');
    await expect(rack.getByRole('button', { name: expected.pauseBrands })).toBeVisible();
    await page.clock.fastForward(7600);
    await expect(rack.getByRole('button', { name: '05–08' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  } finally {
    await page.close();
  }
});

test('visible landing photos have enough pixels at 5120 × 1440 and 2× density', async ({
  browser,
}) => {
  const page = await browser.newPage({
    viewport: { width: 5120, height: 1440 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
  });

  try {
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const soft = await page.evaluate(async () => {
      const missing: string[] = [];

      for (const img of Array.from(
        document.querySelectorAll<HTMLImageElement>('.editorial picture > img'),
      )) {
        if (!img.checkVisibility() || !img.currentSrc.includes('/panoramic/')) {
          continue;
        }

        img.loading = 'eager';
        await img.decode();
        const raw = new Image();
        raw.src = img.currentSrc;
        await raw.decode();

        if (
          raw.naturalWidth + 2 < img.clientWidth * devicePixelRatio ||
          raw.naturalHeight + 2 < img.clientHeight * devicePixelRatio
        ) {
          missing.push(raw.src.split('/').pop()!);
        }
      }

      return missing;
    });
    expect(soft).toEqual([]);
  } finally {
    await page.close();
  }
});

test('the cart opens directly from the masthead and the catalog link responds to keyboard and pointer', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.route-loader')).toBeHidden();

  const cart = page.locator('.masthead .masthead-cart');
  await expect(cart).toHaveAccessibleName(expected.myCart);
  await cart.focus();
  await expect(cart).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(publicLinks.routes.cart + '$'));
  await expect(page.getByRole('heading', { name: expected.emptyCart })).toBeVisible();
  await page.goBack();
  await expect(page.locator('.route-loader')).toBeHidden();

  const action = page.locator('.campaign-catalog');
  await action.hover();
  await expect(action).toHaveCSS('background-color', 'rgb(200, 0, 18)');
  await expect(action).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.mouse.move(0, 0);
  await page.keyboard.press('Tab');
  await action.focus();
  await expect(action).toHaveCSS('background-color', 'rgb(200, 0, 18)');
  await expect(action).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(publicLinks.routes.catalog + '$'));
});

test('the ribbon animates on entry and remains usable with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 3440, height: 1440 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('.route-loader')).toBeHidden();
  const tape = page.locator('#news');
  await expect(tape).not.toHaveAttribute('data-entered', '');
  const line = tape.locator('.desktop-art a > p');
  await Promise.all([
    page.waitForFunction(
      () => !!document.querySelector<HTMLElement>('#news .desktop-art a > p')?.style.transform,
    ),
    tape.evaluate((el) => el.scrollIntoView({ behavior: 'instant' })),
  ]);
  await expect(tape).toHaveAttribute('data-entered', '');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(line).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.campaign-heading > span').first()).toHaveCSS(
    'animation-name',
    'none',
  );
  await tape.getByRole('link').click();
  await expect(page).toHaveURL(new RegExp(publicLinks.routes.catalog + '$'));
  const catalogTitle = page.locator('.catalog-hero h1');
  await expect(catalogTitle).toHaveCSS('animation-name', 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect
    .poll(() => catalogTitle.evaluate((node) => (node as HTMLElement).style.transform), {
      intervals: [16, 32],
    })
    .toContain('translate');
});

for (const [width, height] of screens) {
  test(`editorial motion and brand switching work at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await expect(page.locator('.campaign-exposure')).toHaveCSS('mask-image', /campaign-shoe-cut/);
    const art = page.locator('#brands .art:visible');
    const rail = art.getByRole('region', { name: expected.brandCarousel });
    await expect(rail).toBeVisible();
    await rail.scrollIntoViewIfNeeded();
    await expect(page.locator('#brands')).toHaveAttribute('data-rack-entered', '');
    await rail.focus();
    // Sample the brief paper turn in the browser from the moment the key is pressed.
    await Promise.all([
      page.waitForFunction(
        (label) =>
          Array.from(document.querySelectorAll('#brands [data-brand-slot]')).some(
            (tag) =>
              tag.getAttribute('aria-label') === label &&
              tag.getAnimations().some((animation) => animation.id === 'rack-turn'),
          ),
        expected.converseInquiry,
      ),
      page.keyboard.press('ArrowRight'),
    ]);
    const second = art.getByRole('button', { name: '05–08', exact: true });
    await expect(second).toHaveAttribute('aria-pressed', 'true');
    const tag = rail.getByRole('button', { name: expected.converseInquiry, exact: true });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('.campaign-plate')).toHaveCSS('transform', 'none');
    await expect(page.locator('.campaign-copy')).toHaveCSS('animation-name', 'none');
    await expect.poll(() => tag.evaluate((n) => n.getAnimations().length)).toBe(0);
    await tag.click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });
}

test('the visible group survives rotation and monitor changes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.route-loader')).toBeHidden();
  const rail = page.getByRole('region', { name: expected.brandCarousel });
  await rail.focus();
  await page.keyboard.press('ArrowRight');

  for (const [width, height] of [
    [844, 390],
    [3440, 1440],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(
      page.locator('#brands .art:visible').getByRole('button', { name: '05–08', exact: true }),
    ).toHaveAttribute('aria-pressed', 'true');
    await expect
      .poll(() =>
        rail.evaluate((n) =>
          Math.abs(n.children[1].getBoundingClientRect().left - n.getBoundingClientRect().left),
        ),
      )
      .toBeLessThan(2);
  }
});

test.describe('touch screen', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
  test('tapping a brand during a group change opens its inquiry', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const rail = page.getByRole('region', { name: expected.brandCarousel });
    await rail.scrollIntoViewIfNeeded();
    await rail.focus();
    await page.keyboard.press('ArrowRight');
    await rail.getByRole('button', { name: expected.converseInquiry, exact: true }).tap();
    await expect(page.getByRole('dialog')).toContainText('Converse');
  });
});

for (const [width, height] of [
  [320, 568],
  [768, 1024],
  [1440, 900],
  [3440, 1440],
  [5120, 1440],
]) {
  test(`interior sections animate as each item enters the viewport at ${width} × ${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const cues = [
      ['purchase-guide', 'step'],
      ['community', 'reel'],
      ['story', 'portrait'],
      ['store', 'map'],
      ['questions', 'question'],
      ['suppliers', 'stamp'],
      ['contact', 'signature'],
    ];
    const art = (section: string, cue: string) =>
      page.locator('#' + section + ' .art:visible [data-print-cue="' + cue + '"]').first();
    const category = art('collections', 'collection');
    await expect(category).toBeAttached();
    await expect(category).not.toHaveAttribute('data-in-view', '');

    for (const [section, cue] of cues) {
      const el = art(section, cue);
      await el.evaluate((n) => n.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await expect(el).toHaveAttribute('data-in-view', '');
    }

    await category.evaluate((n) => n.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(category).toHaveAttribute('data-in-view', '');
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect(category).toHaveAttribute('data-in-view', '');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect.poll(() => category.count()).toBe(0);
    await page.locator('#collections .art:visible a[data-name^="Photo"]').first().click();
    await expect(page).toHaveURL(new RegExp(publicLinks.routes.catalog));
  });
}

for (const width of [390, 1440, 3440]) {
  test(`rack rotation, purchase rules and dialog transitions at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const rack = page.locator('#brands');
    await rack.evaluate((node) => node.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await expect(rack).toHaveAttribute('data-rack-entered', '');
    await rack.getByRole('button', { name: '05–08', exact: true }).click();
    const tag = rack.locator('.rack-slide:not([inert]):visible [data-brand-slot]').first();
    await expect
      .poll(() =>
        tag.evaluate((node) => {
          const turn = node.getAnimations().find((a) => a.id === 'rack-turn');

          return (
            (turn?.effect as KeyframeEffect | undefined)
              ?.getKeyframes()
              .some((frame) => String(frame.transform).includes('matrix3d')) ?? false
          );
        }),
      )
      .toBe(true);

    const step = page.locator('#purchase-guide button[data-name^="Step "]:visible').last();
    const rule = step.locator(':scope > [data-name="Rule"]');
    await step.evaluate((node) => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect
      .poll(() => rule.evaluate((node) => (node as HTMLElement).style.transform), {
        intervals: [16, 32, 64],
      })
      .toContain('scale');
    await expect
      .poll(() => rule.evaluate((node) => (node as HTMLElement).style.transform))
      .toBe('');
    const panel = page.getByRole('dialog').locator(':scope > div');
    // Observe the opening frame before the input. A busy browser can complete a short
    // animation before Playwright returns from the click.
    await Promise.all([
      page.waitForFunction(
        (mobile) =>
          document
            .querySelector(mobile ? 'dialog[open]' : 'dialog[open] > div')
            ?.getAnimations()
            .some((animation) =>
              (animation.effect as KeyframeEffect)
                .getKeyframes()
                .some(
                  (frame) => frame.transform === (mobile ? 'translateY(100%)' : 'translateY(16px)'),
                ),
            ),
        width === 390,
      ),
      step.click(),
    ]);
    await page.keyboard.press('Escape');
    await expect(step).toBeFocused();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await step.click();
    await expect(panel).toBeVisible();
    expect(
      await panel.locator('..').evaluate((node) => node.getAnimations({ subtree: true }).length),
    ).toBe(0);
  });
}

function placeEdgeAt(element: Locator, viewportFraction: number) {
  return element.evaluate((node, fraction) => {
    window.scrollTo({
      top: window.scrollY + node.getBoundingClientRect().top - window.innerHeight * fraction,
      behavior: 'instant',
    });
  }, viewportFraction);
}

function readPrintValue(element: Locator, property: string) {
  return element.evaluate(
    (node, key) => parseFloat((node as HTMLElement).style.getPropertyValue(key)),
    property,
  );
}

for (const [width, height] of [
  [390, 844],
  [1440, 900],
  [3440, 1440],
]) {
  test(`the hero stays still and collection ink follows scroll in both directions at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const ribbon = page.locator('#news');
    const heading = page.locator('.campaign-heading');
    const stamp = page.locator('.stamp-ink');
    const photo = page.locator("#collections .art:visible a[data-name^='Photo /']").first();
    const caption = page.locator('#collections .art:visible [data-print-caption]').first();
    const heroPhoto = page.locator('.campaign-image img');

    for (const position of [0.78, 0.45, 0.78]) {
      await placeEdgeAt(ribbon, position);
      await expect(heading).toHaveCSS('translate', 'none');
      await expect(heroPhoto).toHaveCSS('clip-path', 'none');
    }

    for (const section of ['collections', 'purchase-guide']) {
      const edge = page.locator('#' + section);
      const rule = edge.locator('.press-registration');
      await placeEdgeAt(edge, 0.76);
      await expect
        .poll(() => rule.evaluate((node) => (node as HTMLElement).style.clipPath))
        .toMatch(/inset\(0% (?!100%|0%)\d/);
    }

    await placeEdgeAt(photo, 0.83);
    await expect.poll(() => readPrintValue(photo, '--photo-trim')).toBeGreaterThan(0);
    await expect.poll(() => readPrintValue(photo, '--photo-trim')).toBeLessThan(8);
    const midPass = await readPrintValue(photo, '--photo-trim');
    await placeEdgeAt(photo, 0.5);
    await expect.poll(() => readPrintValue(photo, '--photo-trim')).toBe(0);
    await placeEdgeAt(photo, 0.83);
    await expect
      .poll(async () => Math.abs((await readPrintValue(photo, '--photo-trim')) - midPass))
      .toBeLessThan(1);
    await placeEdgeAt(caption.locator('..'), 0.92);
    await expect.poll(() => readPrintValue(caption, '--label-lift')).toBeGreaterThan(0);
    await expect.poll(() => readPrintValue(caption, '--label-lift')).toBeLessThan(8);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(heroPhoto).toHaveCSS('clip-path', 'none');
    await expect.poll(() => stamp.evaluate((node) => node.getAnimations().length)).toBe(0);
    await expect
      .poll(() =>
        photo.evaluate((node) => (node as HTMLElement).style.getPropertyValue('--photo-trim')),
      )
      .toBe('');
    await expect(ribbon.locator('.press-registration')).toBeHidden();
    await photo.click();
    await expect(page).toHaveURL(
      (url) => url.pathname + url.search === publicLinks.clothingCatalog,
    );
  });
}

async function expectFullScreenLoader(loader: Locator) {
  await expect(loader).toBeVisible();
  await expect
    .poll(() =>
      loader.evaluate((panel) => {
        const { x, y, width, height } = panel.getBoundingClientRect();
        const points = [
          [1, 1],
          [innerWidth - 2, 1],
          [1, innerHeight - 2],
          [innerWidth - 2, innerHeight - 2],
          [innerWidth / 2, innerHeight / 2],
        ];

        return (
          panel.matches(':modal') &&
          x === 0 &&
          y === 0 &&
          width === innerWidth &&
          height === innerHeight &&
          points.every(([left, top]) => panel.contains(document.elementFromPoint(left, top)))
        );
      }),
    )
    .toBe(true);
}

test('the first load covers the entire viewport and blocks input until its image is ready', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(
    /\/(?:collection-photo-ff53db7bd876758a\.png|catalog-rail-\d+\.webp)$/,
    async (route) => {
      await gate;
      await route.continue();
    },
  );
  const loader = page.locator('.route-loader');

  try {
    await page.goto(publicLinks.routes.catalog, { waitUntil: 'domcontentloaded' });

    for (const [width, height] of [
      [390, 844],
      [1440, 900],
      [3440, 1440],
    ]) {
      await page.setViewportSize({ width, height });
      await expectFullScreenLoader(loader);
    }

    await page.keyboard.press('Tab');
    expect(
      await page.evaluate(() => document.activeElement?.closest('main, header, nav')),
    ).toBeNull();
    await page.keyboard.press('Escape');
    await expectFullScreenLoader(loader);
    await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden');
    expect(
      await loader.locator('.load-feed').evaluate((track) => track.getAnimations().length),
    ).toBe(0);
  } finally {
    release();
  }

  await expect(loader).toBeHidden();
  await expect(page.locator('html')).not.toHaveCSS('overflow-y', 'hidden');
  await page.locator('.store-back').focus();
  await expect(page.locator('.store-back')).toBeFocused();
});

test('the loader releases an anchor landing while offscreen rack slides are still lazy', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    const decode = HTMLImageElement.prototype.decode;

    HTMLImageElement.prototype.decode = function () {
      const box = this.getBoundingClientRect();

      if (
        this.loading === 'lazy' &&
        this.closest('.rack-slide') &&
        box.width &&
        box.height &&
        (box.left >= innerWidth || box.right <= 0)
      ) {
        // An inactive slide may remain outside the browser's native loading distance indefinitely.
        return new Promise<void>(() => {});
      }

      return decode.call(this);
    };
  });
  await page.goto('/#brands');
  await expect(page.locator('.route-loader')).toBeHidden();
  const rack = page.locator('#brands .art:visible');
  const offscreen = await rack.locator('.rack-slide img[loading=lazy]').evaluateAll(
    (images) =>
      images.filter((image) => {
        const box = image.getBoundingClientRect();

        return (
          box.width > 0 &&
          box.height > 0 &&
          box.top < innerHeight &&
          box.bottom > 0 &&
          (box.left >= innerWidth || box.right <= 0)
        );
      }).length,
  );
  expect(offscreen).toBeGreaterThan(0);
  await rack.getByRole('button', { name: '05–08', exact: true }).click();
  await expect(page.getByRole('button', { name: expected.converseInquiry })).toBeVisible();
});

test('navigation keeps the global loader visible until destination images settle', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(publicLinks.routes.cart);
  const loader = page.locator('.route-loader');
  await expect(loader).toBeHidden();
  let release!: () => void;
  const gate = new Promise<void>((r) => {
    release = r;
  });
  const heroImage = page.waitForRequest(/collection-photo-ff53db7bd876758a/);
  await page.route('**/collection-photo-ff53db7bd876758a.png', async (route) => {
    await gate;
    await route.abort();
  });

  try {
    await page.locator('a.primary').first().click();
    await heroImage;
    await expect(page.locator('.catalog-hero')).toBeAttached();
    await expectFullScreenLoader(loader);
  } finally {
    release();
  }

  await expect(loader).toBeHidden();
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(publicLinks.routes.cart + '$'));
  await expect(loader).toBeHidden();
});

test('same-page anchors skip the loader and navbar tools keep the desktop dimensions on ultrawide', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const loader = page.locator('.route-loader');
  await expect(loader).toBeHidden();
  const tools = page.locator('.masthead-actions > :is(button, a)');
  const metrics = () =>
    tools.evaluateAll((nodes) =>
      nodes.map((n) => {
        const box = n.getBoundingClientRect();
        const style = getComputedStyle(n);

        return [box.width, box.height, style.backgroundColor];
      }),
    );
  const desktop = await metrics();
  await page.setViewportSize({ width: 3440, height: 1440 });
  expect(await metrics()).toEqual(desktop);
  await page.locator('.masthead-links a[href="#brands"]').click();
  await expect(loader).toBeHidden();
});

test('paper, solid and outline actions share press, focus and release feedback', async ({
  page,
}) => {
  await page.setViewportSize({ width: 3440, height: 1440 });
  await page.goto('/');

  for (const selector of [
    '#store [data-press="paper"]',
    '#questions [data-press="primary"]',
    '#store [data-press="secondary"]',
  ]) {
    const action = page.locator(selector + ':visible').first();
    await action.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    const box = await action.boundingBox();
    const faceAtRest = await action.evaluate((node) => getComputedStyle(node).backgroundColor);
    await action.hover();
    await expect(action).toHaveAttribute('data-press-state', 'hover');
    await expect.poll(() => readPrintValue(action, '--pressed-edge')).toBe(6);
    await expect(action).toHaveCSS('box-shadow', / 6px 6px 0px 0px$/);
    await expect(action).toHaveCSS('translate', '-2px -2px');
    await expect(action).toHaveCSS('background-color', faceAtRest);
    await page.mouse.down();
    await expect.poll(() => readPrintValue(action, '--pressed-edge')).toBe(0);
    await expect(action).toHaveCSS('box-shadow', / 0px 0px 0px 0px$/);
    await expect(action).toHaveCSS('translate', '4px 4px');
    await expect(action).toHaveCSS('background-color', faceAtRest);
    await page.mouse.move(0, 0);
    await page.mouse.up();
    await expect.poll(() => readPrintValue(action, '--pressed-edge')).toBe(4);
    await expect(action).toHaveCSS('box-shadow', / 4px 4px 0px 0px$/);
    expect(await action.boundingBox()).toEqual(box);
  }
});

test('the campaign keeps its reading panel separate and its ink edge legible on each surface', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const action = page.locator('.campaign-action');

  for (const [width, height] of [
    [390, 844],
    [1440, 900],
    [1680, 720],
    [2200, 900],
    [2201, 900],
    [3440, 1440],
    [5120, 1440],
  ]) {
    await page.setViewportSize({ width, height });
    const geometry = await action.evaluate((button) => {
      const panel = button.closest<HTMLElement>('.campaign-copy')!;
      const picture = document.querySelector('.campaign-image img')!.getBoundingClientRect();
      const bounds = panel.getBoundingClientRect();

      return {
        angle: getComputedStyle(panel).rotate,
        gutter:
          innerWidth < 560
            ? picture.top - button.getBoundingClientRect().bottom
            : picture.left - bounds.right,
      };
    });
    expect(geometry.angle).toBe('none');
    expect(geometry.gutter).toBeGreaterThanOrEqual(width >= 1600 ? 20 : 8);

    for (const hover of [false, true]) {
      if (hover) {
        await action.hover();
      } else {
        await page.mouse.move(0, 0);
      }

      const contrast = await action.evaluate((button) => {
        function luminance(rgb: string) {
          const [r, g, b] = rgb
            .match(/\d+/g)!
            .slice(0, 3)
            .map((value) => {
              const channel = Number(value) / 255;

              return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
            });

          return r * 0.2126 + g * 0.7152 + b * 0.0722;
        }

        let surface = button.parentElement!;

        while (
          getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)' &&
          surface.parentElement
        ) {
          surface = surface.parentElement;
        }

        const background = luminance(getComputedStyle(surface).backgroundColor);
        const style = getComputedStyle(button);

        return [style.borderColor, style.boxShadow].map((color) => {
          const ink = luminance(color);

          return (Math.max(ink, background) + 0.05) / (Math.min(ink, background) + 0.05);
        });
      });
      expect(Math.min(...contrast)).toBeGreaterThanOrEqual(3);
    }
  }
});

for (const [width, height] of [
  [390, 844],
  [1440, 900],
  [3440, 1440],
]) {
  test(`the shoe and headline remain stationary with motion enabled at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const poster = page.locator('.campaign');
    const plate = poster.locator('.campaign-plate');
    await expect(page.locator('.route-loader')).toBeHidden();
    await expect(poster.locator('.campaign-exposure')).toHaveCSS('mask-image', /campaign-shoe-cut/);
    const still = await poster.evaluate(async (el) => {
      const elements = el.querySelectorAll('.campaign-plate, .campaign-heading > span');

      for (let frame = 0; frame < 24; frame++) {
        await new Promise(requestAnimationFrame);

        if (
          [...elements].some((node) => {
            const { transform, clipPath } = getComputedStyle(node);

            return transform !== 'none' || clipPath !== 'none';
          })
        ) {
          return false;
        }
      }

      return true;
    });
    expect(still).toBe(true);
    const surface = await page.locator('#campaign').evaluate((el) => ({
      paper: getComputedStyle(el).backgroundImage,
      black: getComputedStyle(el, '::after').backgroundImage,
      red: getComputedStyle(el, '::before').backgroundColor,
    }));
    expect(surface.paper).toContain('paper-fibres.svg');
    expect(surface.black).toBe('none');
    expect(surface.red).toBe('rgb(200, 0, 18)');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(plate).toHaveCSS('transform', 'none');
  });
}

test('language selection works from the masthead and the open navigation sheet', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const trigger = page.locator('.masthead .language-trigger');
  const choices = page.locator('.language-sheet');
  await expect(page.locator('.route-loader')).toBeHidden();
  await expect(trigger).toHaveText('ES');
  await trigger.press('Space');
  await expect(choices.locator('[lang="es"][aria-pressed="true"]')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(choices).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.locator('.campaign')).toHaveAttribute('lang', 'en');
  await page.reload();
  await expect(trigger).toHaveText('EN');
  await page.locator('.masthead-menu').click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('.language-trigger').click();
  const languageBody = (await dialog.locator('.header-panel-body').boundingBox())!;
  expect(languageBody.y + languageBody.height).toBe(844);
  await choices.locator('button[lang="pt"]').click();
  await expect(dialog.locator('nav')).toHaveAttribute('lang', 'pt');
  await expect(dialog.locator('.language-trigger')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toHaveText('PT');
  await page.setViewportSize({ width: 3440, height: 1440 });
  await trigger.click();
  await choices.locator('button[lang="es"]').click();
  await expect(page.locator('.campaign')).toHaveAttribute('lang', 'es');
});

test('paper actions keep their white face and dark lettering on red panels', async ({ page }) => {
  await page.goto('/');

  for (const section of ['purchase-guide', 'suppliers']) {
    const action = page.locator('#' + section + ' [data-press="paper"]:visible').first();
    await action.hover();
    await expect(action).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await expect(action).toHaveCSS('color', 'rgb(23, 23, 25)');
    await expect(action.locator('p').first()).toHaveCSS('color', 'rgb(23, 23, 25)');
    await page.mouse.down();
    await expect(action).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await page.mouse.move(0, 0);
    await page.mouse.up();
  }
});

test('the navigation sheet retains its controls through resizing and follows the store anchor', async ({
  page,
}) => {
  await page.goto('/');
  const controls = page.locator('.masthead .masthead-actions > :is(button, a)');
  const positions = (nodes: Locator) =>
    nodes.evaluateAll((elements) =>
      elements.map((node) => {
        const { x, y, width, height } = node.getBoundingClientRect();

        return [x, y, width, height].map(Math.round);
      }),
    );
  const cart = page.locator('.masthead .masthead-actions .masthead-cart:has(+ .masthead-menu)');
  await expect(cart).toHaveAttribute('href', publicLinks.routes.cart);
  const closed = await positions(controls);
  await page.locator('.masthead-menu').click();
  const sheet = page.getByRole('dialog');
  const opened = sheet.locator('.masthead-actions > :is(button, a)');
  await expect.poll(() => positions(opened)).toEqual(closed);
  await expect(sheet.locator('nav').getByRole('link', { name: expected.myCart })).toHaveCount(0);
  await expect(sheet.locator('.masthead-cart:has(+ .header-close)')).toHaveAccessibleName(
    expected.myCart,
  );
  await expect(sheet.locator('.masthead-brand, .navigation-wordmark')).toHaveCount(0);
  await expect(sheet.locator('.navigation-service [href="#home"]')).toBeVisible();

  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [568, 320],
    [844, 390],
    [1024, 768],
    [1440, 900],
    [3440, 1440],
    [5120, 1440],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(sheet.locator('nav')).toBeVisible();
    const brand = await page.locator('.masthead-brand').boundingBox();
    const language = await controls.first().boundingBox();
    expect(brand!.x + brand!.width).toBeLessThanOrEqual(language!.x);
    await expect.poll(() => positions(opened)).toEqual(await positions(controls));
    const geometry = await sheet.evaluate((el) => {
      const box = el.getBoundingClientRect();

      return {
        left: box.left,
        right: box.right,
        height: box.height,
        overflow: el.scrollWidth - el.clientWidth,
      };
    });
    expect(geometry.left).toBeGreaterThanOrEqual(0);
    expect(geometry.right).toBeLessThanOrEqual(width + 1);
    expect(geometry.height).toBeLessThanOrEqual(height + 1);
    expect(geometry.overflow).toBeLessThanOrEqual(1);
    const body = (await sheet.locator('.header-panel-body').boundingBox())!;

    if (width <= 760 || (width <= 960 && width > height && height <= 500)) {
      expect(body.x).toBe(0);
      expect(body.width).toBe(width);
      expect(body.y + body.height).toBeCloseTo(height, 0);
      await expect(sheet).toHaveCSS('background-color', 'rgb(14, 14, 14)');
      const content = (await sheet.locator('nav').boundingBox())!;
      expect(content.height + 1).toBeGreaterThanOrEqual(body.height);
    } else {
      expect(body.width).toBeLessThan(width);
    }

    const buttons = sheet.locator('a,button,select');

    for (const control of await buttons.all()) {
      expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }

    const last = buttons.last();
    await last.focus();
    await expect(last).toBeInViewport();
    await sheet.locator('[data-action="close-menu"]').focus();
    await expect(sheet.locator('[data-action="close-menu"]')).toBeInViewport();
  }

  await page.keyboard.press('Escape');
  await expect(page.locator('.masthead-menu')).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.masthead-menu').click();
  await sheet.locator('a[href="#store"]').click();
  await expect(sheet).toHaveCount(0);
  await expect(page).toHaveURL(/#store$/);
  await expect(page.locator('#store')).toBeInViewport();
});
