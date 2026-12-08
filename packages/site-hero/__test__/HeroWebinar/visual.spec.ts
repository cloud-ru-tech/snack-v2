import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot } from '#playwright-tooling/utils';

import { buildStoryOptions } from './helpers';

test('visual-matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT);
  await page.clock.setFixedTime(new Date('2026-12-31T08:00:00Z'));
  await page.setViewportSize({ width: 3000, height: 1000 });
  await gotoStory(buildStoryOptions(undefined, 'visual-matrix'));
  await waitForFonts();
  await assertVisualMatrixSnapshot(page);
});
