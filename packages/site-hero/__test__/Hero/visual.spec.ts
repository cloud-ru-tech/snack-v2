import { MATCH_SNAPSHOT_DEFAULT_OPTS, SCREENSHOT_DEFAULT_OPTS } from '#playwright-tooling/constants/common';
import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { expect, test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot, screenshotWithPadding, waitForImages } from '#playwright-tooling/utils';

import { buildStoryOptions, STORIES } from './helpers';

test.describe('Hero — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== VISUAL_BASELINE_PROJECT,
      `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`,
    );
  });

  test('visual-matrix', async ({ page, gotoStory, waitForFonts }) => {
    // Оставляем место для подписей StoryTable рядом с Hero шириной 1440 px.
    await page.setViewportSize({ width: 1800, height: 900 });
    await gotoStory(buildStoryOptions(undefined, STORIES.visualMatrix));
    await waitForFonts();
    await waitForImages(page);
    await assertVisualMatrixSnapshot(page);
  });

  test('centered navigation focus', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, STORIES.interaction));
    await waitForFonts();
    const link = page.getByRole('link', { name: 'Подробнее' });
    await page.getByRole('button', { name: 'Подключить' }).focus();
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    // Включаем в снимок внешнюю рамку, в том числе за нижним краем Hero.
    const png = await screenshotWithPadding(page, link, 6, SCREENSHOT_DEFAULT_OPTS);
    expect(png).toMatchSnapshot('centered-navigation-focus.png', MATCH_SNAPSHOT_DEFAULT_OPTS);
  });
});
