import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { expect, test } from '#playwright-tooling/fixtures';
import {
  assertInteractionStatesSnapshot,
  assertVisualMatrixSnapshot,
  screenshotRegion,
} from '#playwright-tooling/utils';

import { buildStoryOptions, SLIDER_STORIES, TEST_IDS } from './helpers';

test.describe('Slider — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== VISUAL_BASELINE_PROJECT,
      `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`,
    );
  });

  test('visual matrix', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, SLIDER_STORIES.visualMatrix));
    await waitForFonts();
    await assertVisualMatrixSnapshot(page);
  });

  test('handle above the last tick near the maximum', async ({ page, gotoStory, getByTestId, waitForFonts }) => {
    await gotoStory({ ...buildStoryOptions(undefined, SLIDER_STORIES.diskSize), globals: { theme: 'dark' } });
    await waitForFonts();
    const screenshot = await screenshotRegion(page, [getByTestId(TEST_IDS.root), getByTestId(TEST_IDS.handle)], 0);
    // На пересечении штриха и ручки меняются всего несколько пикселей.
    expect(screenshot).toMatchSnapshot('handle-above-last-tick.png', { threshold: 0, maxDiffPixels: 0 });
  });

  test('interaction states (default × hover × focus)', async ({ page, gotoStory, getByTestId, waitForFonts }) => {
    await gotoStory(buildStoryOptions());
    await waitForFonts();
    await assertInteractionStatesSnapshot(page, { target: getByTestId(TEST_IDS.root), padding: 16 });
  });
});
