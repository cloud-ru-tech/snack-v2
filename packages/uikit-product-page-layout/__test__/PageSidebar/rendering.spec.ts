import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, INTERNAL_TEST_IDS, listItemTestId, PAGE_SIDEBAR_TEST_ID } from './helpers';

test.describe('PageSidebar — rendering', () => {
  test('Заголовок, поиск и пункты меню сохраняют высоту строки L', async ({ gotoStory, getByTestId, waitForFonts }) => {
    await gotoStory(buildStoryOptions());
    await waitForFonts();

    const header = getByTestId(INTERNAL_TEST_IDS.useItemsCreatorPinTop);
    await expect(header).toHaveCSS('height', '40px');
    await getByTestId(listItemTestId('network')).click();

    for (const id of ['overview', 'vpc', 'docs']) {
      const row = getByTestId(listItemTestId(id));
      await expect(row).toHaveAttribute('data-size', 'l');
      await expect(row).toHaveCSS('height', '40px');
    }

    await getByTestId(INTERNAL_TEST_IDS.sidebarSearch.trigger).click();
    await expect(getByTestId(INTERNAL_TEST_IDS.sidebarSearchValueSearch)).toHaveCSS('width', '200px');
    await expect(header).toHaveCSS('height', '40px');
  });

  test('Свёрнутая панель показывает пункты L при наведении', async ({ page, gotoStory, getByTestId }) => {
    await page.mouse.move(400, 200);
    await gotoStory(buildStoryOptions({ defaultOpen: false }));

    const sidebar = getByTestId(PAGE_SIDEBAR_TEST_ID);
    const row = getByTestId(listItemTestId('overview'));
    await expect(sidebar).toHaveAttribute('data-collapsed', 'true');
    await expect(sidebar).toHaveCSS('width', '1px');
    await expect(row).not.toBeInViewport();

    await page.mouse.move(2, 200);
    await expect(row).toBeInViewport({ ratio: 1 });
    await expect(row).toHaveCSS('height', '40px');
    await expect(sidebar).toHaveAttribute('data-collapsed', 'true');
  });
});
