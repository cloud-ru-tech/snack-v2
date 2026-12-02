import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot } from '#playwright-tooling/utils';

test('ProductStatsColumn — visual-matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT, `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`);
  await gotoStory({
    category: 'site',
    name: 'productstatscolumn',
    story: 'visual-matrix',
    globals: { theme: 'light', brand: 'siteGreen', density: 'comfort', language: 'ru-RU' },
  });
  await waitForFonts();
  await assertVisualMatrixSnapshot(page);
});
