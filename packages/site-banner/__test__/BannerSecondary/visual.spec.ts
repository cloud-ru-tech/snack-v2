import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot, waitForImages } from '#playwright-tooling/utils';

import { BANNER_SECONDARY_STORIES, buildStoryOptions } from './helpers';

// Собственного hover/focus у баннера нет; открытая подсказка «Реклама» снимается в BannerPrimary (общий BaseBanner).
test.describe('BannerSecondary — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== VISUAL_BASELINE_PROJECT,
      `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`,
    );
  });

  test('visual-matrix', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, BANNER_SECONDARY_STORIES.visualMatrix));
    await waitForFonts();
    await waitForImages(page);

    await assertVisualMatrixSnapshot(page);
  });
});
