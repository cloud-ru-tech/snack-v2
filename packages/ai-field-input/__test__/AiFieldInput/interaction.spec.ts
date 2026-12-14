import { MOBILE_VIEWPORT } from '#playwright-tooling/constants/common';
import { expect, Locator, Page, test } from '#playwright-tooling/fixtures';

import { SECURE_MODE } from '../../src/constants';
import {
  AI_FIELD_INPUT_STORIES,
  ATTACHMENT_TEST_IDS,
  buildStoryOptions,
  PLUS_SELECTED_TEST_ID,
  SENT_COUNT_TEST_ID,
  TEST_IDS,
} from './helpers';

/** Верхний паддинг рамки: над вложениями и полем. */
async function clickFramePadding(field: Locator) {
  const box = await field.boundingBox();
  if (!box) throw new Error('field is not rendered');
  await field.click({ position: { x: box.width / 2, y: 4 } });
}

/** Промежуток между полем ввода и футером. */
async function clickGapAboveFooter(page: Page, footer: Locator) {
  const box = await footer.boundingBox();
  if (!box) throw new Error('footer is not rendered');
  await page.mouse.click(box.x + box.width / 2, box.y - 4);
}

/** Пустое место футера между левыми и правыми кнопками. */
async function clickFooterGap(footer: Locator) {
  await footer.click();
}

