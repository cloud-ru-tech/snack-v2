import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot } from '#playwright-tooling/utils';

test('visual-matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT);
  await page.setViewportSize({ width: 1450, height: 1000 });
  await gotoStory({ category: 'site', name: 'cardrelation', story: 'visual-matrix' });
  await waitForFonts();
  await assertVisualMatrixSnapshot(page);
});
