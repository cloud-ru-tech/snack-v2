import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, ROOT_TEST_ID, TEST_IDS } from './helpers';

test.describe('SectionContentList — rendering', () => {
  test('renders slots and propagates props', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());

    await test.step('renders the section without a SectionBasic heading', async () => {
      await expect(getByTestId(ROOT_TEST_ID)).toBeVisible();
      await setStoryArgs({ title: 'Legacy title', description: 'Legacy description' });
      await expect(getByTestId(TEST_IDS.sectionTitle)).toHaveCount(0);
    });

    await expect(getByTestId(TEST_IDS.media)).toBeVisible();

    await test.step('list items', async () => {
      await expect(getByTestId(TEST_IDS.listItem)).toHaveCount(4);
    });

    for (const mediaPosition of ['left', 'right']) {
      await test.step(`mediaPosition=${mediaPosition}`, async () => {
        await setStoryArgs({ mediaPosition });
        await expect(getByTestId(TEST_IDS.contentLayout)).toHaveAttribute('data-media-position', mediaPosition);
      });
    }

    await test.step('itemTitleTag: h3 by default, h4 when set', async () => {
      await expect(getByTestId(TEST_IDS.listItemTitle).first()).toHaveJSProperty('tagName', 'H3');
      await setStoryArgs({ itemTitleTag: 'h4' });
      await expect(getByTestId(TEST_IDS.listItemTitle).first()).toHaveJSProperty('tagName', 'H4');
    });
  });
});
