import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions } from './helpers';

test('ProductCard — hover reveals the description and leaving the card hides it', async ({
  page,
  gotoStory,
  isMobile,
}) => {
  test.skip(isMobile, 'Hover is available on desktop');
  await gotoStory(buildStoryOptions());
  const card = page.getByRole('link', { name: 'Название продукта 2', exact: true });
  const description = card.getByText('Короткое описание продукта для примера длины строки');
  await page.mouse.move(0, 0);
  await expect(description).toBeHidden();
  await card.hover();
  await expect(description).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(description).toBeHidden();
});

test('ProductCard — disabled link does not open a tab on middle click', async ({ page, context, gotoStory }) => {
  await gotoStory({ ...buildStoryOptions(), name: 'sectionproducts-tests-interaction', story: 'disabled-products' });
  const card = page.getByTestId('section-products__card-product-1');
  const url = page.url();
  const pageCount = context.pages().length;
  await expect(card).toHaveAttribute('aria-disabled', 'true');

  const popup = page.waitForEvent('popup', { timeout: 500 }).then(
    () => true,
    () => false,
  );
  await card.click({ button: 'middle', force: true });

  expect(await popup).toBe(false);
  expect(context.pages()).toHaveLength(pageCount);
  await expect(page).toHaveURL(url);
  await expect(card).not.toHaveAttribute('href');
  await expect(card).toHaveRole('link');
});
