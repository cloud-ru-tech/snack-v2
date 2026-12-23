import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS as CAROUSEL_TEST_IDS } from '../../../carousel/src/constants';
import { TEST_IDS as SECTION_TEST_IDS } from '../../src/constants';
import { buildStoryOptions, TEST_IDS } from './helpers';

const LAYOUTS = [
  { layoutType: 'desktop', width: 1440, cards: 3, arrows: 1 },
  { layoutType: 'desktopSmall', width: 1200, cards: 3, arrows: 1 },
  { layoutType: 'tablet', width: 768, cards: 2, arrows: 0 },
  { layoutType: 'mobile', width: 360, cards: 1, arrows: 0 },
] as const;

test.describe('SectionCaseCarousel', () => {
  for (const { layoutType, width, cards, arrows } of LAYOUTS) {
    test(`renders the ${layoutType} cards, navigation and loading state`, async ({
      page,
      gotoStory,
      getByTestId,
      setStoryArgs,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await gotoStory(buildStoryOptions('playground', layoutType));
      const root = getByTestId(TEST_IDS.root);
      const pagination = root.getByTestId(CAROUSEL_TEST_IDS.pagination);

      await expect(root).toHaveAttribute('data-layout-type', layoutType);
      await expect(root.getByRole('link')).toHaveCount(cards);
      await expect(root.getByRole('heading', { level: 3 })).toHaveCount(cards);
      await expect(root.getByTestId(CAROUSEL_TEST_IDS.arrowNext)).toHaveCount(arrows);
      await expect(pagination).toBeVisible();

      const logo = root.getByTestId(TEST_IDS.logo).first();
      await expect(logo).toHaveCSS('height', '48px');
      expect((await logo.boundingBox())?.width).toBeGreaterThan(136);

      const items = Array.from({ length: cards + 1 }, (_, index) => ({
        id: String(index),
        title: `Кейс ${index + 1}`,
        href: `#case-${index}`,
        logo: { src: '/fixtures/placeholder-80x40.svg', alt: '' },
      }));
      for (let count = 1; count <= cards; count++) {
        await setStoryArgs({ items: items.slice(0, count) });
        await expect(root.getByRole('link')).toHaveCount(count);
        await expect(pagination).toHaveCount(0);
      }

      await setStoryArgs({ items });
      await expect(pagination).toBeVisible();

      await setStoryArgs({ loading: true });
      await expect(root).toHaveAttribute('aria-busy', 'true');
      await expect(root.getByRole('link')).toHaveCount(cards);
      await setStoryArgs({ items: [] });
      await expect(root.getByTestId(TEST_IDS.skeleton)).toHaveCount(cards);
      await expect(root.getByRole('heading', { level: 2 })).toBeVisible();
      await expect(root.getByTestId(TEST_IDS.carousel)).toHaveCount(0);
      await setStoryArgs({ loading: false });
      await expect(root).toHaveCount(0);
    });
  }

  test('keeps cards light on dark backgrounds and respects an explicit container fill', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());
    const root = getByTestId(TEST_IDS.root);
    const card = root.getByRole('link').first();
    const container = getByTestId(SECTION_TEST_IDS.containerBackground);
    const theme = { colorScheme: 'dark' };

    for (const { args, fill } of [
      { args: { background: { theme } }, fill: 'transparent' },
      {
        args: { background: undefined, containerBackground: { type: 'bg', theme, fill: 'neutralBackground' } },
        fill: 'neutral',
      },
    ]) {
      await setStoryArgs(args);
      await expect(container).toHaveAttribute('data-acrylic-appearance', fill);
      await expect(root.getByRole('heading', { level: 2 })).toHaveCSS('color', 'rgb(255, 255, 255)');
      await expect(card.locator('[data-acrylic-background]')).toHaveCSS('background-color', 'rgb(252, 252, 252)');
      await expect(card.getByRole('heading')).toHaveCSS('color', 'rgb(0, 0, 0)');
    }
  });

  test('preserves case data and link attributes without nested controls', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());
    const root = getByTestId(TEST_IDS.root);
    const logo = root.getByTestId(TEST_IDS.logo).first();
    await expect(logo).toHaveCSS('object-fit', 'contain');
    await expect(logo).toHaveCSS('object-position', '0% 50%');
    const item = {
      id: 'sever',
      logo: { src: await logo.getAttribute('src'), alt: 'Север' },
      categories: ['Транспорт', '', 'Логистика'],
      title: '<a href="/nested">Доставляем</a> <mark tabindex="0">вдвое быстрее</mark><script>alert(1)</script>',
      href: '/cases/sever',
      target: '_blank',
    };
    await setStoryArgs({ id: 'cases', 'data-block-type': 'CasesRelationsCarousel', titleTag: 'h4', items: [item] });

    const link = root.getByRole('link');
    await expect(root).toHaveAttribute('id', 'cases');
    await expect(root).toHaveAttribute('data-block-type', 'CasesRelationsCarousel');
    await expect(root.getByRole('heading', { level: 4 })).toBeVisible();
    await expect(link).toHaveAttribute('href', item.href);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link).toHaveAccessibleName('Север Транспорт · Логистика Доставляем вдвое быстрее');
    await expect(link.getByRole('heading', { level: 5 }).locator('mark')).toHaveText('вдвое быстрее');
    await expect(link.locator('a, script, [tabindex]')).toHaveCount(0);
    await expect(root.getByRole('button')).toHaveCount(0);

    await setStoryArgs({ title: '', items: [{ ...item, categories: [], logo: { src: '', alt: 'Север' } }] });
    await expect(logo).toHaveCount(0);
    await expect(link).toHaveAccessibleName('Север Доставляем вдвое быстрее');
    await expect(link.getByRole('heading', { level: 4 })).toBeVisible();
  });
});
