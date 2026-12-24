import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('SectionAccordion — rendering', () => {
  test('renders the section and accordion items', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());

    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.item0)).toBeVisible();
    await expect(getByTestId(TEST_IDS.item1)).toBeVisible();
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-container', 'new');

    await setStoryArgs({ container: 'old' });

    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-container', 'old');
  });
});