test.describe('AiFieldInput — interaction', () => {
  test('attachments row shows arrows only on overflow', async ({ page, gotoStory, getByTestId }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await gotoStory(buildStoryOptions());

    await expect(getByTestId(TEST_IDS.attachmentsPrev)).toHaveCount(0);
    await expect(getByTestId(TEST_IDS.attachmentsNext)).toBeVisible();

    await getByTestId(TEST_IDS.attachmentsNext).click();
    await expect(getByTestId(TEST_IDS.attachmentsPrev)).toBeVisible();
  });

  test('mobile: slash is plain text, skills and connectors open as levels of the plus sheet', async ({
    page,
    gotoStory,
    getByTestId,
  }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await gotoStory({ ...buildStoryOptions({ showAttachments: false }), globals: { layoutType: 'mobile' } });
    const editor = getByTestId(TEST_IDS.editor);
    const menuItems = getByTestId(TEST_IDS.menuItem);
    const back = getByTestId(TEST_IDS.actionListBack);

    await editor.click();
    await page.keyboard.type('/ @');
    await expect(getByTestId(TEST_IDS.actionList)).toHaveCount(0);
    await expect(editor).toHaveText('/ @');

    await getByTestId(TEST_IDS.plus).click();
    await expect(menuItems.nth(0).getByTestId('icon-chevron-right')).toHaveCount(0);
    await expect(menuItems.nth(1).getByTestId('icon-chevron-right')).toBeVisible();
    await expect(menuItems.nth(2).getByTestId('icon-chevron-right')).toBeVisible();
    await menuItems.nth(1).click();
    await expect(back).toHaveText('Back');
    await expect(getByTestId('summarize')).toBeVisible();

    await back.click();
    await expect(menuItems).toHaveCount(3);

    await menuItems.nth(1).click();
    await getByTestId('agents').click();
    await expect(back).toHaveText('Back');
    await getByTestId('hermes').click();
    await expect(menuItems).toHaveCount(0);
    await expect(getByTestId(TEST_IDS.chip)).toHaveCount(1);
    await expect(editor).toBeFocused();

    await getByTestId(TEST_IDS.plus).click();
    await menuItems.nth(2).click();
    await expect(back).toHaveText('Back');
    await getByTestId('team').click();
    await expect(getByTestId(TEST_IDS.chip)).toHaveCount(2);
  });

  test('mobile: Back uses pinTop with a divider only when the model sheet list overflows', async ({
    page,
    gotoStory,
    getByTestId,
  }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await gotoStory({
      ...buildStoryOptions({ showAttachments: false, showBanner: false }),
      globals: { layoutType: 'mobile' },
    });

    await getByTestId(TEST_IDS.model).click();
    const sheet = getByTestId(TEST_IDS.modelSheet);
    await sheet.getByRole('menuitem', { name: /^Model/ }).click();
    const back = sheet.getByRole('menuitem', { name: 'Back', exact: true });
    const body = sheet.getByTestId('bottom-sheet__body');
    const pinned = sheet.getByTestId('list__pin-top-group-item');

    await expect.poll(() => body.evaluate(element => element.scrollHeight - element.clientHeight)).toBe(0);
    await expect(pinned).toHaveCount(0);
    await page.setViewportSize({ width: 320, height: 425 });
    await expect.poll(() => body.evaluate(element => element.scrollHeight - element.clientHeight)).toBeGreaterThan(100);
    await expect(pinned.getByRole('menuitem', { name: 'Back', exact: true })).toBeVisible();
    await expect(pinned.getByRole('separator')).toBeVisible();
    await body.evaluate(element => element.scrollTo({ top: 120 }));
    await expect.poll(() => body.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
    await expect(back).toBeInViewport();

    await page.setViewportSize({ width: 320, height: 900 });
    await expect(pinned).toHaveCount(0);
    await expect(back).toBeVisible();

    await back.click();
    await expect(sheet.getByRole('menuitem', { name: /^Effort/ })).toBeVisible();
  });
});

test.describe('AiFieldInput — focus from the frame', () => {
  test('click on empty frame area focuses the editor and keeps the caret', async ({ page, gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, AI_FIELD_INPUT_STORIES.fieldFocus));
    const field = getByTestId(TEST_IDS.field);
    const footer = getByTestId(TEST_IDS.footer);
    const editor = getByTestId(TEST_IDS.editor);

    await clickFramePadding(field);
    await expect(editor).toBeFocused();

    await page.keyboard.type('abc');
    await page.keyboard.press('ArrowLeft');
    await clickFooterGap(footer);
    await expect(editor).toBeFocused();
    await page.keyboard.type('X');
    await expect(editor).toHaveText('abXc');

    await page.mouse.click(1, 1);
    await expect(editor).not.toBeFocused();
    await clickGapAboveFooter(page, footer);
    await expect(editor).toBeFocused();
    await page.keyboard.type('Y');
    await expect(editor).toHaveText('abXYc');
  });

  for (const secure of [SECURE_MODE.Singleline, SECURE_MODE.Multiline]) {
    test(`secure ${secure}: click on empty frame area focuses the field and keeps the caret`, async ({
      page,
      gotoStory,
      getByTestId,
    }) => {
      await gotoStory(buildStoryOptions({ secure }, AI_FIELD_INPUT_STORIES.fieldFocus));
      const field = getByTestId(TEST_IDS.field);
      const footer = getByTestId(TEST_IDS.footer);
      const input = getByTestId(TEST_IDS.secureInput);

      await clickFramePadding(field);
      await expect(input).toBeFocused();

      await page.keyboard.type('abc');
      await page.keyboard.press('ArrowLeft');
      await clickFooterGap(footer);
      await expect(input).toBeFocused();
      await page.keyboard.type('X');
      await expect(input).toHaveValue('abXc');

      await page.mouse.click(1, 1);
      await expect(input).not.toBeFocused();
      await clickGapAboveFooter(page, footer);
      await expect(input).toBeFocused();
    });
  }

  test('footer buttons keep working', async ({ page, gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, AI_FIELD_INPUT_STORIES.fieldFocus));
    const editor = getByTestId(TEST_IDS.editor);

    // Меню рендерится в портале: его клики всплывают к рамке по дереву React и не должны перехватываться.
    await getByTestId(TEST_IDS.plus).click();
    await getByTestId(TEST_IDS.menuItem).first().click();
    await expect(getByTestId(PLUS_SELECTED_TEST_ID)).toHaveText('files');

    await clickFramePadding(getByTestId(TEST_IDS.field));
    await expect(editor).toBeFocused();
    await page.keyboard.type('hello');
    await expect(editor).toHaveText('hello');
    await getByTestId(TEST_IDS.send).click();
    await expect(getByTestId(SENT_COUNT_TEST_ID)).toHaveText('1');
    await expect(editor).toHaveText('');
  });

  test('secure: eye button toggles the value visibility', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ secure: SECURE_MODE.Singleline }, AI_FIELD_INPUT_STORIES.fieldFocus));
    const input = getByTestId(TEST_IDS.secureInput);
    const toggle = getByTestId(TEST_IDS.secureToggle);

    await expect(input).toHaveAttribute('type', 'password');
    await toggle.click();
    await expect(input).toHaveAttribute('type', 'text');
    await toggle.click();
    await expect(input).toHaveAttribute('type', 'password');
  });

  test('attachments and their buttons keep working and do not focus the field', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, AI_FIELD_INPUT_STORIES.fieldFocus));
    const editor = getByTestId(TEST_IDS.editor);
    const attachments = getByTestId(ATTACHMENT_TEST_IDS.root);

    await attachments.first().click();
    await expect(editor).not.toBeFocused();

    await getByTestId(ATTACHMENT_TEST_IDS.retry).click();
    await expect(getByTestId(ATTACHMENT_TEST_IDS.retry)).toHaveCount(0);
    await expect(editor).not.toBeFocused();

    await attachments.first().hover();
    await getByTestId(ATTACHMENT_TEST_IDS.remove).first().click();
    await expect(attachments).toHaveCount(1);
    await expect(editor).not.toBeFocused();
  });

  test('disabled field does not take focus from the frame', async ({ page, gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ disabled: true }, AI_FIELD_INPUT_STORIES.fieldFocus));

    await clickFramePadding(getByTestId(TEST_IDS.field));
    await clickFooterGap(getByTestId(TEST_IDS.footer));
    await expect(getByTestId(TEST_IDS.editor)).not.toBeFocused();
    await expect.poll(() => page.evaluate(() => document.activeElement === document.body)).toBe(true);
  });
});
