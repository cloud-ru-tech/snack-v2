import { SCREENSHOT_DEFAULT_OPTS } from '#playwright-tooling/constants/common';
import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { expect, test } from '#playwright-tooling/fixtures';
import { assertVisualMatrixSnapshot } from '#playwright-tooling/utils';

import { TEST_IDS } from '../../src/constants';
import { ACTIONS_STORIES, buildStoryOptions } from './helpers';

test('Actions visual matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT);
  await gotoStory(buildStoryOptions(undefined, ACTIONS_STORIES.visualMatrix));
  await waitForFonts();
  await assertVisualMatrixSnapshot(page);
});

test('Квоты проекта из меню действий', async ({ page, gotoStory, getByTestId, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT);
  await gotoStory(buildStoryOptions(undefined, { name: 'actions-actions-tests-quota', story: 'quota-overflow' }));
  await getByTestId(TEST_IDS.trigger).click();
  await page.getByText('Квоты проекта', { exact: true }).click();
  const modal = getByTestId(TEST_IDS.quotaModal);
  await expect(modal.getByText('vCPU', { exact: true })).toBeVisible();
  await waitForFonts();
  await expect(modal).toHaveScreenshot('quota-modal.png', SCREENSHOT_DEFAULT_OPTS);
});
