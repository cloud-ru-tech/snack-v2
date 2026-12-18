import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

// Browser-specific: real clipboard read via navigator.clipboard. Behavioral click/keyboard
// (focus, Enter, Space, onClick fires) is covered in tests/CopyButton.InteractionTest.stories.tsx::play.
test.describe('CopyButton — interaction (browser clipboard)', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'Clipboard permissions are only supported in Chromium');

  test.beforeEach(async ({ context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  });

  test('click copies valueToCopy into the real clipboard', async ({ page, gotoStory, getByTestId }) => {
    const value = 'abcdef0123456789'.repeat(10);
    await gotoStory(buildStoryOptions({ valueToCopy: value }));

    const button = getByTestId(TEST_IDS.copyButton.root);
    await button.hover();
    const tooltip = page.getByRole('tooltip');
    await expect(tooltip).toHaveText(value);
    await button.click();

    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toBe(value);
  });

  test('keyboard focus shows and Enter copies numeric zero', async ({ page, gotoStory, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    await setStoryArgs({ valueToCopy: 0 });
    await page.keyboard.press('Tab');
    await expect(page.getByRole('tooltip')).toHaveText('0');
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('0');
  });
});
