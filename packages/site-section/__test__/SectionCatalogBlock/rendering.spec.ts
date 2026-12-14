import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions } from './helpers';

test('SectionCatalogBlock — tablet cards inherit the compact mobile theme', async ({ page, gotoStory }) => {
  const options = buildStoryOptions();

  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'tablet', density: 'compact' } });

  const card = page.getByTestId('card-products-0');
  const title = card.getByTestId('card-feature__title');

  await expect(card).toHaveAttribute('data-layout-type', 'tablet');
  await expect(title).toHaveCSS('font-size', '20px');
  await expect(title).toHaveCSS('line-height', '28px');
  await expect(card.getByTestId('card-feature__description')).toHaveCSS('font-size', '16px');
});

test('SectionCatalogBlock — mobile action exposes its short label and count', async ({ page, gotoStory }) => {
  const options = buildStoryOptions();
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
  const action = page.getByRole('link', { name: 'Ещё продукты (4)', exact: true });
  await expect(action).toBeVisible();
  await expect(action).toHaveAttribute('title', 'Ещё продукты (4)');
});

for (const layoutType of ['desktop', 'tablet']) {
  test(`SectionCatalogBlock — ${layoutType} keeps the full marketplace action label`, async ({ page, gotoStory }) => {
    const options = buildStoryOptions();
    await gotoStory({ ...options, globals: { ...options.globals, layoutType } });

    await expect(page.getByRole('link', { name: 'Ещё продукты маркетплейса (4)', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Ещё продукты (4)', exact: true })).toHaveCount(0);
  });
}
