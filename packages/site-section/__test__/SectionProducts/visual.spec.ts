import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import {
  assertInteractionStatesSnapshot,
  assertVisualMatrixSnapshot,
  waitForStableRender,
} from '#playwright-tooling/utils';

import { buildStoryOptions } from './helpers';

test('SectionProducts — visual-matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT, `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await gotoStory(buildStoryOptions('visual-matrix'));
  await waitForFonts();
  await page.mouse.move(0, 0);
  await assertVisualMatrixSnapshot(page);
});

test('SectionProducts — product description on hover and keyboard focus', async ({
  page,
  gotoStory,
  waitForFonts,
}, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT, `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`);
  await page.setViewportSize({ width: 1024, height: 1000 });
  const options = buildStoryOptions('long-content');
  await gotoStory({
    ...options,
    name: 'sectionproducts-tests-interaction',
    globals: { ...options.globals, layoutType: 'desktopSmall' },
  });
  await waitForFonts();
  const card = page.getByTestId('section-products__card-product-1');
  await card.scrollIntoViewIfNeeded();
  await assertInteractionStatesSnapshot(page, {
    target: card,
    focusAction: async () => {
      await page.keyboard.press('Tab');
      await card.focus();
    },
    settle: () => waitForStableRender(card, { stableForMs: 250 }),
  });
});
