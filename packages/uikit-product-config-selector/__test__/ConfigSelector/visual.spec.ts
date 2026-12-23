import { MATCH_SNAPSHOT_DEFAULT_OPTS, SCREENSHOT_DEFAULT_OPTS } from '#playwright-tooling/constants/common';
import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { expect, test } from '#playwright-tooling/fixtures';
import {
  assertVisualMatrixSnapshot,
  composeScreenshots,
  ScreenshotCell,
  screenshotRegion,
  screenshotWithPadding,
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

  test('interaction states for unchecked and checked options', async ({
    page,
    gotoStory,
    getByTestId,
    waitForFonts,
  }) => {
    const cells: ScreenshotCell[] = [];
    const target = getByTestId(TEST_IDS.root);
    const input = getByTestId(TEST_IDS.input);

    for (const checked of [false, true]) {
      await page.mouse.move(0, 0);
      await gotoStory(buildStoryOptions({ checked }));
      await waitForFonts();
      await expect(input).toBeChecked({ checked });

      const capture = async (state: string) => {
        const png = await screenshotWithPadding(page, target, 8, SCREENSHOT_DEFAULT_OPTS);
        cells.push({ label: `${checked ? 'checked' : 'unchecked'} / ${state}`, png });
      };

      await capture('default');
      await page.keyboard.press('Tab');
      await expect(input).toBeFocused();
      await capture('focus');
      await input.blur();

      await target.hover();
      await capture('hover');
      await page.mouse.down();
      try {
        await capture('pressed');
      } finally {
        await page.mouse.up();
      }
    }

    const composite = await composeScreenshots(cells, { layout: 'grid', columns: 4 });
    // При общем пороге сравнения затемнения на 10% и 15% неразличимы.
    expect(composite).toMatchSnapshot('interaction-states.png', { ...MATCH_SNAPSHOT_DEFAULT_OPTS, threshold: 0.02 });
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
