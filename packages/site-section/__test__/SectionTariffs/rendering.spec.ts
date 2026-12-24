import type { Locator } from '@playwright/test';

import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, STORIES, TEST_IDS } from './helpers';

function bounds(locator: Locator) {
  return locator.evaluate(element => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  });
}

test.describe('SectionTariffs — rendering', () => {
  test('accepts an independently selected set of cards without tabs', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions(undefined, STORIES.withoutNavigation));
    await expect(getByTestId(TEST_IDS.tabs)).toHaveCount(0);
    await expect(getByTestId(TEST_IDS.card)).toHaveCount(3);
    for (const card of await getByTestId(TEST_IDS.card).all()) {
      await card.hover();
      await expect(card).toHaveCSS('box-shadow', 'none');
    }

    await setStoryArgs({ cards: [{ id: 'selected-plan', type: 'detailed', price: '750 ₽' }] });
    await expect(getByTestId(TEST_IDS.card)).toHaveCount(1);
    await expect(getByTestId(TEST_IDS.card)).toContainText('750 ₽');
  });

  test('hides all supplied values during loading and restores them without changing card height', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    const plan = {
      id: 'stable-plan',
      type: 'detailed',
      price: '641,23 ₽',
      oldPrice: '890 ₽',
      period: 'в месяц с НДС',
      description: 'Небольшая рабочая нагрузка',
      parameters: [
        { label: 'Количество vCPU', value: '2 vCPU' },
        { label: 'Объём RAM', value: '4 ГБ' },
      ],
      option: { label: 'Добавить IP-адрес', checked: false },
      promoTag: { label: '4 000 бонусных рублей' },
      button: { label: 'Подключить', 'data-test-id': TEST_IDS.action },
    };
    await gotoStory(buildStoryOptions({ showNavigation: false }));
    await setStoryArgs({ cards: [{ ...plan, loading: true }] });

    const card = getByTestId(TEST_IDS.card);
    const initialBounds = await card.boundingBox();

    await expect(card).toHaveAttribute('aria-busy', 'true');
    await expect(getByTestId(TEST_IDS.priceSkeleton)).toBeVisible();
    await expect(getByTestId(TEST_IDS.parameterSkeleton)).toHaveCount(2);
    await expect(card).not.toContainText('641,23 ₽');
    await expect(card.getByRole('deletion')).toHaveCount(0);
    await expect(card).not.toContainText('2 vCPU');
    await expect(card).not.toContainText('4 ГБ');
    await expect(card.getByText('Количество vCPU', { exact: true })).toBeVisible();
    await expect(card.getByText('Объём RAM', { exact: true })).toBeVisible();
    await expect(card).toContainText(plan.period);
    await expect(card).toContainText(plan.description);
    await expect(card).toContainText(plan.promoTag.label);
    await expect(card.locator('input[type="checkbox"]')).toBeDisabled();
    await expect(getByTestId(TEST_IDS.action)).toBeDisabled();

    await setStoryArgs({ cards: [{ ...plan, loading: true, keepParametersVisible: true }] });

    await expect(getByTestId(TEST_IDS.priceSkeleton)).toBeVisible();
    await expect(getByTestId(TEST_IDS.parameterSkeleton)).toHaveCount(0);
    await expect(card).toContainText('2 vCPU');
    await expect(card).toContainText('4 ГБ');
    await expect(getByTestId(TEST_IDS.action)).toBeDisabled();

    await setStoryArgs({ cards: [{ ...plan, loading: false, price: '777 ₽' }] });

    await expect(card).not.toHaveAttribute('aria-busy');
    await expect(getByTestId(TEST_IDS.priceSkeleton)).toHaveCount(0);
    await expect(getByTestId(TEST_IDS.parameterSkeleton)).toHaveCount(0);
    await expect(card).toContainText('777 ₽');
    const oldPrice = card.getByRole('deletion');
    await expect(oldPrice).toHaveText(plan.oldPrice);
    const current = await bounds(card.getByText('777 ₽'));
    const old = await bounds(oldPrice);
    expect(old.x).toBeGreaterThanOrEqual(current.x + current.width);
    expect(old.y).toBe(current.y);
    await expect(card).toContainText('2 vCPU');
    await expect(card).toContainText('4 ГБ');
    await expect(card.locator('input[type="checkbox"]')).toBeEnabled();
    await expect(getByTestId(TEST_IDS.action)).toBeEnabled();
    expect((await card.boundingBox())?.height).toBe(initialBounds?.height);
  });

  test('renders skeletons before price and parameter values are available', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions({ showNavigation: false }));
    await setStoryArgs({
      cards: [{ id: 'pending-plan', type: 'detailed', loading: true, parameters: [{ label: 'Объём RAM' }] }],
    });

    await expect(getByTestId(TEST_IDS.priceSkeleton)).toBeVisible();
    await expect(getByTestId(TEST_IDS.parameterSkeleton)).toBeVisible();
    await expect(getByTestId(TEST_IDS.card)).toContainText('Объём RAM');
  });

  test('opens bonus conditions by keyboard focus and by hover', async ({ gotoStory, setStoryArgs, page }) => {
    await gotoStory(buildStoryOptions({ showNavigation: false }));
    await setStoryArgs({
      cards: [
        {
          id: 'bonus-plan',
          type: 'detailed',
          promoTag: { label: 'Бонусы', tooltip: { triggerLabel: 'Условия', tip: 'Бонусы действуют месяц' } },
          button: { label: 'Подключить тариф с бонусом' },
        },
      ],
    });

    const trigger = page.getByRole('button', { name: 'Условия' });
    const tip = page.getByText('Бонусы действуют месяц', { exact: true });
    await page.getByRole('button', { name: 'Подключить тариф с бонусом' }).focus();
    await page.keyboard.press('Shift+Tab');
    await expect(trigger).toBeFocused();
    await expect(tip).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(tip).toBeHidden();
    await trigger.hover();
    await expect(tip).toBeVisible();
  });

  test('loads each card independently', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions({ showNavigation: false }));
    await setStoryArgs({
      cards: [
        {
          id: 'pending',
          type: 'detailed',
          loading: true,
          price: '100 ₽',
          parameters: [{ label: 'RAM', value: '1 ГБ' }],
        },
        { id: 'ready', type: 'detailed', price: '200 ₽', parameters: [{ label: 'RAM', value: '2 ГБ' }] },
      ],
    });

    const cards = getByTestId(TEST_IDS.card);
    await expect(cards.nth(0)).toHaveAttribute('data-loading', 'true');
    await expect(cards.nth(0)).not.toContainText('1 ГБ');
    await expect(cards.nth(1)).not.toHaveAttribute('data-loading');
    await expect(cards.nth(1)).toContainText('200 ₽');
    await expect(cards.nth(1)).toContainText('2 ГБ');
  });

  test('renders supplied cards and product tabs', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.card)).toHaveCount(4);
    await expect(getByTestId(TEST_IDS.tabs)).toHaveAttribute('aria-orientation', 'horizontal');
  });
  test('builds card variants from the supplied data', async ({ gotoStory, getByTestId }) => {
    await gotoStory(
      buildStoryOptions({
        cards: [
          { id: 'service', type: 'basic', title: 'My service', 'data-test-id': TEST_IDS.basicCard },
          {
            id: 'plan',
            type: 'detailed',
            price: '1000',
            promoTag: { label: 'Test bonus', tooltip: { tip: 'Bonus details' } },
            button: { label: 'Connect', href: 'connect', target: '_blank', 'data-test-id': TEST_IDS.action },
            'data-test-id': TEST_IDS.detailedCard,
          },
          {
            id: 'calculator',
            type: 'promo',
            title: 'Build your configuration',
            backgroundImage: 'test',
            aiButton: { label: 'Ask AI', href: 'assistant', 'data-test-id': TEST_IDS.aiAction },
            'data-test-id': TEST_IDS.promoCard,
          },
        ],
      }),
    );
    await expect(getByTestId(TEST_IDS.basicCard)).toHaveAttribute('data-type', 'basic');
    await expect(getByTestId(TEST_IDS.basicCard)).toContainText('My service');
    await expect(getByTestId(TEST_IDS.detailedCard)).toHaveAttribute('data-type', 'detailed');
    await expect(getByTestId(TEST_IDS.detailedCard)).toContainText('1000');
    await expect(getByTestId(TEST_IDS.detailedCard)).toContainText('Test bonus');
    await expect(getByTestId(TEST_IDS.action)).toHaveAttribute('href', 'connect');
    await expect(getByTestId(TEST_IDS.action)).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(getByTestId(TEST_IDS.promoCard)).toHaveAttribute('data-type', 'promo');
    await expect(getByTestId(TEST_IDS.promoCard)).toContainText('Build your configuration');
    await expect(getByTestId(TEST_IDS.cardImage)).toHaveAttribute('src', 'test');
    await expect(getByTestId(TEST_IDS.cardImage)).toHaveAttribute('alt', '');
    await expect(getByTestId(TEST_IDS.aiAction)).toHaveAttribute('href', 'assistant');
    await expect(getByTestId(TEST_IDS.aiAction)).toHaveText('Ask AI');
  });
  test('card headings follow the section heading and keep its level when it is absent', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions({ title: 'Тарифы', titleTag: 'h3' }, STORIES.withoutNavigation));
    const card = getByTestId(TEST_IDS.card).first();
    await expect(card).toHaveAttribute('tabindex', '-1');
    await expect(card.getByRole('heading', { name: 'Evolution Compute', level: 4 })).toBeVisible();
    await setStoryArgs({ title: '', titleTag: 'h1' });
    await expect(card.getByRole('heading', { name: 'Evolution Compute', level: 1 })).toBeVisible();
  });
  test('forwards anchor and container', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ id: 'tariffs-anchor', container: 'old' }));
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('id', 'tariffs-anchor');
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-container', 'old');
  });
  for (const href of [undefined, 'connect']) {
    test(`disables predefined ${href ? 'links' : 'buttons'} while the price is loading`, async ({
      gotoStory,
      getByTestId,
    }) => {
      await gotoStory(
        buildStoryOptions({
          cards: [
            {
              id: 'loading-plan',
              type: 'detailed',
              price: '1000',
              loading: true,
              button: { label: 'Connect', href, 'data-test-id': TEST_IDS.action },
              aiButton: { label: 'Ask AI', href, 'data-test-id': TEST_IDS.aiAction },
            },
          ],
        }),
      );
      await expect(getByTestId(TEST_IDS.action)).toBeDisabled();
      await expect(getByTestId(TEST_IDS.aiAction)).toBeDisabled();
      await expect(getByTestId(TEST_IDS.aiAction)).toHaveJSProperty('tagName', 'BUTTON');
      await expect(getByTestId(TEST_IDS.action)).not.toHaveAttribute('href');
      await expect(getByTestId(TEST_IDS.aiAction)).not.toHaveAttribute('href');
    });
  }
  test('renders empty state without carousel', async ({ gotoStory, getByTestId, page }) => {
    await gotoStory(buildStoryOptions({ empty: true }));
    await expect(getByTestId(TEST_IDS.carousel)).toHaveCount(0);
    await expect(page.getByRole('status')).toHaveText('Тарифы пока недоступны');
  });
  test('renders the optional period selector', async ({ gotoStory, getByTestId, page }) => {
    await gotoStory(buildStoryOptions({ showPeriod: true }));
    await expect(getByTestId(TEST_IDS.filters)).toBeVisible();
    const periods = page.getByRole('tablist', { name: 'Период расчета' });
    await expect(periods.getByRole('tab')).toHaveText(['В час', 'В день', 'В месяц']);
    await expect(periods.getByRole('tab', { name: 'В месяц' })).toHaveAttribute('aria-selected', 'true');
  });
  test('uses the selected product link and controls the plans panel in the desktop menu', async ({
    gotoStory,
    page,
  }) => {
    const options = buildStoryOptions({ navigation: 'vertical', showPeriod: true });
    await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'desktop' } });
    await expect(page.getByTestId(TEST_IDS.filters)).toHaveCount(0);
    const tabs = page.getByRole('tablist', { name: 'Продукты' });
    await expect(tabs).toHaveAttribute('aria-orientation', 'vertical');
    await expect(tabs.getByRole('link', { name: 'Подробнее' })).toHaveAttribute('href', '/products/evolution-compute');
    const storage = tabs.getByRole('tab', { name: 'Evolution Object Storage' });
    await storage.click();
    await expect(storage).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.getByRole('link', { name: 'Подробнее' })).toHaveAttribute(
      'href',
      '/products/evolution-object-storage',
    );
    const panel = page.getByRole('tabpanel', { name: 'Тарифы' });
    expect(await storage.getAttribute('aria-controls')).toBe(await panel.getAttribute('id'));
  });
  test('keeps product icons when the desktop menu becomes a horizontal row on mobile', async ({
    gotoStory,
    getByTestId,
  }) => {
    const options = buildStoryOptions({ navigation: 'vertical', showPeriod: true });
    await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
    await expect(getByTestId(TEST_IDS.filters)).toHaveCount(0);
    const tabs = getByTestId(TEST_IDS.tabs);
    await expect(tabs).toHaveAttribute('aria-orientation', 'horizontal');
    for (const tab of await tabs.getByRole('tab').all()) {
      await expect(tab.locator('svg')).toBeVisible();
    }
  });
  test('caps short desktop rows at 480px per card and preserves the 4px gutter', async ({
    gotoStory,
    page,
    getByTestId,
    setStoryArgs,
  }) => {
    await page.setViewportSize({ width: 1440, height: 960 });
    const options = buildStoryOptions({ showNavigation: false });
    await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'desktop' } });
    const card = { id: 'first', price: '744 ₽' };
    const cards = getByTestId(TEST_IDS.card);
    await setStoryArgs({ cards: [card] });
    await expect(cards).toHaveCount(1);
    await expect(cards).toHaveCSS('width', '480px');
    const left = (await bounds(cards)).x;
    await setStoryArgs({ cards: [card, { ...card, id: 'second' }] });
    await expect(cards).toHaveCount(2);
    await expect(cards.first()).toHaveCSS('width', '480px');
    await expect(cards.last()).toHaveCSS('width', '480px');
    const first = await bounds(cards.first());
    const second = await bounds(cards.last());
    expect(first.x).toBe(left);
    expect(second.x - first.x - first.width).toBe(4);
  });

  test('keeps a long mobile bonus tag above the price', async ({ gotoStory, setStoryArgs, page, getByTestId }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    const options = buildStoryOptions();
    await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
    await setStoryArgs({
      cards: [
        {
          id: 'mobile-plan',
          price: '744 ₽',
          promoTag: {
            label: 'Очень длинная бонусная подпись для тарифа на телефоне',
            tooltip: { triggerLabel: 'Условия', tip: 'Условия бонуса' },
          },
        },
      ],
    });
    const card = getByTestId(TEST_IDS.card);
    const trigger = card.getByRole('button', { name: 'Условия' });
    await expect(trigger).toHaveCSS('width', '16px');
    await expect(trigger).toHaveCSS('height', '16px');
    await expect(trigger.locator('svg')).toHaveCSS('width', '16px');
    const tag = card.locator('[data-role-appearance="decor"]');
    await expect(tag).toHaveCSS('height', '16px');
    const badge = await bounds(tag);
    const price = await bounds(card.getByText('744 ₽'));
    expect(badge.y + badge.height).toBeLessThanOrEqual(price.y);
  });
  test('keeps a single product full width when the navigation is absent', async ({ gotoStory, getByTestId }) => {
    const options = buildStoryOptions({ navigation: 'vertical', showNavigation: false });
    await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'desktop' } });
    await expect(getByTestId(TEST_IDS.tabs)).toHaveCount(0);
    const section = await getByTestId(TEST_IDS.root).boundingBox();
    const carousel = await getByTestId(TEST_IDS.carousel).boundingBox();
    expect(carousel?.width).toBeGreaterThan((section?.width ?? 0) * 0.8);
  });
});
