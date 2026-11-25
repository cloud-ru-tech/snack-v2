import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, QUOTA_WIDGET_CARD_STORIES, QUOTA_WIDGET_CARD_TEST_ID } from './helpers';

test.describe('QuotaWidgetCard — rendering', () => {
  test('renders quota name', async ({ gotoStory, page }) => {
    await gotoStory(buildStoryOptions());
    await expect(page.getByTestId(QUOTA_WIDGET_CARD_TEST_ID)).toBeVisible();
  });

  test('renders binary quota statuses without usage progress', async ({ gotoStory, page }) => {
    await gotoStory(buildStoryOptions(undefined, QUOTA_WIDGET_CARD_STORIES.visualMatrix));

    const statuses = [
      { name: 'Network', status: 'Can be used' },
      { name: 'Public IP', status: 'Cannot be used' },
      { name: 'S3 Storage', status: 'Not set' },
    ];
    const cards = page.locator('[data-binary]');

    await expect(cards).toHaveCount(statuses.length);

    for (const { name, status } of statuses) {
      const card = cards.filter({ has: page.getByText(name, { exact: true }) });
      await expect(card.getByText(status, { exact: true })).toBeVisible();
      await expect(card.getByRole('progressbar', { includeHidden: true })).toHaveCount(0);
    }
  });

  test('data-exhausted when quota is exceeded (remains <= 0)', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, QUOTA_WIDGET_CARD_STORIES.exhausted));
    await expect(getByTestId(QUOTA_WIDGET_CARD_TEST_ID)).toHaveAttribute('data-exhausted', 'true');

    await gotoStory(buildStoryOptions(undefined, QUOTA_WIDGET_CARD_STORIES.overuse));
    await expect(getByTestId(QUOTA_WIDGET_CARD_TEST_ID)).toHaveAttribute('data-exhausted', 'true');
  });
});
