import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('SectionStats — rendering', () => {
  test('renders the section and stat items', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());

    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.item0)).toBeVisible();
    await expect(getByTestId(TEST_IDS.item3)).toBeVisible();
  });

  test('renders line breaks in a single metric and forwards support attributes to the section', async ({
    gotoStory,
    setStoryArgs,
    getByTestId,
  }) => {
    await gotoStory(buildStoryOptions());
    await setStoryArgs({
      items: [{ title: '54', description: 'Индекс<br />клиентоцентричности' }],
      'aria-label': 'Результаты исследования',
    });

    const root = getByTestId(TEST_IDS.root);
    const item = getByTestId(TEST_IDS.item0);
    await expect(root).toHaveAccessibleName('Результаты исследования');
    await expect(item).toContainText('Индекс');
    await expect(item).toContainText('клиентоцентричности');
    await expect(item.locator('br')).toHaveCount(1);
    await expect(getByTestId(TEST_IDS.item3)).toHaveCount(0);
  });

  test('renders a single footnote below the card and removes it when blank', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());
    await setStoryArgs({ footnote: 'Источник: <a href="/report">годовой отчёт</a>' });

    const footnote = getByTestId(TEST_IDS.footnote);
    const cardTitle = getByTestId(TEST_IDS.root).getByRole('heading', { name: 'Заголовок' });
    await expect(footnote).toHaveCount(1);
    await expect(footnote.getByRole('link', { name: 'годовой отчёт' })).toHaveAttribute('href', '/report');
    await expect(cardTitle.locator('..').locator('+ *')).toHaveText('Источник: годовой отчёт');

    await setStoryArgs({ footnote: '   ' });
    await expect(footnote).toHaveCount(0);
    await setStoryArgs({ footnote: '' });
    await expect(footnote).toHaveCount(0);
    await expect(cardTitle).toBeVisible();
  });
});
