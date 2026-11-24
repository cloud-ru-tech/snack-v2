import { MATCH_SNAPSHOT_DEFAULT_OPTS, SCREENSHOT_DEFAULT_OPTS } from '#playwright-tooling/constants/common';
import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { expect, test } from '#playwright-tooling/fixtures';
import {
  assertVisualMatrixSnapshot,
  composeScreenshots,
  ScreenshotCell,
  screenshotWithPadding,
} from '#playwright-tooling/utils';

import { BENEFITS_PROMO_TEST_IDS as TEST_IDS } from '../../src/components/SectionCardsBenefitsPromo/constants';
import { buildStoryOptions } from './helpers';

test('SectionCardsBenefitsPromo — visual-matrix', async ({ page, gotoStory, waitForFonts }, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT, `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`);
  await page.setViewportSize({ width: 1472, height: 1000 });
  await gotoStory(buildStoryOptions('visual-matrix'));
  await waitForFonts();
  await assertVisualMatrixSnapshot(page);
});

test('SectionCardsBenefitsPromo — interaction states match the card design', async ({
  page,
  gotoStory,
  waitForFonts,
}, testInfo) => {
  test.skip(testInfo.project.name !== VISUAL_BASELINE_PROJECT, `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`);
  await page.setViewportSize({ width: 1100, height: 800 });
  const cells: ScreenshotCell[] = [];

  for (const layoutType of ['desktop', 'tablet', 'mobile']) {
    const options = buildStoryOptions(layoutType);
    await gotoStory({ ...options, name: `${options.name}-card` });
    await waitForFonts();
    const card = page.getByTestId(TEST_IDS.card);
    const capture = async (state: string) => {
      cells.push({
        label: `${layoutType} / ${state}`,
        png: await screenshotWithPadding(page, card, 8, SCREENSHOT_DEFAULT_OPTS),
      });
    };

    await page.mouse.move(1090, 790);
    await capture('default');
    await card.hover();
    await expect(card.getByTestId(TEST_IDS.background)).toHaveCSS('opacity', '1');
    await capture('hover');
    await page.mouse.down();
    await capture('pressed');
    await page.mouse.up();
    await page.mouse.move(1090, 790);
    await card.getByTestId(TEST_IDS.cardLink).focus();
    await expect(card).toHaveCSS('outline-style', 'solid');
    await capture('focus');
  }

  const composite = await composeScreenshots(cells, { layout: 'grid', columns: 4 });
  expect(composite).toMatchSnapshot('interaction-states.png', MATCH_SNAPSHOT_DEFAULT_OPTS);
});
