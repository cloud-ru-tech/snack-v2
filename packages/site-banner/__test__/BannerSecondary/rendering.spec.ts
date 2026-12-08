import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('BannerSecondary — rendering', () => {
  test('renders all slots', async ({ gotoStory, getByTestId, isMobile }) => {
    const layoutType = isMobile ? 'mobile' : 'desktop';
    await gotoStory(buildStoryOptions(undefined, undefined, { layoutType }));

    const root = getByTestId(TEST_IDS.root);
    await expect(root).toBeVisible();
    await expect(root).toHaveAttribute('data-type', 'secondary');
    await expect(root).toHaveAttribute('data-layout-type', layoutType);

    for (const slot of [
      TEST_IDS.title,
      TEST_IDS.buttonPrimary,
      TEST_IDS.buttonSecondary,
      TEST_IDS.media,
      TEST_IDS.erid,
    ]) {
      await test.step(slot, async () => {
        await expect(getByTestId(slot)).toBeVisible();
      });
    }

    await test.step('no tags slot', async () => {
      await expect(getByTestId(TEST_IDS.tags)).toHaveCount(0);
    });
  });

  test('appearance propagates to data-appearance', async ({ gotoStory, getByTestId, setStoryArgs, isMobile }) => {
    await gotoStory(buildStoryOptions(undefined, undefined, { layoutType: isMobile ? 'mobile' : 'desktop' }));
    const root = getByTestId(TEST_IDS.root);

    for (const appearance of ['decor', 'brand', 'dark']) {
      await test.step(appearance, async () => {
        await setStoryArgs({ appearance });
        await expect(root).toHaveAttribute('data-appearance', appearance);
      });
    }
  });

  test('desktop layout gives the text column priority as the container shrinks', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, undefined, { layoutType: 'desktop' }));
    const root = getByTestId(TEST_IDS.root);
    const media = getByTestId(TEST_IDS.media);
    await expect(root).toHaveAttribute('data-layout-type', 'desktop');

    for (const width of [640, 540, 480]) {
      await root.evaluate((node, width) => {
        node.style.width = `${width}px`;
      }, width);
      await expect(media).toHaveCSS('width', `${width - 416}px`);
      expect(await media.evaluate(node => node.getBoundingClientRect().top)).toBe(
        await root.evaluate(node => node.getBoundingClientRect().top),
      );
    }

    await root.evaluate(node => {
      node.style.width = '320px';
    });
    await expect(media).toBeVisible();
    const buttonBottom = await getByTestId(TEST_IDS.buttonSecondary).evaluate(
      node => node.getBoundingClientRect().bottom,
    );
    expect(await media.evaluate(node => node.getBoundingClientRect().top)).toBeGreaterThanOrEqual(buttonBottom);
  });
});
