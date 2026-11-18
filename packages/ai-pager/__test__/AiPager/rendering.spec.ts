import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('AiPager — rendering', () => {
  test('renders root and both arrows', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.previous)).toBeVisible();
    await expect(getByTestId(TEST_IDS.next)).toBeVisible();
  });

  test.describe('props propagation', () => {
    for (const { currentItem, itemsCount, position } of [
      { currentItem: 1, itemsCount: 15, position: 'first' },
      { currentItem: 3, itemsCount: 15, position: 'middle' },
      { currentItem: 15, itemsCount: 15, position: 'last' },
      { currentItem: 1, itemsCount: 1, position: 'first' },
    ]) {
      test(`${currentItem} of ${itemsCount} derives ${position}`, async ({ gotoStory, getByTestId }) => {
        await gotoStory(buildStoryOptions({ currentItem, itemsCount }));
        await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-position', position);
        await expect(getByTestId(TEST_IDS.label)).toHaveText(`${currentItem} из ${itemsCount}`);
      });
    }
  });
});
