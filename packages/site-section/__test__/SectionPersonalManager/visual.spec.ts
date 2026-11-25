import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot, waitForImages } from '#playwright-tooling/utils';

import { buildStoryOptions, STORIES } from './helpers';

test('SectionPersonalManager — visual-matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT, `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`);
  await page.setViewportSize({ width: 1640, height: 1000 });
  await gotoStory(buildStoryOptions(undefined, STORIES.visualMatrix));
  await waitForFonts();
  await waitForImages(page);
  await page.mouse.move(0, 0);
  await assertVisualMatrixSnapshot(page);
});
