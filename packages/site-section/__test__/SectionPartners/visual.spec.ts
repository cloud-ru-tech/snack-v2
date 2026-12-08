import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot } from '#playwright-tooling/utils';

import { buildStoryOptions } from './helpers';

test('SectionPartners — visual matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT, `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await gotoStory(buildStoryOptions(undefined, 'visual-matrix'));
  await waitForFonts();
  await page.mouse.move(0, 0);
  await assertVisualMatrixSnapshot(page);
});
