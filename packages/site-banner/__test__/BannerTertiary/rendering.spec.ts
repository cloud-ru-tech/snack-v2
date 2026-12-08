import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('BannerTertiary — rendering', () => {
  test('renders all slots', async ({ gotoStory, getByTestId, isMobile }) => {
    const layoutType = isMobile ? 'mobile' : 'desktop';
    await gotoStory(buildStoryOptions(undefined, undefined, { layoutType }));

    const root = getByTestId(TEST_IDS.root);
    await expect(root).toBeVisible();
    await expect(root).toHaveAttribute('data-type', 'tertiary');
    await expect(root).toHaveAttribute('data-layout-type', layoutType);

    for (const slot of [TEST_IDS.title, TEST_IDS.buttonPrimary, TEST_IDS.media, TEST_IDS.erid]) {
      await test.step(slot, async () => {
        await expect(getByTestId(slot)).toBeVisible();
      });
    }

    await test.step('one button, no tags', async () => {
      await expect(getByTestId(TEST_IDS.buttonSecondary)).toHaveCount(0);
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

  test('long action leaves room for the text and wraps below it', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
    isMobile,
  }) => {
    await gotoStory(buildStoryOptions(undefined, undefined, { layoutType: isMobile ? 'mobile' : 'desktop' }));
    const root = getByTestId(TEST_IDS.root);
    await root.evaluate(element => {
      element.style.width = '328px';
    });
    const label = 'Подключиться'.repeat(15);
    await setStoryArgs({ title: 'Акция', button: { label, href: '#go' } });
    const button = getByTestId(TEST_IDS.buttonPrimary);
    await expect(button).toContainText(label);
    const title = getByTestId(TEST_IDS.title);
    expect(await title.evaluate(node => node.getBoundingClientRect().width)).toBeGreaterThan(100);
    const titleBottom = await title.evaluate(node => node.getBoundingClientRect().bottom);
    expect(titleBottom).toBeLessThanOrEqual(await button.evaluate(node => node.getBoundingClientRect().top));
    expect(await button.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);

    if (!isMobile) {
      await setStoryArgs({ description: '', showMedia: false, showButton: false });
      await expect(root).toHaveCSS('height', '104px');
    }
  });
});
