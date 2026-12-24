import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('SectionBenefits — rendering', () => {
  test('renders data, support props and the section heading', async ({
    page,
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions({ id: 'benefits', titleTag: 'h3' }));
    await setStoryArgs({ 'aria-label': 'Преимущества продукта' });

    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('id', 'benefits');
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('aria-label', 'Преимущества продукта');
    await expect(page.getByRole('heading', { name: 'Преимущества', level: 3 })).toBeVisible();
    await expect(getByTestId(TEST_IDS.card)).toHaveCount(9);
    await expect(getByTestId(TEST_IDS.content).getByRole('listitem').first()).toContainText('Бесплатно');
  });

  test('renders the footnote and the action links inside the section', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());
    await setStoryArgs({
      footnote: 'Условия тарифа',
      buttons: [
        { label: 'Документация', href: '/docs', target: '_blank' },
        { label: 'Подключить', href: '/start' },
      ],
    });

    const section = getByTestId(TEST_IDS.root);
    const docs = section.getByRole('link', { name: 'Документация' });

    await expect(getByTestId(TEST_IDS.footnote)).toHaveText('Условия тарифа');
    await expect(docs).toHaveAttribute('target', '_blank');
    await expect(section.getByRole('link', { name: 'Подключить' })).toHaveAttribute('href', '/start');
  });

  test('empty and optional content', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, 'empty'));

    await expect(getByTestId(TEST_IDS.content)).toHaveText('Преимущества появятся здесь');
    await expect(getByTestId(TEST_IDS.card)).toHaveCount(0);
    await expect(getByTestId(TEST_IDS.tabs)).toHaveCount(0);
  });

  test('the active tab controls a focusable content panel', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions({ defaultTabBarValue: 'category-2' }));

    const panel = getByTestId(TEST_IDS.content);
    const selectedTab = getByTestId(TEST_IDS.tabs).getByRole('tab', { selected: true });

    await expect(selectedTab).toHaveText('Название таба 2');
    await expect(selectedTab).toHaveAttribute('aria-controls', (await panel.getAttribute('id')) ?? '');
    await expect(panel).toHaveAttribute('role', 'tabpanel');
    await expect(panel).toHaveAttribute('tabindex', '0');
    await setStoryArgs({ defaultTabBarValue: 'category-4' });
    await expect(selectedTab).toHaveText('Название таба 4');
    await expect(panel).toHaveAccessibleName('Название таба 4');
  });

  for (const [layoutType, width, defaultColumns, customColumns, plainGap] of [
    ['desktop', 1440, 3, 4, 32],
    ['desktopSmall', 1024, 3, 1, 32],
    ['tablet', 768, 2, 1, 16],
    ['mobile', 360, 1, 2, 16],
  ] as const) {
    test(`${layoutType} — responsive grid without page overflow`, async ({
      page,
      gotoStory,
      getByTestId,
      setStoryArgs,
    }) => {
      await page.setViewportSize({ width, height: 1000 });
      const options = buildStoryOptions();

      await gotoStory({
        ...options,
        globals: { ...options.globals, layoutType, density: layoutType === 'tablet' ? 'compact' : 'comfort' },
      });

      const grid = getByTestId(TEST_IDS.content).getByRole('list');
      const columnCount = () =>
        grid.evaluate(element => getComputedStyle(element).gridTemplateColumns.split(' ').length);
      const isDark = () =>
        grid.evaluate(element => element.closest('.sn-light, .sn-dark')?.classList.contains('sn-dark'));

      await expect.poll(columnCount).toBe(defaultColumns);
      await expect(grid).toHaveCSS('gap', '2px');
      await expect.poll(isDark).toBe(true);
      await expect(getByTestId(TEST_IDS.tabs)).toHaveAttribute('data-size', 'l');
      if (layoutType === 'desktop' || layoutType === 'desktopSmall') {
        await expect(getByTestId(TEST_IDS.tabs)).toHaveAttribute('data-wrap', 'true');
      } else {
        await expect(getByTestId(TEST_IDS.tabs)).not.toHaveAttribute('data-wrap');
      }
      await setStoryArgs({
        appearance: 'plain',
        columns: 4,
        layoutPresets: { desktopSmall: { columns: 1 }, tablet: { columns: 1 }, mobile: { columns: 2 } },
      });
      await expect.poll(columnCount).toBe(customColumns);
      await expect(grid).toHaveCSS('gap', `${plainGap}px`);
      await expect.poll(isDark).toBe(false);
      await setStoryArgs({ containerBackground: { type: 'bg', theme: { colorScheme: 'dark' } } });
      await expect.poll(isDark).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  }

  test('renders the icon and number with corner labels, and the product tags below its title', async ({
    gotoStory,
    getByTestId,
  }) => {
    await gotoStory(buildStoryOptions(undefined, 'card-variants'));
    const cards = getByTestId(TEST_IDS.content).getByRole('listitem');

    await expect(cards).toHaveCount(3);
    await expect(cards.nth(0).locator('svg')).toHaveCount(1);
    await expect(cards.nth(0).getByText('Бесплатно')).toBeVisible();
    await expect(cards.nth(1).getByText('24', { exact: true })).toBeVisible();
    await expect(cards.nth(1).getByText('Поддержка')).toBeVisible();
    await expect(cards.nth(1).locator('svg')).toHaveCount(0);
    const product = cards.nth(2);
    await expect(product.locator('svg')).toHaveCount(0);
    const title = product.getByText('Облачная платформа');
    const firstTag = product.getByText('IaaS');

    await expect(firstTag).toBeVisible();
    await expect(product.getByText('PaaS')).toBeVisible();
    const [titleBox, tagBox] = await Promise.all([title.boundingBox(), firstTag.boundingBox()]);
    if (!titleBox || !tagBox) {
      throw new Error('Product title and tag must be visible');
    }
    expect(tagBox.y).toBeGreaterThanOrEqual(titleBox.y + titleBox.height);
  });

  test('editing data preserves icons in the Playground', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    await setStoryArgs({ items: [{ id: 'updated', title: 'Обновлённое преимущество', description: 'Новый текст' }] });

    await expect(getByTestId(TEST_IDS.card)).toHaveCount(1);
    await expect(getByTestId(TEST_IDS.card)).toContainText('Обновлённое преимущество');
    await expect(getByTestId(TEST_IDS.card).locator('svg')).toHaveCount(1);
  });

  test('long mobile content stays inside the page', async ({ page, gotoStory, getByTestId }) => {
    await page.setViewportSize({ width: 360, height: 1000 });
    const options = buildStoryOptions(undefined, 'long-content');

    await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });

    await expect(getByTestId(TEST_IDS.card)).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
});
