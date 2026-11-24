import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot, waitForImages } from '#playwright-tooling/utils';

import { buildStoryOptions } from './helpers';

test('HeroMain — visual-matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT, `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`);
  await page.setViewportSize({ width: 1472, height: 1000 });
  await gotoStory(buildStoryOptions('visual-matrix'));
  await waitForFonts();
  await waitForImages(page);
  await assertVisualMatrixSnapshot(page);
});
