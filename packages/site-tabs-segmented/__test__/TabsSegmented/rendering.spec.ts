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

  test('keeps long horizontal labels on one line unless a break is provided', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());

    const label = 'Разработка и обучение классических моделей машинного обучения';
    const plainId = itemTestId('plain');
    const multilineId = itemTestId('multiline');
    await setStoryArgs({
      items: [
        { value: 'plain', label, 'data-test-id': plainId },
        { value: 'multiline', label: `${label}<br>в Jupyter`, 'data-test-id': multilineId },
      ],
    });

    const plain = getByTestId(plainId);
    const multiline = getByTestId(multilineId);
    await expect(multiline).toHaveAccessibleName(`${label} в Jupyter`);
    const listWidth = await getByTestId(TEST_IDS.root).evaluate(list => list.clientWidth);
    expect(await plain.evaluate(button => button.clientWidth)).toBeGreaterThan(listWidth);
    expect(await multiline.evaluate(button => button.scrollWidth)).toBeLessThanOrEqual(listWidth);
  });
});
