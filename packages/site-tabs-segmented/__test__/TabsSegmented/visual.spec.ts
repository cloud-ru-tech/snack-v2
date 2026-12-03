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

import { buildStoryOptions, itemTestId, TABS_SEGMENTED_STORIES, TEST_IDS } from './helpers';

// Строки матрицы: направление ряда и клавиши, которыми фокус попадает на невыбранную вкладку «Сеть».
// У horizontal с переносом у неё есть сосед справа и ряд сверху — видно, что их линии не перекрывают рамку.
const ORIENTATIONS = [
  { orientation: 'horizontal', args: { orientation: 'horizontal', wrap: true }, toUnselected: 'ArrowLeft' },
  { orientation: 'vertical', args: { orientation: 'vertical' }, toUnselected: 'ArrowUp' },
] as const;

// Сброс ввода между ячейками: снять фокус и hover, вернуть точку старта Tab-навигации в начало документа —
// Chrome помнит её после фокуса, и без сброса Tab уходит за компонент.
async function resetInput(page: Page): Promise<void> {
  await page.evaluate(() => {
    (document.activeElement as HTMLElement | null)?.blur();
    document.body.setAttribute('tabindex', '-1');
    document.body.focus();
    document.body.removeAttribute('tabindex');
  });
  await page.mouse.move(0, 0);
}

test.describe('TabsSegmented — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== VISUAL_BASELINE_PROJECT,
      `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`,
    );
  });

  test('visual-matrix', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, TABS_SEGMENTED_STORIES.visualMatrix));
    await waitForFonts();

    for (const [size, iconSize] of Object.entries({ s: '16px', m: '24px', l: '24px' })) {
      const group = page.locator(`[role="tablist"][aria-orientation="vertical"][data-size="${size}"]`);
      const icon = group.getByTestId('icon-placeholder').first();
      await expect(icon).toHaveCSS('width', iconSize);
      await expect(icon).toHaveCSS('height', iconSize);
    }
    await assertVisualMatrixSnapshot(page);
  });

  // Состояния у horizontal и vertical устроены по-разному: у vertical hover и рамка фокуса покрывают ячейку
  // с описанием и ссылкой, а содержимое выбранной вкладки — в противоположной схеме. Hover — у невыбранной
  // вкладки, focus — у выбранной (рамка инверсная) и у невыбранной (обычная).
  // Порядок строк важен: перед vertical фокус стоит на невыбранной horizontal-вкладке, и смена направления её
  // размонтирует. Ячейка `vertical / focus` проверяет, что Tab после этого попадает на выбранную вкладку.
  test('orientation × state matrix', async ({ page, gotoStory, getByTestId, waitForFonts, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    await waitForFonts();

    const root = getByTestId(TEST_IDS.root);
    const hoverTarget = getByTestId(itemTestId('data'));
    const cells: ScreenshotCell[] = [];

    for (const { orientation, args, toUnselected } of ORIENTATIONS) {
      await setStoryArgs(args);

      const states = [
        { label: 'default', activate: async () => {} },
        { label: 'hover', activate: () => hoverTarget.hover() },
        { label: 'focus', activate: () => page.keyboard.press('Tab') },
        {
          label: 'focus (unselected)',
          activate: async () => {
            await page.keyboard.press('Tab');
            await page.keyboard.press('End');
            await page.keyboard.press(toUnselected);
          },
        },
      ];

      for (const { label, activate } of states) {
        await resetInput(page);
        await activate();
        await waitForStableBbox(root);
        cells.push({
          label: `${orientation} / ${label}`,
          png: await screenshotWithPadding(page, root, 8, SCREENSHOT_DEFAULT_OPTS),
        });
      }
    }

    const composite = await composeScreenshots(cells, { layout: { type: 'grid', columns: 4 } });
    expect(composite).toMatchSnapshot('orientation-state-matrix.png', MATCH_SNAPSHOT_DEFAULT_OPTS);
  });
});
