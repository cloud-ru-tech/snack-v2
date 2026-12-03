import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, BUTTON_FILLED_AI_TEST_ID } from './helpers';

test.describe('ButtonFilledAi — rendering', () => {
  test('renders the AI action', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(BUTTON_FILLED_AI_TEST_ID)).toBeVisible();
  });
  test('renders a safe external link', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ href: 'test', target: '_blank' }));
    await expect(getByTestId(BUTTON_FILLED_AI_TEST_ID)).toHaveAttribute('href', 'test');
    await expect(getByTestId(BUTTON_FILLED_AI_TEST_ID)).toHaveAttribute('rel', 'noopener noreferrer');
  });
  test('renders disabled native control', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ disabled: true }));
    await expect(getByTestId(BUTTON_FILLED_AI_TEST_ID)).toBeDisabled();
  });
});
