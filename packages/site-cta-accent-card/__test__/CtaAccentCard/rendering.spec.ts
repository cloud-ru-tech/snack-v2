import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, CTA_ACCENT_CARD_KEY_COMBOS, TEST_IDS } from './helpers';

test.describe('CtaAccentCard — rendering', () => {
  test('renders the card', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-size', 'xl');
  });

  test('props propagate to variants and disabled state', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    const root = getByTestId(TEST_IDS.root);

    for (const props of CTA_ACCENT_CARD_KEY_COMBOS) {
      await test.step(JSON.stringify(props), async () => {
        await setStoryArgs(props);
        await expect(root).toHaveAttribute('data-size', props.size);
        if (props.disabled) {
          await expect(root).toHaveAttribute('aria-disabled', 'true');
          await expect(root).toHaveAttribute('data-disabled');
        } else {
          await expect(root).not.toHaveAttribute('aria-disabled');
          await expect(root).not.toHaveAttribute('data-disabled');
        }
      });
    }
  });

  test('link attributes propagate to the card', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    // URL-args Storybook фильтруют адреса со слешем; канал args сохраняет значение без изменений.
    await setStoryArgs({ href: '/product', target: '_blank' });
    const root = getByTestId(TEST_IDS.root);
    await expect(root).toHaveAttribute('href', '/product');
    await expect(root).toHaveAttribute('target', '_blank');
    await expect(root).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
