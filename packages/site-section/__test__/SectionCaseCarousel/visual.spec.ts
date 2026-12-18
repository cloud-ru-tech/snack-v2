import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot, waitForImages } from '#playwright-tooling/utils';

import { buildStoryOptions } from './helpers';

test('SectionCaseCarousel — visual-matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT, `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`);
  await page.setViewportSize({ width: 1680, height: 1080 });
  await gotoStory(buildStoryOptions('visual-matrix'));
  await waitForFonts();
  await waitForImages(page);
  await page.mouse.move(0, 0);
  await assertVisualMatrixSnapshot(page);
});
