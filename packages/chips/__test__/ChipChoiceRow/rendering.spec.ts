import { expect, test } from '#playwright-tooling/fixtures';

import { CHIP_CHOICE_ROW_TEST_IDS } from '../../src/constants';
import { TEST_IDS } from '../../stories/testIds';
import { buildChipChoiceRowStory } from '../_shared/helpers';

test.describe('ChipChoiceRow — rendering', () => {
  test('renders with default props', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildChipChoiceRowStory());
    await expect(getByTestId(TEST_IDS.chipChoiceRow.root)).toBeVisible();
  });

  test('add button and divider are rendered by default', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildChipChoiceRowStory());
    await expect(getByTestId(CHIP_CHOICE_ROW_TEST_IDS.addButton)).toBeVisible();
    await expect(getByTestId(CHIP_CHOICE_ROW_TEST_IDS.divider)).toBeVisible();
  });

  test('add button is hidden when showAddButton=false', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildChipChoiceRowStory({ showAddButton: false }));
    await expect(getByTestId(CHIP_CHOICE_ROW_TEST_IDS.addButton)).not.toBeVisible();
  });

  test('hides the divider when only pinned filters and the clear button are shown', async ({
    gotoStory,
    getByTestId,
  }) => {
    await gotoStory(buildChipChoiceRowStory({ showAddButton: false, value: { status: 'active' } }));

    await expect(getByTestId(CHIP_CHOICE_ROW_TEST_IDS.clearButton)).toBeVisible();
    await expect(getByTestId(CHIP_CHOICE_ROW_TEST_IDS.addButton)).toHaveCount(0);
    await expect(getByTestId(CHIP_CHOICE_ROW_TEST_IDS.divider)).toHaveCount(0);
  });

  test('keeps the divider before a visible filter without the add button', async ({ gotoStory, getByTestId }) => {
    await gotoStory(
      buildChipChoiceRowStory({ showAddButton: false, showClearButton: false, visibleFilters: ['category'] }),
    );

    await expect(getByTestId(CHIP_CHOICE_ROW_TEST_IDS.divider)).toBeVisible();
  });

  test('clear button is hidden when no filters applied', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildChipChoiceRowStory({ showClearButton: true }));
    await expect(getByTestId(CHIP_CHOICE_ROW_TEST_IDS.clearButton)).not.toBeVisible();
  });
});
