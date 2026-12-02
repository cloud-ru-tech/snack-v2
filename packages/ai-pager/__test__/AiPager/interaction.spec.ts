import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test('controlled pager responds to navigation and updated props', async ({ gotoStory, getByTestId, setStoryArgs }) => {
  await gotoStory(buildStoryOptions());
  const label = getByTestId(TEST_IDS.label);
  const previous = getByTestId(TEST_IDS.previous);
  const next = getByTestId(TEST_IDS.next);

  await expect(label).toHaveText('3 из 15');
  await previous.click();
  await expect(label).toHaveText('2 из 15');
  await next.click();
  await next.click();
  await expect(label).toHaveText('4 из 15');

  await setStoryArgs({ itemsCount: 20 });
  await expect(label).toHaveText('4 из 20');
  await setStoryArgs({ currentItem: 20 });
  await expect(label).toHaveText('20 из 20');
  await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-position', 'last');
  await expect(previous).toBeEnabled();
  await expect(next).toBeDisabled();
  await previous.click();
  await expect(label).toHaveText('19 из 20');

  await setStoryArgs({ currentItem: 1 });
  await expect(label).toHaveText('1 из 20');
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();

  await setStoryArgs({ currentItem: 20 });
  await expect(label).toHaveText('20 из 20');
  await setStoryArgs({ itemsCount: 1 });
  await expect(label).toHaveText('1 из 1');
  await expect(previous).toBeDisabled();
  await expect(next).toBeDisabled();

  await setStoryArgs({ currentItem: 3, itemsCount: 15 });
  await expect(label).toHaveText('3 из 15');
  await setStoryArgs({ separator: '/' });
  await expect(label).toHaveText('3 / 15');
  await next.click();
  await expect(label).toHaveText('4 / 15');
  await expect(previous).toBeEnabled();
  await expect(next).toBeEnabled();
});

test('navigates from the new last item after the list shrinks', async ({ gotoStory, getByTestId, setStoryArgs }) => {
  await gotoStory(buildStoryOptions({ currentItem: 8, itemsCount: 10 }));
  const label = getByTestId(TEST_IDS.label);
  const previous = getByTestId(TEST_IDS.previous);
  await expect(label).toHaveText('8 из 10');

  await setStoryArgs({ itemsCount: 5 });
  await expect(label).toHaveText('5 из 5');
  await expect(getByTestId(TEST_IDS.next)).toBeDisabled();
  await expect(previous).toBeEnabled();
  await previous.click();
  await expect(label).toHaveText('4 из 5');
});

// CSS :focus-visible зависит от доверенных событий браузера, поэтому этот кейс не выполняется синтетическим userEvent.tab в play.
test('real keyboard focus opens arrow tooltips after pointer input', async ({ page, gotoStory, getByTestId }) => {
  await gotoStory(buildStoryOptions());
  const previous = getByTestId(TEST_IDS.previous);
  const next = getByTestId(TEST_IDS.next);
  await expect(getByTestId(TEST_IDS.label)).toHaveText('3 из 15');
  await next.click();
  await expect(getByTestId(TEST_IDS.label)).toHaveText('4 из 15');
  await page.mouse.move(0, 0);
  await expect(getByTestId(TEST_IDS.nextTooltip)).not.toBeVisible();

  await page.keyboard.press('Shift+Tab');
  await expect(previous).toBeFocused();
  await expect(previous).toHaveJSProperty('disabled', false);
  expect(await previous.evaluate(element => element.matches(':focus-visible'))).toBe(true);
  await expect(getByTestId(TEST_IDS.previousTooltip)).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(next).toBeFocused();
  expect(await next.evaluate(element => element.matches(':focus-visible'))).toBe(true);
  await expect(getByTestId(TEST_IDS.nextTooltip)).toBeVisible();
});
