import { Locator, Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

import { MOBILE_VIEWPORT } from '#playwright-tooling/constants/common';
import { expect, test } from '#playwright-tooling/fixtures';
import { dataTestIdSelector, waitForStableBbox } from '#playwright-tooling/utils';

import { TEST_IDS as TOOLBAR_TEST_IDS } from '../../../toolbar/src/testIds';
import { SAVED_STATE_ID } from '../../stories/testIds';
import { buildStoryOptions, headerCellById, MOBILE_GLOBALS, TABLE_STORIES, TEST_IDS } from './helpers';

// Только browser-specific сценарии из закрытого списка e2e-testing-standard,
// не покрываемые Storybook play:
// 1. column resize — непрерывный mouse-drag (down → move → up) по resize-handle,
//    tanstack columnResizeMode='onEnd' применяет ширину на mouseup;
// 2. column reorder — real drag&drop через dnd-kit MouseSensor
//    (activationConstraint.distance=5, серия mousemove): заголовки таблицы и
//    строки меню настроек колонок (onItemsReorder у @ds/list);
// 3. savedState — персистентность ширины в localStorage через перезагрузку story;
// 4. infinite scroll — реальный скролл контейнера + IntersectionObserver;
// 5. mobile row-actions — тап по «⋮» в cards-view открывает actions BottomSheet
//    (требует mobile viewport + layoutType-глобал, вне play).
// 6. export — скачивание файлов в браузере.
// Клик/клавиатура/колбэки — в stories/Table/tests/Table.Interaction::play.

test('downloads CSV and XLSX from the desktop toolbar', async ({ page, gotoStory, getByTestId }) => {
  await gotoStory(buildStoryOptions({ showExport: true, layoutType: 'desktop' }));

  const trigger = getByTestId(TEST_IDS.component.export.trigger);
  await trigger.press('Enter');
  const [csv] = await Promise.all([page.waitForEvent('download'), getByTestId(TEST_IDS.component.export.csv).click()]);
  expect(csv.suggestedFilename()).toBe('users.csv');
  const csvContents = await readFile(await csv.path(), 'utf8');
  expect(csvContents).toMatch(/^\uFEFF"[^"]+"/);
  expect(csvContents).toContain('Анна Иванова');
  expect(csvContents).not.toContain('Лидия Козлова');

  await trigger.click();
  const [xlsx] = await Promise.all([
    page.waitForEvent('download'),
    getByTestId(TEST_IDS.component.export.xlsx).click(),
  ]);
  expect(xlsx.suggestedFilename()).toBe('users.xlsx');
  expect((await readFile(await xlsx.path())).subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
});

test('retries XLSX export after a download error', async ({ page, gotoStory, getByTestId }) => {
  await gotoStory(buildStoryOptions({ showExport: true, layoutType: 'desktop' }));
  await page.evaluate(() => {
    const createObjectURL = URL.createObjectURL.bind(URL);
    URL.createObjectURL = blob => {
      if (blob instanceof Blob && blob.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
        URL.createObjectURL = createObjectURL;
        throw new Error('Simulated XLSX download error');
      }
      return createObjectURL(blob);
    };
  });

  const trigger = getByTestId(TEST_IDS.component.export.trigger);
  const xlsxAction = getByTestId(TEST_IDS.component.export.xlsx);
  const errorMessage = page.getByRole('alert').filter({ hasText: 'Could not export data. Try again.' });

  await trigger.click();
  await xlsxAction.click();
  await expect(errorMessage).toBeVisible();
  await expect(trigger).toBeEnabled();

  await trigger.click();
  const [download] = await Promise.all([page.waitForEvent('download'), xlsxAction.click()]);
  expect(download.suggestedFilename()).toBe('users.xlsx');
  await expect(errorMessage).toBeHidden();
});

test('downloads all rows as CSV from the mobile overflow menu', async ({ page, gotoStory, getByTestId }) => {
  await page.setViewportSize(MOBILE_VIEWPORT);
  await gotoStory(
    buildStoryOptions({ showExport: true, exportFilteredRows: false }, TABLE_STORIES.playground, MOBILE_GLOBALS),
  );

  await getByTestId(TOOLBAR_TEST_IDS.moreActionsButton).click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    getByTestId(TEST_IDS.component.export.csv).click(),
  ]);
  expect(download.suggestedFilename()).toBe('users.csv');
  expect(await readFile(await download.path(), 'utf8')).toContain('Лидия Козлова');
});

