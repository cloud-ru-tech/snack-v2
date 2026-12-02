import { MATCH_SNAPSHOT_DEFAULT_OPTS, SCREENSHOT_DEFAULT_OPTS } from '#playwright-tooling/constants/common';
import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { expect, Page, test } from '#playwright-tooling/fixtures';
import {
  assertVisualMatrixSnapshot,
  composeScreenshots,
  ScreenshotCell,
  screenshotWithPadding,
  waitForStableBbox,
} from '#playwright-tooling/utils';

import { CTA_ACCENT_CARD_SIZE } from '../../src/constants';
import { buildStoryOptions, CTA_ACCENT_CARD_STORIES, TEST_IDS } from './helpers';

async function resetInput(page: Page): Promise<void> {
  await page.evaluate(() => {
    (document.activeElement as HTMLElement | null)?.blur();
    document.body.setAttribute('tabindex', '-1');
    document.body.focus();
    document.body.removeAttribute('tabindex');
  });
  await page.mouse.move(0, 0);
}

test.describe('CtaAccentCard — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== VISUAL_BASELINE_PROJECT,
      `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`,
    );
  });

  test('visual-matrix', async ({ page, gotoStory, waitForFonts }) => {
    await page.setViewportSize({ width: 1800, height: 1000 });
    await gotoStory(buildStoryOptions(undefined, CTA_ACCENT_CARD_STORIES.visualMatrix));
    await waitForFonts();
    await assertVisualMatrixSnapshot(page);
  });

  test('size × state matrix', async ({ page, gotoStory, getByTestId, waitForFonts, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    await waitForFonts();
    const root = getByTestId(TEST_IDS.root);
    const cells: ScreenshotCell[] = [];

    for (const size of Object.values(CTA_ACCENT_CARD_SIZE)) {
      await setStoryArgs({ size });
      const states: { label: string; activate(): Promise<void>; deactivate?(): Promise<void> }[] = [
        { label: 'default', activate: async () => {} },
        { label: 'hover', activate: () => root.hover() },
        { label: 'focus', activate: () => page.keyboard.press('Tab') },
        {
          label: 'pressed',
          activate: async () => {
            await root.hover();
            await page.mouse.down();
          },
          deactivate: () => page.mouse.up(),
        },
      ];

      for (const state of states) {
        await resetInput(page);
        await state.activate();
        try {
          await waitForStableBbox(root);
          cells.push({
            label: `${size} / ${state.label}`,
            png: await screenshotWithPadding(page, root, 8, SCREENSHOT_DEFAULT_OPTS),
          });
        } finally {
          await state.deactivate?.();
        }
      }
    }

    const composite = await composeScreenshots(cells, { layout: { type: 'grid', columns: 4 } });
    expect(composite).toMatchSnapshot('size-state-matrix.png', MATCH_SNAPSHOT_DEFAULT_OPTS);
  });
});
