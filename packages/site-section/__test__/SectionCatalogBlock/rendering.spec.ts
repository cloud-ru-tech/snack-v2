import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions } from './helpers';

test('SectionCatalogBlock — tablet uses the desktop card preset', async ({ page, gotoStory }) => {
  const options = buildStoryOptions();
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'tablet' } });
  await expect(page.getByTestId('card-products-0')).toHaveAttribute('data-layout-type', 'desktop');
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
