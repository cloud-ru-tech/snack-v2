import { expect, test } from '#playwright-tooling/fixtures';

import { FORM_STATE } from '../../src/constants';
import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('Dislike — rendering', () => {
  test('renders the trigger', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(TEST_IDS.trigger)).toBeVisible();
  });

  test('disclosure false does not mount the form', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ disclosure: false }));
    const trigger = getByTestId(TEST_IDS.trigger);
    await expect(trigger).toBeVisible();
    await expect(trigger).not.toHaveAttribute('aria-expanded');
    await expect(getByTestId(TEST_IDS.form)).toHaveCount(0);
  });

  test('open mounts the form', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ open: true, checked: true }));
    await expect(getByTestId(TEST_IDS.trigger)).toHaveAttribute('aria-expanded', 'true');
    await expect(getByTestId(TEST_IDS.form)).toBeVisible();
    await expect(getByTestId(TEST_IDS.title)).toBeVisible();
  });

  test('checked is reflected on the trigger', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ checked: true }));
    const trigger = getByTestId(TEST_IDS.trigger);
    await expect(trigger).toHaveAttribute('data-checked', 'true');
    await expect(trigger).toHaveAttribute('aria-pressed', 'true');
  });

  test('error state is reflected on the form', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ open: true, state: FORM_STATE.Error }));
    await expect(getByTestId(TEST_IDS.form)).toHaveAttribute('data-form-state', FORM_STATE.Error);
    await expect(getByTestId(TEST_IDS.alert)).toBeVisible();
  });
});
