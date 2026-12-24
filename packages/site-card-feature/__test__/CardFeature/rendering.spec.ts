import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, CARD_FEATURE_KEY_COMBOS, TEST_IDS } from './helpers';

test.describe('CardFeature — rendering', () => {
  test('renders the card', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.title)).toHaveText('Заголовок');
  });

  test('preserves line breaks in a multiline title', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    await setStoryArgs({ title: 'Сборка\nи доставка' });

    await expect(getByTestId(TEST_IDS.title)).toHaveCSS('white-space', 'pre-line');
    await expect(getByTestId(TEST_IDS.title)).toHaveText('Сборка и доставка');
  });

  test('props propagate to variants and disabled state', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    const root = getByTestId(TEST_IDS.root);

    for (const props of CARD_FEATURE_KEY_COMBOS) {
      await test.step(JSON.stringify(props), async () => {
        await setStoryArgs(props);
        await expect(root).toHaveAttribute('data-appearance', props.appearance);
        await expect(root).toHaveAttribute('data-leading', props.leading);
        if (props.number !== undefined) {
          await expect(root).toContainText(String(props.number));
        }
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

  test('shows the example number when only the leading control changes', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());
    const card = getByTestId(TEST_IDS.root);
    await setStoryArgs({ leading: 'number' });
    await expect(card.getByText('99', { exact: true })).toBeVisible();

    await setStoryArgs({ number: 0 });
    await expect(card.getByText('0', { exact: true })).toBeVisible();
    await setStoryArgs({ leading: 'none' });
    await expect(card.getByText('0', { exact: true })).toHaveCount(0);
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

test('CardFeature — owns its optional corner tag without blocking the card link', async ({
  page,
  gotoStory,
  getByTestId,
  setStoryArgs,
}) => {
  await gotoStory(buildStoryOptions());
  await setStoryArgs({ tag: { label: 'Бесплатно', appearance: 'blue' } });

  const card = getByTestId(TEST_IDS.root);
  const root = card.locator('..');
  const tag = root.getByText('Бесплатно', { exact: true });

  await expect(tag).toBeVisible();
  await expect(card.getByText('Бесплатно', { exact: true })).toHaveCount(0);
  const bounds = await tag.boundingBox();

  if (!bounds) {
    throw new Error('Corner tag has no visible bounds');
  }

  await page.mouse.click(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
  await expect(page).toHaveURL(/#product$/);

  await setStoryArgs({ tags: [{ label: 'Новинка' }] });
  await expect(tag).toBeVisible();
  await expect(card.getByText('Новинка', { exact: true })).toBeVisible();

  await setStoryArgs({ tag: undefined });
  await expect(tag).toHaveCount(0);
  await expect(card.getByText('Новинка', { exact: true })).toBeVisible();
});
