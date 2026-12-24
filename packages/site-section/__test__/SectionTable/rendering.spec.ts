import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('SectionTable — rendering', () => {
  test('renders the table inside the section', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ id: 'tariffs' }));

    const root = getByTestId(TEST_IDS.root);
    await expect(root).toBeVisible();
    await expect(root).toHaveAttribute('id', 'tariffs');
    await expect(getByTestId(TEST_IDS.table)).toBeVisible();
  });

  test('renders all rows of a long table without a header', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    const data = Array.from({ length: 11 }, (_, index) => ({
      name: 'Тариф ' + (index + 1),
      cpu: '2',
      ram: '4 ГБ',
      price: '100 ₽',
    }));

    await gotoStory(buildStoryOptions());
    await setStoryArgs({ data, suppressHeader: true, rowAutoHeight: true });

    const table = getByTestId(TEST_IDS.table);

    await expect(table.getByRole('columnheader')).toHaveCount(0);
    await expect(table.getByRole('cell', { name: 'Тариф 11' })).toBeVisible();
  });

  test('container propagates to data-container', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    const root = getByTestId(TEST_IDS.root);

    for (const container of ['new', 'old']) {
      await test.step(container, async () => {
        await setStoryArgs({ container });
        await expect(root).toHaveAttribute('data-container', container);
      });
    }
  });
});
