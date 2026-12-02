import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertInteractionStatesSnapshot, assertVisualMatrixSnapshot } from '#playwright-tooling/utils';

import { buildStoryOptions, STORIES } from './helpers';

test.describe('NavBar — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT);
  });

  test('visual-matrix', async ({ page, gotoStory, waitForFonts }) => {
    await page.setViewportSize({ width: 1600, height: 900 });
    await gotoStory(buildStoryOptions(undefined, STORIES.visualMatrix));
    await waitForFonts();
    await assertVisualMatrixSnapshot(page);
  });

  for (const [id, state] of [
    ['overview', 'current'],
    ['features', 'inactive'],
  ]) {
    test(`item states — ${state}`, async ({ page, gotoStory, waitForFonts }) => {
      await gotoStory(buildStoryOptions({ activeId: 'overview', sticky: false }));
      await waitForFonts();
      const target = page.getByTestId(`nav-bar__item-${id}`);
      await assertInteractionStatesSnapshot(page, {
        target,
        focusAction: async () => {
          await page.keyboard.press('Tab');
          await target.focus();
        },
        includePressed: true,
        snapshotName: `item-${state}.png`,
      });
    });
  }
});
