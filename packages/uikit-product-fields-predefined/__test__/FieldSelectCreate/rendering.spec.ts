import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, FIELD_SELECT_CREATE_STORIES, TEST_IDS } from './helpers';

// Открытие формы создания (клик → модалка/дровер → submitHandler) живёт в
// stories/FieldSelectCreate/tests/FieldSelectCreate.InteractionTest.stories.tsx::play.
// Все оси визуально покрывает снапшот FieldSelectCreate.VisualMatrix.

test.describe('FieldSelectCreate — rendering', () => {
  test('renders with default props', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(TEST_IDS.fieldSelectCreate)).toBeVisible();
  });

  test('renders the create button under the field', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(TEST_IDS.fieldSelectCreateButton)).toBeVisible();
  });

  test('create buttons match the select size in the visual matrix', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, FIELD_SELECT_CREATE_STORIES.visualMatrix));
    const fields = getByTestId(TEST_IDS.fieldSelectCreate);

    await expect(fields).toHaveCount(9);
    for (const field of await fields.all()) {
      const size = await field.getByTestId('field-select').getAttribute('data-size');
      await expect(field.getByTestId(TEST_IDS.fieldSelectCreateButton)).toHaveAttribute('data-size', size ?? '');
    }
  });

  test('permission=canRead disables the create button', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ permission: 'canRead' }));
    await expect(getByTestId(TEST_IDS.fieldSelectCreateButton)).toHaveAttribute('data-disabled', 'true');
  });

  test('permission=none disables the create button', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ permission: 'none' }));
    await expect(getByTestId(TEST_IDS.fieldSelectCreateButton)).toHaveAttribute('data-disabled', 'true');
  });
});
