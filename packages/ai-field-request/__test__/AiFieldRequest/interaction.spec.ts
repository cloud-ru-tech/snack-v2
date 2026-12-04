import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS as PAGER_TEST_IDS } from '../../../ai-pager/src/constants';
import { TEST_IDS as FIELD_TEST_IDS } from '../../../fields/src/constants';
import { AI_FIELD_REQUEST_STORIES, buildStoryOptions, TEST_IDS } from './helpers';

test('Tab skips the clipped field until the questionnaire is expanded', async ({ gotoStory, getByTestId, page }) => {
  await gotoStory(buildStoryOptions({ showMore: true }, AI_FIELD_REQUEST_STORIES.questionnaire));

  const content = getByTestId(TEST_IDS.content);
  const expand = getByTestId(TEST_IDS.expand);
  const answer = getByTestId(TEST_IDS.questionnaireAnswer).getByTestId(FIELD_TEST_IDS.fieldTextAreaInput);

  await getByTestId(PAGER_TEST_IDS.next).click();
  await expect(answer).toBeVisible();
  const answerElement = await answer.evaluateHandle(node => node);
  await expand.click();
  await expect(expand).toHaveAttribute('aria-expanded', 'false');

  await getByTestId(TEST_IDS.close).focus();
  await page.keyboard.press('Tab');
  await expect.poll(() => content.evaluate(node => node.contains(node.ownerDocument.activeElement))).toBe(true);
  await page.keyboard.press('Tab');
  await expect(expand).toBeFocused();
  expect(await content.evaluate(node => node.scrollTop)).toBe(0);

  await page.keyboard.press('Enter');
  await expect(expand).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Shift+Tab');
  await expect(answer).toBeFocused();
  expect(await answerElement.evaluate(node => node.isConnected)).toBe(true);
});
