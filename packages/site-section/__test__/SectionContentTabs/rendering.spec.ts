import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, ROOT_TEST_ID, tabTestId, TEST_IDS } from './helpers';

test.describe('SectionContentTabs — rendering', () => {
  for (const [layoutType, width, size, orientation] of [
    ['desktop', 1440, 'l', 'vertical'],
    ['desktopSmall', 1024, 'l', 'vertical'],
    ['tablet', 768, 'm', 'horizontal'],
    ['mobile', 360, 'm', 'horizontal'],
  ] as const) {
    test(`${orientation} tabs on ${layoutType}`, async ({ page, gotoStory, getByTestId, setStoryArgs }) => {
      await page.setViewportSize({ width, height: 800 });
      await gotoStory({ ...buildStoryOptions(), globals: { layoutType } });

      const tabs = getByTestId(TEST_IDS.contentTabs);
      await expect(tabs).toHaveAttribute('aria-orientation', orientation);
      await expect(tabs).toHaveAttribute('data-size', size);
      if (layoutType === 'mobile') {
        const lastTab = getByTestId(tabTestId('ai'));
        await expect(lastTab).not.toBeInViewport();
        await getByTestId(tabTestId('infrastructure')).focus();
        await page.keyboard.press('End');
        await expect(lastTab).toBeFocused();
        await expect(lastTab).toBeInViewport();
      }

      const media = { type: 'image', src: await getByTestId(TEST_IDS.image).getAttribute('src'), alt: '' };
      const label = 'Разработка и <strong title="Демо">обучение</strong><br \\>в <a href="#demo">Jupyter</a>';
      await setStoryArgs({ items: [{ value: 'demo', label, media, 'data-test-id': tabTestId('demo') }] });

      const tab = getByTestId(tabTestId('demo'));
      const name = 'Разработка и обучение в Jupyter';
      await expect(tab.locator('strong')).toHaveText('обучение');
      await expect(tab.locator('a, [title]')).toHaveCount(0);
      await expect(tab.locator('br')).toHaveCount(1);
      await expect(tab).toHaveAccessibleName(name);
      await expect(getByTestId(TEST_IDS.contentTabPanel)).toHaveAccessibleName(name);
    });
  }

  test('preserves the selected media when items arrive and are reordered', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());
    const panel = getByTestId(TEST_IDS.contentTabPanel);
    const src = await getByTestId(TEST_IDS.image).getAttribute('src');
    const media = { type: 'image', src, alt: '' };
    const first = { value: 'a', label: 'A', media };
    const second = { value: 'b', label: 'B', media };
    await setStoryArgs({ items: [] });
    await expect(panel).toHaveCount(0);
    await setStoryArgs({ items: [first, second] });
    await expect(panel).toHaveAccessibleName('A');
    await setStoryArgs({ items: [second, first] });
    await expect(getByTestId(TEST_IDS.contentTabs).getByRole('tab').first()).toHaveText('B');
    await expect(panel).toHaveAccessibleName('A');
    await setStoryArgs({ items: [second] });
    await expect(panel).toHaveAccessibleName('B');
    await setStoryArgs({ items: [first, second] });
    await expect(getByTestId(TEST_IDS.contentTabs).getByRole('tab').first()).toHaveText('A');
    await expect(panel).toHaveAccessibleName('B');
  });

  test('renders tabs and panel, propagates props', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    const panel = getByTestId(TEST_IDS.contentTabPanel);

    await test.step('renders a heading when the section has a title', async () => {
      await expect(getByTestId(ROOT_TEST_ID)).toBeVisible();
      await expect(getByTestId(TEST_IDS.sectionTitle)).toHaveCount(0);

      await setStoryArgs({ title: 'Сервисы' });

      await expect(getByTestId(TEST_IDS.sectionTitle)).toHaveText('Сервисы');
    });

    await test.step('named tablist, first tab selected', async () => {
      const tabs = getByTestId(TEST_IDS.contentTabs);
      await expect(tabs).toHaveAccessibleName(/.+/);
      await setStoryArgs({ 'aria-label': 'Сервисы' });
      await expect(tabs).toHaveAccessibleName('Сервисы');
      await expect(getByTestId(ROOT_TEST_ID)).toHaveAccessibleName('Сервисы');
      await expect(getByTestId(tabTestId('infrastructure'))).toHaveAttribute('aria-selected', 'true');
    });

    await test.step('tab panel: role, label, linked to tabs', async () => {
      await expect(panel).toHaveAttribute('role', 'tabpanel');
      await expect(panel).toHaveAccessibleName('Создание инфраструктуры');

      const panelId = await panel.getAttribute('id');
      expect(panelId).toBeTruthy();
      await expect(getByTestId(tabTestId('data'))).toHaveAttribute('aria-controls', panelId ?? '');
    });

    await test.step('media and button', async () => {
      await expect(getByTestId(TEST_IDS.media)).toBeVisible();
      await expect(getByTestId(TEST_IDS.actionButton)).toBeVisible();
    });

    // Сценарий `/services?tab=ai`: выбранная вкладка приходит снаружи.
    await test.step('value selects the tab and labels the panel', async () => {
      await setStoryArgs({ value: 'ai' });
      await expect(getByTestId(tabTestId('ai'))).toHaveAttribute('aria-selected', 'true');
      await expect(panel).toHaveAccessibleName('Искусственный интеллект');
    });

    await test.step('unknown value falls back to the first available tab', async () => {
      await setStoryArgs({ value: 'unknown' });
      await expect(getByTestId(tabTestId('infrastructure'))).toHaveAttribute('aria-selected', 'true');
      await expect(panel).toHaveAccessibleName('Создание инфраструктуры');
    });

    for (const mediaPosition of ['left', 'right']) {
      await test.step(`mediaPosition=${mediaPosition}`, async () => {
        await setStoryArgs({ mediaPosition });
        await expect(getByTestId(TEST_IDS.contentLayout)).toHaveAttribute('data-media-position', mediaPosition);
      });
    }

    await test.step('a disabled value falls back to a caption-only tab with a formatted label', async () => {
      await setStoryArgs({
        value: 'disabled',
        items: [
          { value: 'disabled', label: 'Закрыто', disabled: true },
          {
            value: 'guide',
            label: 'Начало<br>работы',
            caption: { descriptions: ['Описание сервиса'] },
            'data-test-id': tabTestId('guide'),
          },
        ],
      });

      const tab = getByTestId(tabTestId('guide'));
      await expect(tab).toHaveAttribute('aria-selected', 'true');
      await expect(tab).toHaveAccessibleDescription('Описание сервиса');
      await expect(panel).toHaveAccessibleName('Начало работы');
      await expect(panel).toHaveText('Описание сервиса');
    });

    await test.step('empty items: no tabs, panel and button', async () => {
      await setStoryArgs({ items: [] });
      await expect(getByTestId(TEST_IDS.contentTabs)).toHaveCount(0);
      await expect(panel).toHaveCount(0);
      await expect(getByTestId(TEST_IDS.actionButton)).toHaveCount(0);
    });
  });
});
