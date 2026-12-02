import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test('CtaAccentCard — disabled link does not open a tab on middle click', async ({ page, context, gotoStory }) => {
  await gotoStory(buildStoryOptions(undefined, { name: 'ctaaccentcard-tests-interaction', story: 'interaction-test' }));
  const card = page.getByTestId(TEST_IDS.disabledLink);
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
