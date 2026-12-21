import { expect, test } from '#playwright-tooling/fixtures';

import { getSliderItemTestId } from '../../../pagination/src/constants';
import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('SectionExperts — rendering', () => {
  test('renders the section and the first expert card', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());

    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.card0)).toBeVisible();
    await expect(getByTestId(TEST_IDS.card0).locator('img')).toHaveCSS('object-fit', 'contain');
  });

  test('keeps a valid page when the carousel widens or the list shrinks', async ({
    page,
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    const options = buildStoryOptions();
    await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });

    const fifthPage = getByTestId(getSliderItemTestId(5));
    await fifthPage.click();
    await expect(fifthPage).toHaveAttribute('aria-current', 'true');

    await page.setViewportSize({ width: 760, height: 450 });
    await expect(getByTestId(getSliderItemTestId(3))).toHaveAttribute('aria-current', 'true');
    await expect(getByTestId(TEST_IDS.card4)).toBeInViewport();

    const expert = { name: 'Имя', surname: 'Фамилия', position: 'Инженер' };
    const firstPage = getByTestId(getSliderItemTestId(1));

    await setStoryArgs({ items: [expert, { ...expert, name: 'Алексей' }] });

    await expect(firstPage).not.toBeAttached();

    await page.setViewportSize({ width: 360, height: 800 });

    await expect(getByTestId(getSliderItemTestId(2))).toBeVisible();

    await setStoryArgs({ items: [expert] });

    await expect(firstPage).not.toBeAttached();
    await expect(getByTestId(TEST_IDS.card0)).toBeInViewport();
  });
});
