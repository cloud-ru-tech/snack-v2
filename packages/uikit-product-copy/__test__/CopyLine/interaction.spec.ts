import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, COPY_LINE_STORIES, TEST_IDS } from './helpers';

// Browser-specific: real clipboard read via navigator.clipboard. Behavioral click/keyboard
// (focus, Enter, Space, onClick fires) is covered in tests/CopyLine.InteractionTest.stories.tsx::play.
test.describe('CopyLine — interaction (browser clipboard)', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'Clipboard permissions are only supported in Chromium');

  test.beforeEach(async ({ context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  });

  test('click on root copies content via real clipboard', async ({ page, gotoStory, getByTestId }) => {
    const value = 'line-copy-value';
    await gotoStory(buildStoryOptions({ content: value, valueToCopy: undefined, copyButtonHideStrategy: 'never' }));

    const root = getByTestId(TEST_IDS.copyLine.root);
    await root.hover();
    await expect(page.getByRole('tooltip')).toHaveText(value);
    await root.click();

    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toBe(value);
  });

  test('valueToCopy overrides displayed content in clipboard', async ({ page, gotoStory, getByTestId }) => {
    await gotoStory(
      buildStoryOptions({
        content: 'displayed text',
        valueToCopy: 'overridden-value',
        copyButtonHideStrategy: 'never',
      }),
    );

    const root = getByTestId(TEST_IDS.copyLine.root);
    await root.hover();
    await expect(page.getByRole('tooltip')).toHaveText('overridden-value');
    await root.click();

    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toBe('overridden-value');
  });

  test('tooltip=false suppresses both hints on truncated content without disabling copy', async ({
    page,
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions({ content: 'long'.repeat(100), valueToCopy: 'short' }));
    const text = getByTestId(TEST_IDS.copyLineTruncateString);
    await text.hover();
    const tooltip = page.getByRole('tooltip');
    await expect(tooltip).toHaveText('short');

    await setStoryArgs({ tooltip: false });
    await expect(tooltip).toHaveCount(0);
    await text.hover();
    await text.click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('short');
    await expect(tooltip).toHaveCount(0);
  });

  test('Tab reaches the hover-only button next to text and after a link', async ({ page, gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, COPY_LINE_STORIES.keyboardNavigation));
    const buttons = getByTestId(TEST_IDS.copyLine.copyButton);
    const link = page.getByRole('link', { name: 'Resource' });
    await page.mouse.move(0, 0);
    await expect(buttons.first()).toBeHidden();

    await link.focus();
    await page.keyboard.press('Shift+Tab');
    await expect(buttons.first()).toBeFocused();
    await expect(buttons.first()).toBeVisible();
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('plain-value');

    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(buttons.first()).toBeHidden();
    await page.keyboard.press('Tab');
    await expect(buttons.last()).toBeFocused();
    await expect(buttons.last()).toBeVisible();
    await page.keyboard.press('Space');
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('resource-id');

    await page.keyboard.press('Shift+Tab');
    await expect(link).toBeFocused();
  });
});
