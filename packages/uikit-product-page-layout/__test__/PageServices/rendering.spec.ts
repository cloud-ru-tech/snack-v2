import { expect, test } from '#playwright-tooling/fixtures';

import {
  buildStoryOptions,
  INTERNAL_TEST_IDS,
  PAGE_SERVICES_LAYOUTS,
  PAGE_SERVICES_STORIES,
  PAGE_SERVICES_TEST_ID,
  TEST_IDS,
} from './helpers';

test.describe('PageServices — rendering', () => {
  test('playground renders root', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(PAGE_SERVICES_TEST_ID)).toBeVisible();
  });

  // Обе раскладки монтируются (desktop → PageServices, mobile → MobilePageServices).
  test.describe('layoutType', () => {
    for (const layoutType of PAGE_SERVICES_LAYOUTS) {
      test(`renders root in ${layoutType}`, async ({ gotoStory, getByTestId }) => {
        await gotoStory(buildStoryOptions(undefined, PAGE_SERVICES_STORIES.playground, { layoutType }));
        await expect(getByTestId(PAGE_SERVICES_TEST_ID)).toBeVisible();
      });
    }
  });

  // Action-ссылка (`as='a'` + `href`) рендерится нативным анкором: работают средняя кнопка,
  // «копировать адрес ссылки», контекстное меню. `rel` при `target='_blank'` проставляет `Button`.
  test('action with as=a renders native anchor', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());

    const link = getByTestId(TEST_IDS.pageServices.linkAction);

    await expect(link).toBeVisible();
    await expect(link).toHaveJSProperty('tagName', 'A');
    await expect(link).toHaveAttribute('href', 'https://cloud.ru/docs');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

test('dynamic actions move into the menu and return after resizing', async ({ page, gotoStory, getByTestId }) => {
  await page.setViewportSize({ width: 600, height: 844 });
  await gotoStory(buildStoryOptions({ maxVisibleActionsItems: 2 }, undefined, { layoutType: 'mobile' }));
  const primary = getByTestId(TEST_IDS.pageServices.primaryAction);
  const secondary = getByTestId(TEST_IDS.pageServices.linkAction);
  const menu = getByTestId(INTERNAL_TEST_IDS.mobileActions.trigger);
  await expect(primary).toBeVisible();
  await expect(secondary).toBeVisible();
  await expect(menu).toBeVisible();

  await page.setViewportSize({ width: 260, height: 844 });
  await expect(primary).toBeVisible();
  await expect(secondary).toHaveCount(0);
  await expect(menu).toBeVisible();
  await menu.click();
  await expect(page.getByText('Документация', { exact: true })).toBeVisible();
  await expect(page.getByText('Перезагрузить', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');

  await page.setViewportSize({ width: 600, height: 844 });
  await expect(secondary).toBeVisible();
  await expect(menu).toBeVisible();
});

test('custom action moves between inline content and a menu item', async ({ page, gotoStory, getByTestId }) => {
  await page.setViewportSize({ width: 700, height: 844 });
  await gotoStory(
    buildStoryOptions(
      undefined,
      { ...PAGE_SERVICES_STORIES.playground, story: 'custom-actions' },
      { layoutType: 'mobile' },
    ),
  );
  const row = getByTestId(INTERNAL_TEST_IDS.mobileActions.root);
  const customButton = row.getByRole('button', { name: 'Создать снимок диска' });
  await expect(customButton).toBeVisible();
  await page.setViewportSize({ width: 260, height: 844 });
  await expect(customButton).toHaveCount(0);
  const trigger = getByTestId(INTERNAL_TEST_IDS.mobileActions.trigger);
  await trigger.click();
  const item = page.getByText('Создать снимок диска', { exact: true });
  await expect(item).toBeVisible();
  await item.click();
  await expect(item).not.toBeVisible();
  await page.setViewportSize({ width: 700, height: 844 });
  await expect(customButton).toBeVisible();
});

for (const layoutType of PAGE_SERVICES_LAYOUTS) {
  test(`hidden custom actions do not render or occupy slots in ${layoutType}`, async ({
    page,
    gotoStory,
    getByTestId,
  }) => {
    await page.setViewportSize({ width: 700, height: 844 });
    await gotoStory(
      buildStoryOptions(
        undefined,
        { ...PAGE_SERVICES_STORIES.playground, story: 'hidden-custom-actions' },
        { layoutType },
      ),
    );
    await expect(page.getByRole('button', { name: 'Создать снимок диска' })).toBeVisible();
    await expect(page.getByText('Скрытое действие', { exact: true })).toHaveCount(0);
    const trigger = getByTestId(INTERNAL_TEST_IDS.mobileActions.trigger);
    await expect(trigger).toHaveCount(0);

    if (layoutType === 'mobile') {
      await page.setViewportSize({ width: 260, height: 844 });
      await trigger.click();
      await expect(page.getByText('Создать снимок диска', { exact: true })).toBeVisible();
      await expect(page.getByText('Скрытое действие', { exact: true })).toHaveCount(0);
    }
  });
}
