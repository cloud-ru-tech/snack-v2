import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertInteractionStatesSnapshot, assertVisualMatrixSnapshot } from '#playwright-tooling/utils';

import { buildStoryOptions, STORIES, TEST_IDS } from './helpers';

test.describe('SectionTariffs — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== VISUAL_BASELINE_PROJECT, 'Chrome-only visual baselines');
  });
  test('visual-matrix', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, STORIES.visualMatrix));
    await waitForFonts();
    await assertVisualMatrixSnapshot(page);
  });
  test('loading-matrix', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, STORIES.loadingMatrix));
    await waitForFonts();
    await assertVisualMatrixSnapshot(page, 'loading-matrix.png');
  });
  test('primary action interaction states', async ({ page, gotoStory, getByTestId, waitForFonts }) => {
    await gotoStory(buildStoryOptions());
    await waitForFonts();
    const card = getByTestId(TEST_IDS.card).first();
    await assertInteractionStatesSnapshot(page, {
      target: card.getByRole('button', { name: 'Подключить' }),
      frame: card,
      includePressed: true,
    });
  });
});
