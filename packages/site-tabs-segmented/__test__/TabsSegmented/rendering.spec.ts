import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, itemTestId, TEST_IDS } from './helpers';

test.describe('TabsSegmented — rendering', () => {
  test('renders tablist with the first item selected', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());

    const root = getByTestId(TEST_IDS.root);
    await expect(root).toBeVisible();
    await expect(root).toHaveAttribute('role', 'tablist');
    await expect(getByTestId(itemTestId('infrastructure'))).toHaveAttribute('aria-selected', 'true');
  });

  test('props propagate to data-*', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    const root = getByTestId(TEST_IDS.root);

    for (const { orientation, size, appearance, wrap } of [
      { orientation: 'horizontal', size: 's', appearance: 'default', wrap: true },
      { orientation: 'vertical', size: 'l', appearance: 'onAccent', wrap: false },
    ]) {
      await test.step(`${orientation} + ${size} + ${appearance} + wrap=${wrap}`, async () => {
        await setStoryArgs({ orientation, size, appearance, wrap });
        await expect(root).toHaveAttribute('data-orientation', orientation);
        await expect(root).toHaveAttribute('aria-orientation', orientation);
        await expect(root).toHaveAttribute('data-size', size);
        await expect(root).toHaveAttribute('data-appearance', appearance);
        if (wrap) {
          await expect(root).toHaveAttribute('data-wrap');
        } else {
          await expect(root).not.toHaveAttribute('data-wrap');
        }
      });
    }
  });

  test('defaultValue selects the item', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ defaultValue: 'ai' }));

    await expect(getByTestId(itemTestId('ai'))).toHaveAttribute('aria-selected', 'true');
    await expect(getByTestId(itemTestId('infrastructure'))).toHaveAttribute('aria-selected', 'false');
  });

  test('wraps a long label within the horizontal tab list', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());

    const label = 'Разработка и обучение классических моделей машинного обучения в Jupyter';
    const id = itemTestId('training');
    await setStoryArgs({ items: [{ value: 'training', label, 'data-test-id': id }] });

    const tab = getByTestId(id);
    await expect(tab).toHaveAccessibleName(label);
    const listWidth = await getByTestId(TEST_IDS.root).evaluate(list => list.clientWidth);
    expect(await tab.evaluate(button => button.scrollWidth)).toBeLessThanOrEqual(listWidth);
  });
});