const COMPONENT = TEST_IDS.component;

// Синхронизируй с PAGE_LENGTH в stories/Table/examples/Table.InfiniteScroll.stories.tsx
const INFINITE_PAGE_LENGTH = 15;

// ResizeHandle — 8px-зона по правой границе header-cell (z-index выше
// drag-wrapper'а dnd-kit); собственного test-id у неё нет, moving-part
// (TEST_IDS.headerResizeHandleMovingPart) появляется только в процессе resize.
async function dragResizeHandle(page: Page, header: Locator, deltaX: number): Promise<void> {
  const box = await header.boundingBox();
  if (!box) throw new Error('dragResizeHandle: header has no boundingBox');
  const y = box.y + box.height / 2;
  const handleX = box.x + box.width - 2;

  await page.mouse.move(handleX, y);
  await page.mouse.down();
  await page.mouse.move(handleX + deltaX, y, { steps: 8 });
  // во время drag отрисовывается moving-part индикатора resize
  await expect(page.locator(dataTestIdSelector(COMPONENT.headerResizeHandleMovingPart))).toBeVisible();
  await page.mouse.up();
}

test.describe('Table — interaction (real browser)', () => {
  test('column resize: mouse drag on the resize handle widens the column', async ({ page, gotoStory }) => {
    await gotoStory(buildStoryOptions());
    const nameHeader = headerCellById(page, 'name');
    await expect(nameHeader).toBeVisible();
    await waitForStableBbox(nameHeader);

    const before = await nameHeader.boundingBox();
    if (!before) throw new Error('name header has no boundingBox');

    const RESIZE_DELTA = 60;
    await dragResizeHandle(page, nameHeader, RESIZE_DELTA);

    await waitForStableBbox(nameHeader);
    const after = await nameHeader.boundingBox();
    if (!after) throw new Error('name header has no boundingBox after resize');
    // columnResizeMode='onEnd' — ширина применяется после mouseup; допуск на
    // субпиксельное округление и границы ячейки
    expect(after.width).toBeGreaterThan(before.width + RESIZE_DELTA - 15);
  });

  test('column reorder: dnd-kit header drag moves the column', async ({ page, gotoStory, getByTestId, dragTo }) => {
    // columnsSettings.enableDrag включён в args Playground'а
    await gotoStory(buildStoryOptions());
    const headerCells = getByTestId(COMPONENT.headerCell);
    await expect(headerCells.first()).toBeVisible();

    const orderBefore = await headerCells.evaluateAll(elements =>
      elements.map(el => el.getAttribute('data-header-id')),
    );
    expect(orderBefore.indexOf('name')).toBeLessThan(orderBefore.indexOf('email'));

    const nameHeader = headerCellById(page, 'name');
    const emailHeader = headerCellById(page, 'email');
    await waitForStableBbox(nameHeader);

    // mousedown в центре name-заголовка (listeners dnd-kit висят на drag-wrapper
    // внутри ячейки), движение со steps > activationConstraint.distance(5px),
    // drop в центре email-заголовка → arrayMove в onDragEnd
    await dragTo(nameHeader, { target: emailHeader, steps: 12 });

    await expect(async () => {
      const orderAfter = await headerCells.evaluateAll(elements =>
        elements.map(el => el.getAttribute('data-header-id')),
      );
      expect(orderAfter.indexOf('email')).toBeLessThan(orderAfter.indexOf('name'));
    }).toPass({ timeout: 3000 });
  });

  test('column reorder: settings menu drag updates table column order', async ({
    page,
    gotoStory,
    getByTestId,
    dragTo,
  }) => {
    await gotoStory(buildStoryOptions(undefined, TABLE_STORIES.columnsSettings));

    const headerCells = getByTestId(COMPONENT.headerCell);
    await expect(headerCells.first()).toBeVisible();

    const orderBefore = await headerCells.evaluateAll(elements =>
      elements.map(el => el.getAttribute('data-header-id')),
    );
    expect(orderBefore.indexOf('email')).toBeLessThan(orderBefore.indexOf('department'));

    await getByTestId(COMPONENT.columnSettings.trigger).click();
    const droplist = getByTestId(COMPONENT.columnSettings.droplist);
    await expect(droplist).toBeVisible();

    // enableDrag → onItemsReorder: ручка list__drag-handle у незакреплённых колонок.
    const emailRow = page.locator('[data-test-id="list__base-item_email"]');
    const departmentRow = page.locator('[data-test-id="list__base-item_department"]');
    await expect(emailRow).toBeVisible();
    await waitForStableBbox(emailRow);

    await dragTo(emailRow.getByTestId('list__drag-handle'), { target: departmentRow, steps: 12 });

    await expect(async () => {
      const orderAfter = await headerCells.evaluateAll(elements =>
        elements.map(el => el.getAttribute('data-header-id')),
      );
      expect(orderAfter.indexOf('department')).toBeLessThan(orderAfter.indexOf('email'));
    }).toPass({ timeout: 3000 });
  });

  test('savedState: resized column width persists in localStorage across reload', async ({ page, gotoStory }) => {
    // чистый прогон: первый заход уже пишет initial-ширины в localStorage —
    // удаляем ключ и перезагружаем story
    await gotoStory(buildStoryOptions(undefined, TABLE_STORIES.savedState));
    await page.evaluate(id => localStorage.removeItem(id), SAVED_STATE_ID);
    await gotoStory(buildStoryOptions(undefined, TABLE_STORIES.savedState));

    const nameHeader = headerCellById(page, 'name');
    await expect(nameHeader).toBeVisible();
    await waitForStableBbox(nameHeader);
    const before = await nameHeader.boundingBox();
    if (!before) throw new Error('name header has no boundingBox');

    const RESIZE_DELTA = 80;
    await dragResizeHandle(page, nameHeader, RESIZE_DELTA);
    await waitForStableBbox(nameHeader);
    const resized = await nameHeader.boundingBox();
    if (!resized) throw new Error('name header has no boundingBox after resize');
    expect(resized.width).toBeGreaterThan(before.width + RESIZE_DELTA - 20);

    // ширина записана в localStorage под savedState.id
    const savedRaw = await page.evaluate(id => localStorage.getItem(id), SAVED_STATE_ID);
    expect(savedRaw).toContain('resizeState');

    // полная перезагрузка story → init-ширина читается из localStorage
    await gotoStory(buildStoryOptions(undefined, TABLE_STORIES.savedState));
    await expect(nameHeader).toBeVisible();
    await waitForStableBbox(nameHeader);
    const after = await nameHeader.boundingBox();
    if (!after) throw new Error('name header has no boundingBox after reload');
    expect(Math.abs(after.width - resized.width)).toBeLessThanOrEqual(2);

    await page.evaluate(id => localStorage.removeItem(id), SAVED_STATE_ID);
  });

  test('infinite scroll: scrolling to the end loads the next batch of rows', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, TABLE_STORIES.infiniteScroll));
    const rows = getByTestId(COMPONENT.bodyRow);
    await expect(rows).toHaveCount(INFINITE_PAGE_LENGTH);

    // скролл последней строки в видимую область приводит scroll-стаб (scrollRef)
    // во viewport — IntersectionObserver story дозагружает следующую порцию
    await rows.last().scrollIntoViewIfNeeded();

    // story добирает одну порцию (loading 400ms); skeleton-строки в процессе
    // транзиентны — toHaveCount ретраится до финальных 2×PAGE_LENGTH
    await expect(rows).toHaveCount(INFINITE_PAGE_LENGTH * 2, { timeout: 10_000 });
  });

  test('mobile row actions: tap on cards-view trigger opens the actions bottom sheet', async ({
    page,
    gotoStory,
    getByTestId,
  }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await gotoStory(buildStoryOptions(undefined, TABLE_STORIES.rowActions, MOBILE_GLOBALS));

    // На mobile layout table рендерится в cards-view; RowActionsButton — триггер MobileDroplist,
    // открывающий actions-sheet кликом (onClick инжектится MobileDroplist в клонированный триггер).
    // Регрессия-guard проброса props из RowActionsButton в <Button>: без него тап «⋮» не открывал sheet.
    const trigger = getByTestId(COMPONENT.rowActions.droplistTrigger).first();
    await trigger.click();

    await expect(getByTestId(COMPONENT.rowActions.droplist)).toBeVisible();
    await expect(getByTestId(COMPONENT.rowActions.option).first()).toBeVisible();
  });
});
