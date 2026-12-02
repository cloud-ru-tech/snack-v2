import { Page } from '@playwright/test';

import {
  MATCH_SNAPSHOT_DEFAULT_OPTS,
  MOBILE_VIEWPORT,
  SCREENSHOT_DEFAULT_OPTS,
} from '#playwright-tooling/constants/common';
import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { expect, test } from '#playwright-tooling/fixtures';
import { composeScreenshots } from '#playwright-tooling/utils';

import { TEST_IDS } from '../../src/constants';
import { buildStoryOptions, RELEASE_NOTES_STORIES, VM_STATES, VM_TRIGGER_TEST_ID } from './helpers';

/**
 * Ждёт декодирования всех картинок в кадре: `toBeVisible()` проходит на ещё
 * не отрисованном `<img>`, и снимок фиксирует карточку без изображения.
 */
async function waitForImages(page: Page): Promise<void> {
  await page.waitForFunction(() =>
    Array.from(document.images).every(image => image.complete && image.naturalWidth > 0),
  );
}

test.describe('ReleaseNotes — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== VISUAL_BASELINE_PROJECT,
      `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`,
    );
  });

  test('content states (desktop surface)', async ({ page, gotoStory, getByTestId, waitForFonts, remountStory }) => {
    const cells = [];

    await gotoStory(buildStoryOptions(undefined, RELEASE_NOTES_STORIES.visualMatrix));
    await waitForFonts();

    for (const state of VM_STATES) {
      await remountStory();
      await getByTestId(VM_TRIGGER_TEST_ID(state)).click();
      await expect(getByTestId(TEST_IDS.releaseNotes)).toBeVisible();
      await waitForFonts();
      await waitForImages(page);
      cells.push({ label: state, png: await page.screenshot(SCREENSHOT_DEFAULT_OPTS) });
    }

    const composite = await composeScreenshots(cells, { layout: 'col' });
    expect(composite).toMatchSnapshot('content-states.png', MATCH_SNAPSHOT_DEFAULT_OPTS);
  });

  test('next slide in the desktop modal', async ({ page, gotoStory, getByTestId, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, RELEASE_NOTES_STORIES.visualMatrix));
    await getByTestId(VM_TRIGGER_TEST_ID('data')).click();
    await getByTestId(TEST_IDS.releaseNotesNextButton).click();
    await expect(getByTestId(TEST_IDS.releaseNotesNextButton)).toBeDisabled();
    await waitForImages(page);
    await waitForFonts();
    await expect(getByTestId(TEST_IDS.releaseNotes)).toHaveScreenshot('next-slide.png', SCREENSHOT_DEFAULT_OPTS);
  });

  // Mobile-поверхность (bottom sheet): форсим тулбар-глобалом `layoutType='mobile'` + mobile viewport.
  // Композит по всем состояниям контента — симметрично desktop-снимку `content-states.png`.
  test('content states (mobile surface)', async ({ page, gotoStory, getByTestId, waitForFonts, remountStory }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    const cells = [];

    await gotoStory(buildStoryOptions(undefined, RELEASE_NOTES_STORIES.visualMatrix, { layoutType: 'mobile' }));
    await waitForFonts();

    for (const state of VM_STATES) {
      await remountStory();
      await getByTestId(VM_TRIGGER_TEST_ID(state)).click();
      await expect(getByTestId(TEST_IDS.releaseNotes)).toBeVisible();
      await waitForFonts();
      await waitForImages(page);
      cells.push({ label: state, png: await page.screenshot(SCREENSHOT_DEFAULT_OPTS) });
    }

    const composite = await composeScreenshots(cells, { layout: 'row' });
    expect(composite).toMatchSnapshot('content-states-mobile.png', MATCH_SNAPSHOT_DEFAULT_OPTS);
  });
});
