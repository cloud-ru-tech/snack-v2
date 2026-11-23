import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, ROOT_TEST_ID, STORIES, TEST_IDS } from './helpers';

test.describe('SectionContent — rendering', () => {
  test('matches tablet typography in the 768px section', async ({ gotoStory, page }) => {
    await gotoStory({
      ...buildStoryOptions(undefined, STORIES.visualMatrix),
      globals: { brand: 'siteGreen', density: 'comfort' },
    });

    const section = page.locator('section[data-layout-type="tablet"]').first();
    await expect(section).toHaveCSS('width', '768px');
    await expect(section.getByTestId(TEST_IDS.title)).toHaveCSS('font-size', '28px');
    await expect(section.getByTestId(TEST_IDS.title)).toHaveCSS('line-height', '36px');
    await expect(section.getByTestId(TEST_IDS.description)).toHaveCSS('line-height', '24px');
    await expect(section.getByTestId(TEST_IDS.actionButton)).toHaveCSS('height', '48px');
  });

  for (const mediaPosition of ['left', 'right']) {
    test(`desktopSmall sizes the text column with media on the ${mediaPosition}`, async ({
      gotoStory,
      getByTestId,
    }) => {
      await gotoStory({
        ...buildStoryOptions({ mediaPosition, 'data-test-id': TEST_IDS.sectionContent }),
        globals: { layoutType: 'desktopSmall' },
      });
      const section = getByTestId(TEST_IDS.sectionContent);
      const column = getByTestId(TEST_IDS.sectionTitle);
      const image = getByTestId(TEST_IDS.image);

      for (const [width, textWidth, imageWidth] of [
        [1024, 328, 560],
        [1100, 404, 560],
        [1216, 520, 560],
        [1279, 520, 623],
      ]) {
        await test.step(`section width ${width}px`, async () => {
          await section.evaluate((element, width) => {
            element.style.width = `${width}px`;
          }, width);
          await expect(column).toHaveCSS('width', `${textWidth}px`);
          await expect(image).toHaveCSS('width', `${imageWidth}px`);
        });
      }
    });
  }

  test('renders slots and propagates props', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    await gotoStory(buildStoryOptions({ id: 'cloud' }));
    const root = getByTestId(ROOT_TEST_ID);

    await test.step('root: data-test-id and id', async () => {
      await expect(root).toBeVisible();
      await expect(root).toHaveAttribute('id', 'cloud');
    });

    for (const slot of [TEST_IDS.title, TEST_IDS.description, TEST_IDS.media, TEST_IDS.actionButton]) {
      await test.step(`slot ${slot}`, async () => {
        await expect(getByTestId(slot)).toBeVisible();
      });
    }

    await test.step('button as link', async () => {
      await expect(getByTestId(TEST_IDS.actionButton)).toHaveAttribute('href', '#details');
    });

    for (const mediaPosition of ['left', 'right']) {
      await test.step(`mediaPosition=${mediaPosition}`, async () => {
        await setStoryArgs({ mediaPosition });
        await expect(getByTestId(TEST_IDS.contentLayout)).toHaveAttribute('data-media-position', mediaPosition);
      });
    }

    await test.step('container=old', async () => {
      await setStoryArgs({ container: 'old' });
      await expect(root).toHaveAttribute('data-container', 'old');
    });

    await test.step('titleTag=h3', async () => {
      await setStoryArgs({ titleTag: 'h3' });
      await expect(getByTestId(TEST_IDS.title)).toHaveJSProperty('tagName', 'H3');
    });

    await test.step('without button', async () => {
      await setStoryArgs({ showButton: false });
      await expect(getByTestId(TEST_IDS.actionButton)).toHaveCount(0);
    });
  });
});
