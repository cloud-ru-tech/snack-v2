import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('Dislike — interaction', () => {
  test('click outside closes the form and keeps the mark', async ({ page, gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ open: true, checked: true }));
    await expect(getByTestId(TEST_IDS.form)).toBeVisible();

    await page.mouse.click(8, 8);

    await expect(getByTestId(TEST_IDS.form)).toHaveCount(0);
    await expect(getByTestId(TEST_IDS.trigger)).toHaveAttribute('aria-expanded', 'false');
    await expect(getByTestId(TEST_IDS.trigger)).toHaveAttribute('aria-pressed', 'true');
  });
});
