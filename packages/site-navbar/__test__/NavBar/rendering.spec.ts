import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions } from './helpers';

test.describe('NavBar', () => {
  test('preserves support props, encodes section IDs and omits an empty bar', async ({
    page,
    gotoStory,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions({ 'data-test-id': 'product-nav' }));
    const nav = page.getByTestId('product-nav');
    await expect(nav).toHaveAccessibleName('Разделы Evolution Compute');
    const id = 'цена за час';
    await setStoryArgs({ items: [{ id, label: 'Стоимость' }] });
    await expect(nav.getByTestId(`product-nav__item-${id}`)).toHaveAttribute('href', `#${encodeURIComponent(id)}`);
    await setStoryArgs({ items: [] });
    await expect(nav).toHaveCount(0);
  });

  test('preserves the current section across item updates', async ({ page, gotoStory, setStoryArgs }) => {
    const overview = { id: 'overview', label: 'Обзор' };
    const pricing = { id: 'pricing', label: 'Тарифы' };
    const archive = { id: 'archive', label: 'Архив', disabled: true };
    await gotoStory(buildStoryOptions({ items: [overview, pricing] }));
    const current = page.getByRole('navigation').locator('[aria-current="location"]');
    await expect(current).toHaveText(overview.label);

    await setStoryArgs({ items: [pricing, overview] });
    await expect(current).toHaveText(overview.label);
    await page.getByRole('link', { name: pricing.label }).click();
    await expect(current).toHaveText(pricing.label);

    await setStoryArgs({ items: [archive, overview] });
    await expect(current).toHaveText(overview.label);
    await setStoryArgs({ items: [pricing, archive, overview] });
    await expect(current).toHaveText(overview.label);
  });

  test('scrolls to an offscreen section link on a narrow screen', async ({
    page,
    gotoStory,
    setStoryArgs,
    browserName,
  }) => {
    await page.setViewportSize({ width: 360, height: 720 });
    await gotoStory({ ...buildStoryOptions(), globals: { layoutType: 'mobile' } });
    await setStoryArgs({
      items: Array.from({ length: 8 }, (_, index) => ({ id: `section-${index}`, label: `Раздел продукта ${index}` })),
      sticky: false,
    });
    const first = page.getByTestId('nav-bar__item-section-0');
    const last = page.getByTestId('nav-bar__item-section-7');
    await expect(first).toBeInViewport();
    await expect(last).not.toBeInViewport();
    await first.focus();
    const nav = page.getByTestId('nav-bar');
    // В WebKit на macOS переход по ссылкам с клавиатуры выполняет Option+Tab.
    const nextLinkKey = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
    for (let index = 1; index < 8; index++) {
      await page.keyboard.press(nextLinkKey);
      const link = nav.getByTestId(`nav-bar__item-section-${index}`);
      await expect(link).toBeFocused();
      await expect
        .poll(() =>
          link.evaluate(node => {
            const item = node.getBoundingClientRect();
            const bar = node.closest('nav')?.getBoundingClientRect();
            return Boolean(bar && item.left >= bar.left - 1 && item.right <= bar.right + 1);
          }),
        )
        .toBe(true);
    }
    await expect(last).toBeFocused();
    await expect(last).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#section-7$/);
    await expect(last).toHaveAttribute('aria-current', 'location');
    await expect(page.locator('html')).toHaveJSProperty('scrollLeft', 0);
  });

  test('keeps the bar below the header after the introductory block has scrolled away', async ({ page, gotoStory }) => {
    await page.setViewportSize({ width: 768, height: 600 });
    await gotoStory(buildStoryOptions({ sticky: true, topOffset: 32 }));
    const nav = page.getByTestId('nav-bar');
    await expect(nav).toBeVisible();
    const documentHeight = await page.locator('html').evaluate(node => node.scrollHeight);
    await page.evaluate(() => window.scrollTo(0, 500));
    await expect.poll(() => nav.evaluate(node => Math.round(node.getBoundingClientRect().top))).toBe(32);
    await expect(page.locator('html')).toHaveJSProperty('scrollHeight', documentHeight);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => nav.evaluate(node => node.getBoundingClientRect().top)).toBeGreaterThan(32);
  });
});
