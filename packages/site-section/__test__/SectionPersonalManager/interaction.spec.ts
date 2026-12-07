import { expect, test } from '#playwright-tooling/fixtures';
import { getStorybookUrl } from '#playwright-tooling/utils';

import { buildStoryOptions, serveManagerReact, TEST_IDS } from './helpers';

const LAYOUTS = [
  { layoutType: 'desktop', width: 1440 },
  { layoutType: 'desktopSmall', width: 1024 },
  { layoutType: 'tablet', width: 768 },
  { layoutType: 'mobile', width: 360 },
  { layoutType: 'mobile', width: 320 },
];
const LONG_TEXT = 'PersonalManagerConsultation'.repeat(8);

test('darkens the green consultation card on hover and press', async ({ page, gotoStory, getByTestId }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const options = buildStoryOptions();
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'desktop' } });
  const promo = getByTestId(TEST_IDS.promo);
  const stateColor = () => promo.evaluate(el => getComputedStyle(el, '::before').backgroundColor);
  await expect(promo).toHaveCSS('background-color', 'rgb(38, 208, 124)');
  await promo.hover();
  await expect.poll(stateColor).toBe('rgba(0, 0, 0, 0.1)');
  await page.mouse.down();
  await expect.poll(stateColor).toBe('rgba(0, 0, 0, 0.15)');
  await page.mouse.move(0, 0);
  await page.mouse.up();
});

test('keeps benefit icons when editing content in Playground Controls', async ({ page }) => {
  await serveManagerReact(page);
  const storyUrl = getStorybookUrl(buildStoryOptions());
  await page.goto(storyUrl.replace(/^iframe.html\?id=([^&]+)/, '/?path=/story/$1'), { waitUntil: 'domcontentloaded' });

  const benefits = page.frameLocator('#storybook-preview-iframe').getByTestId(TEST_IDS.benefits);
  const first = benefits.getByTestId(`${TEST_IDS.item}-experts`);
  await expect(benefits).toBeVisible({ timeout: 15_000 });
  await expect(benefits.locator('svg')).toHaveCount(3);

  const row = page.getByRole('row', { name: /^items/ });
  await row.getByRole('button', { name: '0 :', exact: true }).click();
  await row.getByText(/1 400\+ экспертов/).click();
  const input = row.getByRole('textbox');
  await input.fill('Текст после редактирования');
  await input.press('Enter');

  await expect(first).toContainText('Текст после редактирования');
  await expect(benefits.locator('svg')).toHaveCount(3);
});

test('fits the portrait inside the manager card on a narrow phone', async ({ page, gotoStory, getByTestId }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  const options = buildStoryOptions();
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
  const image = getByTestId(TEST_IDS.image);
  await expect(image).toBeVisible();
  const cardWidth = await getByTestId(TEST_IDS.manager).evaluate(el => el.clientWidth);
  expect(await image.evaluate(el => el.clientWidth)).toBeLessThanOrEqual(cardWidth);
});

test('long content stays within the viewport in every layout', async ({ page, gotoStory, getByTestId }) => {
  for (const { layoutType, width } of LAYOUTS) {
    await page.setViewportSize({ width, height: 1000 });
    const options = buildStoryOptions({
      title: LONG_TEXT,
      manager: { title: LONG_TEXT, description: LONG_TEXT, tags: [LONG_TEXT] },
      items: [
        { id: 'regular', content: LONG_TEXT },
        { id: 'priority', content: LONG_TEXT, priority: true },
      ],
      promo: { title: LONG_TEXT, compactTitle: LONG_TEXT },
    });
    await gotoStory({ ...options, globals: { ...options.globals, layoutType } });
    await expect(getByTestId(TEST_IDS.managerTitle)).toHaveText(LONG_TEXT);
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-layout-type', layoutType);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    const firstItem = getByTestId(TEST_IDS.benefits).locator('[data-card]').first();
    await expect(firstItem).toHaveAttribute(
      'data-test-id',
      `${TEST_IDS.item}-${layoutType === 'mobile' ? 'priority' : 'regular'}`,
    );
  }
});
