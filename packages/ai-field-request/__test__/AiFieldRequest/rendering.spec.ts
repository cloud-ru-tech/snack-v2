import { expect, test } from '#playwright-tooling/fixtures';

import { AI_FIELD_REQUEST_STORIES, buildStoryOptions, TEST_IDS } from './helpers';

test.describe('AiFieldRequest — rendering', () => {
  test('playground rendering and props propagation', async ({ gotoStory, getByTestId }) => {
    await gotoStory(
      buildStoryOptions({
        appearance: 'destructive',
      }),
    );
    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.title)).toContainText('Удалить виртуальную машину');
    await expect(getByTestId(TEST_IDS.hint)).toBeVisible();
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-appearance', 'destructive');
    await expect(getByTestId(TEST_IDS.primaryAction)).toHaveText('Подтвердить');
    await expect(getByTestId(TEST_IDS.secondaryAction)).toHaveText('Отмена');
  });

  test('hides expand for short content', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, AI_FIELD_REQUEST_STORIES.shortContent));
    await expect(getByTestId(TEST_IDS.expand)).toHaveAttribute('aria-hidden', 'true');
  });

  test('omits the disclaimer and its gap when the slot is omitted', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ showDisclaimer: false }));

    const root = getByTestId(TEST_IDS.root);
    await expect(root).toBeVisible();
    await expect(getByTestId(TEST_IDS.hint)).toHaveCount(0);
    const cardHeight = await getByTestId(TEST_IDS.card).evaluate(card => card.getBoundingClientRect().height);
    expect(await root.evaluate(el => el.getBoundingClientRect().height)).toBeCloseTo(cardHeight);
  });

  test('showMore forces disclosure for a short JSX slot', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ content: 'Короткое описание', showMore: true }));

    const expand = getByTestId(TEST_IDS.expand);
    await expect(expand).toBeVisible();
    await expect(expand).toHaveAttribute('aria-expanded', 'false');
  });

  test('showMore can hide disclosure without closing the JSX slot', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ open: true, showMore: false }));

    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-open', 'true');
    await expect(getByTestId(TEST_IDS.expand)).toHaveCount(0);
  });

  test('overflowing text still gets automatic disclosure', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ showMore: false }, AI_FIELD_REQUEST_STORIES.loading));

    await expect(getByTestId(TEST_IDS.expand)).toBeVisible();
  });

  test('disclosure requires rendered content and accepts zero', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ content: false, showMore: true }));

    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.expand)).toHaveCount(0);

    await gotoStory(buildStoryOptions({ content: 0, showMore: true }));

    await expect(getByTestId(TEST_IDS.content)).toHaveText('0');
    await expect(getByTestId(TEST_IDS.expand)).toBeVisible();
  });

  test('loading sets data-loading', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, AI_FIELD_REQUEST_STORIES.loading));
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-loading', 'true');
  });

  test('applies collapsed maxHeight from props', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ maxHeight: 44 }, AI_FIELD_REQUEST_STORIES.loading));

    const maxHeight = await getByTestId(TEST_IDS.content).evaluate(el => getComputedStyle(el).maxHeight);
    const heightPx = parseFloat(maxHeight);

    expect(heightPx).toBeGreaterThan(0);
    expect(heightPx).toBeLessThanOrEqual(44);
  });

  test('fits constrained parent height', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, AI_FIELD_REQUEST_STORIES.constrainedHeight));

    const parent = getByTestId(TEST_IDS.constrainedParent);
    const root = getByTestId(TEST_IDS.root);

    await expect(parent).toBeVisible();
    await expect(root).toBeVisible();

    const parentBox = await parent.boundingBox();
    const rootBox = await root.boundingBox();

    if (!parentBox || !rootBox) {
      throw new Error('Expected parent and root bounding boxes');
    }

    expect(rootBox.height).toBeLessThanOrEqual(parentBox.height + 1);
    expect(await getByTestId(TEST_IDS.content).evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  });
});
