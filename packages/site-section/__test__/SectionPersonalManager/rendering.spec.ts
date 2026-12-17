import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS as STORY_TEST_IDS } from '../../stories/SectionPersonalManager/testIds';
import { buildStoryOptions, STORIES, TEST_IDS } from './helpers';

test.describe('SectionPersonalManager — rendering', () => {
  test('renders the manager, benefits and consultation', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(getByTestId(TEST_IDS.image)).toBeVisible();
    await expect(getByTestId(TEST_IDS.benefits)).toBeVisible();
    await expect(getByTestId(TEST_IDS.promo)).toHaveAttribute('href', '/consultation');
    await expect(getByTestId(TEST_IDS.managerTitle)).toHaveJSProperty('tagName', 'H2');
  });

  test('gives the interaction story the same width as Playground', async ({ page, gotoStory, getByTestId }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const section = getByTestId(TEST_IDS.root);
    await gotoStory(buildStoryOptions());
    await expect(section).toBeVisible();
    const playgroundWidth = await section.evaluate(el => el.clientWidth);

    await gotoStory(buildStoryOptions(undefined, STORIES.interaction));
    await expect(section).toBeVisible();
    await expect.poll(() => section.evaluate(el => el.clientWidth)).toBe(playgroundWidth);
  });

  for (const [titleTag, managerTitleTag] of [
    ['h1', 'H2'],
    ['h2', 'H3'],
    ['h3', 'H4'],
    ['h4', 'H5'],
  ]) {
    test(`keeps the manager heading below ${titleTag}`, async ({ page, gotoStory, getByTestId }) => {
      await gotoStory(buildStoryOptions({ titleTag }, STORIES.withSectionTitle));
      await expect(page.getByRole('heading', { name: 'Section heading', exact: true })).toHaveJSProperty(
        'tagName',
        titleTag.toUpperCase(),
      );
      await expect(getByTestId(TEST_IDS.managerTitle)).toHaveJSProperty('tagName', managerTitleTag);
    });
  }

  test('uses the section heading level when only its description is present', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ title: undefined, titleTag: 'h2', description: 'Section description' }));
    const section = getByTestId(TEST_IDS.root);
    await expect(section.getByText('Section description')).toBeVisible();
    await expect(section.getByRole('heading')).toHaveCount(1);
    await expect(getByTestId(TEST_IDS.managerTitle)).toHaveJSProperty('tagName', 'H2');
  });

  test('keeps matrix densities independent of the toolbar', async ({ gotoStory, getByTestId }) => {
    const expectedDensities = ['comfort', 'comfort', 'compact', 'comfort'];

    for (const density of ['comfort', 'compact']) {
      const options = buildStoryOptions(undefined, STORIES.visualMatrix);
      await gotoStory({ ...options, globals: { ...options.globals, density } });

      const examples = getByTestId(STORY_TEST_IDS.matrixExample);
      await expect(examples).toHaveCount(expectedDensities.length);

      for (const [index, expectedDensity] of expectedDensities.entries()) {
        const themeClassName = await examples.nth(index).evaluate(el => el.parentElement?.className);

        expect(themeClassName).toMatch(new RegExp(`\\bsn-${expectedDensity}\\b`));
      }
    }
  });

  test('forwards section attributes and hides absent optional slots', async ({ gotoStory, getByTestId }) => {
    await gotoStory(
      buildStoryOptions({
        id: 'consultation',
        container: 'old',
        manager: { title: 'Support', description: undefined, image: undefined, tags: undefined },
        items: undefined,
        promo: null,
      }),
    );
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('id', 'consultation');
    await expect(getByTestId(TEST_IDS.root)).toHaveAttribute('data-container', 'old');
    await expect(getByTestId(TEST_IDS.managerTitle)).toHaveText('Support');
    await expect(getByTestId(TEST_IDS.image)).toHaveCount(0);
    await expect(getByTestId(TEST_IDS.tags)).toHaveCount(0);
    await expect(getByTestId(TEST_IDS.benefits)).toHaveCount(0);
    await expect(getByTestId(TEST_IDS.promo)).toHaveCount(0);
  });

  test('forwards disabled state to the existing consultation card', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ promo: { disabled: true } }));
    await expect(getByTestId(TEST_IDS.promo)).toHaveAttribute('aria-disabled', 'true');
    await expect(getByTestId(TEST_IDS.promo)).toHaveAttribute('data-disabled', 'true');
  });

  test('inherits the page theme around the dark manager card', async ({ page, gotoStory, getByTestId }) => {
    const titleColors: string[] = [];

    for (const theme of ['light', 'dark']) {
      const options = buildStoryOptions(undefined, STORIES.withSectionTitle);
      await gotoStory({ ...options, globals: { ...options.globals, theme } });
      const title = page.getByRole('heading', { name: 'Section heading', exact: true });
      titleColors.push(await title.evaluate(el => getComputedStyle(el).color));
      await expect(getByTestId(TEST_IDS.managerTitle)).toHaveCSS('color', 'rgb(255, 255, 255)');
      await expect(getByTestId(TEST_IDS.manager).locator('[data-acrylic-background]')).toHaveCSS(
        'background-color',
        'rgb(30, 30, 30)',
      );
    }

    expect(titleColors[0]).not.toBe(titleColors[1]);
  });
});
