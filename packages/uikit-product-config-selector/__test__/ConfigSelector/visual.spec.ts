import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { expect, test } from '#playwright-tooling/fixtures';
import {
  assertInteractionStatesSnapshot,
  assertVisualMatrixSnapshot,
  screenshotRegion,
} from '#playwright-tooling/utils';

import { buildStoryOptions, CONFIG_SELECTOR_STORIES, TEST_IDS } from './helpers';

test.describe('ConfigSelector — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== VISUAL_BASELINE_PROJECT,
      `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`,
    );
  });

  test('visual-matrix', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, CONFIG_SELECTOR_STORIES.visualMatrix));
    await waitForFonts();

    await assertVisualMatrixSnapshot(page);
  });

  test('interaction states (default × hover × focus)', async ({ page, gotoStory, getByTestId, waitForFonts }) => {
    await gotoStory(buildStoryOptions());
    await waitForFonts();

    await assertInteractionStatesSnapshot(page, { target: getByTestId(TEST_IDS.root), layout: 'col' });
  });

  test('disabled tooltip covers the adjacent label', async ({ page, gotoStory, getByTestId, waitForFonts }) => {
    // В узком окне чипы переносятся, и подсказка открывается поверх первого чипа.
    await page.setViewportSize({ width: 360, height: 650 });
    await gotoStory(buildStoryOptions(undefined, CONFIG_SELECTOR_STORIES.interactionTest));
    await waitForFonts();

    const trigger = getByTestId(TEST_IDS.disabledRoot);
    await trigger.hover();
    const tooltip = page.getByRole('tooltip');
    await expect(tooltip).toHaveText('Опция недоступна');

    const png = await screenshotRegion(page, [getByTestId(TEST_IDS.root), trigger, tooltip], 6);
    // Общий допуск в 200 пикселей может скрыть наложение текста.
    expect(png).toMatchSnapshot('open-disabled-tooltip.png', { maxDiffPixelRatio: 0.005 });
  });
});
