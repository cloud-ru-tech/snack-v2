import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test('CardFeature — links inside static cards navigate by click and Enter', async ({
  page,
  gotoStory,
  setStoryArgs,
}) => {
  for (const action of ['click', 'Enter']) {
    await gotoStory(buildStoryOptions());
    await setStoryArgs({
      href: undefined,
      onClick: undefined,
      tags: [{ label: 'Документация', href: '#feature-docs', 'data-test-id': TEST_IDS.tagLink }],
    });
    const link = page.getByTestId(TEST_IDS.tagLink);
    if (action === 'click') {
      await link.click();
    } else {
      await link.press('Enter');
    }
    await expect(page).toHaveURL(/#feature-docs$/);
  }
});

test('CardFeature — disabled link does not open a tab on middle click', async ({ page, context, gotoStory }) => {
  await gotoStory(buildStoryOptions({ href: '#disabled-feature', disabled: true }));
  const card = page.getByTestId(TEST_IDS.root);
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
