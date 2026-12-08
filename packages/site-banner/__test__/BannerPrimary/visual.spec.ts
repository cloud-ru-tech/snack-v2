import { MATCH_SNAPSHOT_DEFAULT_OPTS } from '#playwright-tooling/constants/common';
import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { expect, test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot, screenshotRegion, waitForImages } from '#playwright-tooling/utils';

import { BANNER_PRIMARY_STORIES, buildStoryOptions, TEST_IDS } from './helpers';

// Состояния кнопок и тегов снимаются в их пакетах. Собственный фокус есть у тега «Реклама» — он в `open-erid`.
test.describe('BannerPrimary — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== VISUAL_BASELINE_PROJECT,
      `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`,
    );
  });

  test('visual-matrix', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, BANNER_PRIMARY_STORIES.visualMatrix));
    await waitForFonts();
    await waitForImages(page);

    await assertVisualMatrixSnapshot(page);
  });

  // Подсказка «Реклама» — портал: в кадре тег, подсказка и угол баннера. Подсказка открывается фокусом с клавиатуры,
  // поэтому в кадре и собственный `:focus-visible` тега. Тег последний в порядке фокуса — Tab со второй кнопки.
  test('open-erid', async ({ page, gotoStory, waitForFonts, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await waitForFonts();
    await waitForImages(page);

    const erid = getByTestId(TEST_IDS.erid);
    await getByTestId(TEST_IDS.buttonSecondary).focus();
    await page.keyboard.press('Tab');
    await expect(erid).toBeFocused();
    const tip = getByTestId(TEST_IDS.eridTip);
    await expect(tip).toBeVisible();

    const png = await screenshotRegion(page, [erid, tip], 16);
    expect(png).toMatchSnapshot('open-erid.png', MATCH_SNAPSHOT_DEFAULT_OPTS);
  });

  test('open-tag', async ({ page, gotoStory, waitForFonts, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await waitForFonts();
    await getByTestId(TEST_IDS.buttonPrimary).focus();
    await page.keyboard.press('Shift+Tab');

    await expect(getByTestId(TEST_IDS.questionTooltipTrigger)).toBeFocused();
    const tip = getByTestId(TEST_IDS.tagTip);
    await expect(tip).toBeVisible();

    // В кадр входит весь тег: его границы могут обрезать рамку фокуса кнопки.
    const tag = getByTestId(TEST_IDS.tag).filter({ has: getByTestId(TEST_IDS.questionTooltipTrigger) });
    const png = await screenshotRegion(page, [tag, tip], 16);
    expect(png).toMatchSnapshot('open-tag.png', MATCH_SNAPSHOT_DEFAULT_OPTS);
  });
});
