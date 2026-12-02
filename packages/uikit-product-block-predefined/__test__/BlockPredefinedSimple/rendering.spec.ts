import { expect, test } from '#playwright-tooling/fixtures';

import { BLOCK_PREDEFINED_SIMPLE_TEST_ID, buildStoryOptions } from './helpers';

test('На десктопе Tab переводит фокус между действиями', async ({ page, gotoStory, getByTestId }) => {
  await gotoStory(buildStoryOptions());
  const block = getByTestId(BLOCK_PREDEFINED_SIMPLE_TEST_ID);
  const secondary = block.getByRole('button', { name: 'Экспортировать' });
  const primary = block.getByRole('button', { name: 'Пригласить' });
  const menu = block.getByRole('button', { name: /Другие действия|More actions/ });
  await secondary.focus();
  await page.keyboard.press('Tab');
  await expect(primary).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(menu).toBeFocused();
});

test('На мобильном вторичное действие доступно через меню', async ({ page, gotoStory, getByTestId }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await gotoStory({ ...buildStoryOptions(), globals: { layoutType: 'mobile' } });
  const block = getByTestId(BLOCK_PREDEFINED_SIMPLE_TEST_ID);
  const primary = block.getByRole('button', { name: 'Пригласить' });
  await expect(primary).toBeVisible();
  await expect(block.getByRole('button', { name: 'Экспортировать' })).toHaveCount(0);
  await block.getByRole('button', { name: /Другие действия|More actions/ }).click();
  const sheet = page.getByRole('dialog');
  await expect(sheet.getByText('Экспортировать', { exact: true })).toBeVisible();
  await expect(sheet.getByText('История изменений', { exact: true })).toBeVisible();
  await expect(sheet.getByRole('separator')).toHaveCount(0);
});

test('Действия сворачиваются по ширине родителя и возвращаются при расширении', async ({
  page,
  gotoStory,
  getByTestId,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await gotoStory(buildStoryOptions({ title: 'Участники проекта и управление доступом' }));
  const block = getByTestId(BLOCK_PREDEFINED_SIMPLE_TEST_ID);
  const secondary = block.getByRole('button', { name: 'Экспортировать' });
  await expect(secondary).toBeVisible();
  await block.evaluate(el => {
    if (el.parentElement) el.parentElement.style.width = '320px';
  });
  await expect(secondary).toHaveCount(0);
  await block.getByRole('button', { name: /Другие действия|More actions/ }).click();
  await expect(page.getByText('Экспортировать', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await block.evaluate(el => {
    if (el.parentElement) el.parentElement.style.width = '100%';
  });
  await expect(secondary).toBeVisible();
});
