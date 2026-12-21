import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, listItemTestId } from './helpers';

test.describe('PageSidebar — rendering', () => {
  test('Свёрнутая панель показывает пункты меню при наведении', async ({ page, gotoStory, getByTestId }) => {
    await page.mouse.move(400, 200);
    await gotoStory(buildStoryOptions({ defaultOpen: false }));

    const row = getByTestId(listItemTestId('overview'));
    await expect(row).not.toBeInViewport();

    await page.mouse.move(2, 200);
    await expect(row).toBeInViewport({ ratio: 1 });
  });
});
