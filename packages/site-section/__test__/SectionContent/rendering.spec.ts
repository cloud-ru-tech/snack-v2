import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, ROOT_TEST_ID, TEST_IDS } from './helpers';

test.describe('SectionContent — rendering', () => {
  test('renders slots and propagates props', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions({ id: 'cloud' }));
    const root = getByTestId(ROOT_TEST_ID);

    await test.step('root: data-test-id and id', async () => {
      await expect(root).toBeVisible();
      await expect(root).toHaveAttribute('id', 'cloud');
    });

    for (const slot of [TEST_IDS.title, TEST_IDS.description, TEST_IDS.media, TEST_IDS.actionButton]) {
      await test.step(`slot ${slot}`, async () => {
        await expect(getByTestId(slot)).toBeVisible();
      });
    }

    await test.step('button as link', async () => {
      await expect(getByTestId(TEST_IDS.actionButton)).toHaveAttribute('href', '#details');
    });

    for (const mediaPosition of ['left', 'right']) {
      await test.step(`mediaPosition=${mediaPosition}`, async () => {
        await setStoryArgs({ mediaPosition });
        await expect(getByTestId(TEST_IDS.contentLayout)).toHaveAttribute('data-media-position', mediaPosition);
      });
    }

    await test.step('container=old', async () => {
      await setStoryArgs({ container: 'old' });
      await expect(root).toHaveAttribute('data-container', 'old');
    });

    await test.step('titleTag=h3', async () => {
      await setStoryArgs({ titleTag: 'h3' });
      await expect(getByTestId(TEST_IDS.title)).toHaveJSProperty('tagName', 'H3');
    });

    await test.step('without button', async () => {
      await setStoryArgs({ showButton: false });
      await expect(getByTestId(TEST_IDS.actionButton)).toHaveCount(0);
    });
  });
});
