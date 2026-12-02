import { MOBILE_VIEWPORT } from '#playwright-tooling/constants/common';
import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS } from '../../src/constants';
import { buildStoryOptions, RELEASE_NOTES_STORIES, STORY_TEST_IDS, VM_TRIGGER_TEST_ID } from './helpers';

// Локальная копия `@ds/bottom-sheet` TEST_IDS.handle — маркер mobile-поверхности (swipe-handle
// рендерит только BottomSheet). Кросс-пакетный импорт в spec ломает playwright-compile. Синхронизируй при изменении.
const BOTTOM_SHEET_HANDLE_TEST_ID = 'bottom-sheet__handle';

test.describe('ReleaseNotes — rendering', () => {
  test('opens release notes with data state', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ contentState: 'data' }));
    await getByTestId(STORY_TEST_IDS.triggerOpen).click();

    await expect(getByTestId(TEST_IDS.releaseNotes)).toBeVisible();
    await expect(getByTestId(TEST_IDS.releaseNotesItem).first()).toBeVisible();
  });

  // Функциональная проверка адаптивного свапа поверхности (не визуальная): раскладка из тулбар-глобала
  // `layoutType`. Desktop → модальное окно (нет BottomSheet-handle); mobile → BottomSheet (handle есть).
  test.describe('adaptive surface swap', () => {
    test('desktop layout opens modal (no bottom-sheet surface)', async ({ gotoStory, getByTestId }) => {
      await gotoStory(buildStoryOptions({ contentState: 'data' }, undefined, { layoutType: 'desktop' }));
      await getByTestId(STORY_TEST_IDS.triggerOpen).click();

      await expect(getByTestId(TEST_IDS.releaseNotes)).toBeVisible();
      await expect(getByTestId(BOTTOM_SHEET_HANDLE_TEST_ID)).toHaveCount(0);
    });

    test('mobile layout swaps to bottom-sheet surface', async ({ page, gotoStory, getByTestId }) => {
      await page.setViewportSize(MOBILE_VIEWPORT);
      await gotoStory(buildStoryOptions({ contentState: 'data' }, undefined, { layoutType: 'mobile' }));
      await getByTestId(STORY_TEST_IDS.triggerOpen).click();

      await expect(getByTestId(BOTTOM_SHEET_HANDLE_TEST_ID)).toBeVisible();
    });
  });

  test('short news stays in view after scrolling a long news item', async ({
    page,
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await gotoStory(buildStoryOptions({ contentState: 'data' }, undefined, { layoutType: 'mobile' }));
    const image = { src: '/release-notes-missing-illustration.png', alt: 'News preview' };
    await setStoryArgs({
      items: [
        { title: 'Long news', description: 'Long news content. '.repeat(200), image },
        { title: 'Short news', description: 'Short news content.', image },
      ],
    });
    await getByTestId(STORY_TEST_IDS.triggerOpen).click();
    const longTitle = page.getByRole('heading', { name: 'Long news', exact: true });
    await expect(longTitle).toBeVisible();
    const body = getByTestId('bottom-sheet__body');
    await body.evaluate(el => el.scrollTo(0, el.scrollHeight));
    await expect(longTitle).not.toBeInViewport();

    await getByTestId(TEST_IDS.releaseNotesNextButton).click();
    await expect(getByTestId(TEST_IDS.releaseNotesNextButton)).toBeDisabled();
    await expect(page.getByText('Short news content.', { exact: true })).toBeInViewport();
  });

  test('failed illustration renders the fallback instead of the broken img', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, RELEASE_NOTES_STORIES.visualMatrix));
    await getByTestId(VM_TRIGGER_TEST_ID('mediaError')).click();

    const media = getByTestId(TEST_IDS.releaseNotesMedia).first();

    await expect(getByTestId(TEST_IDS.releaseNotesMediaFallback).first()).toBeVisible();
    await expect(media.locator('img')).toHaveCount(0);
  });
});
