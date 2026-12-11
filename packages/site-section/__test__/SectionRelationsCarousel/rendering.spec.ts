import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS as CAROUSEL_TEST_IDS } from '../../../carousel/src/constants';
import { RELATIONS_TEST_IDS } from '../../src/components/SectionRelationsCarousel/constants';
import { buildStoryOptions } from './helpers';

const LAYOUTS = [
  { layoutType: 'desktop', width: 1440, cards: 3, arrows: 1 },
  { layoutType: 'tablet', width: 768, cards: 2, arrows: 0 },
  { layoutType: 'mobile', width: 360, cards: 1, arrows: 0 },
] as const;

test.describe('SectionRelationsCarousel', () => {
  for (const { layoutType, width, cards, arrows } of LAYOUTS) {
    test(`renders the ${layoutType} cards and navigation`, async ({ page, gotoStory, getByTestId }) => {
      await page.setViewportSize({ width, height: 900 });
      const options = buildStoryOptions();
      await gotoStory({ ...options, globals: { ...options.globals, layoutType } });

      await expect(getByTestId(RELATIONS_TEST_IDS.root).getByRole('heading', { level: 2 })).toBeVisible();
      await expect(getByTestId(RELATIONS_TEST_IDS.carousel).getByRole('link')).toHaveCount(cards);
      await expect(getByTestId(CAROUSEL_TEST_IDS.arrowNext)).toHaveCount(arrows);
      await expect(getByTestId(CAROUSEL_TEST_IDS.pagination)).toBeVisible();
    });
  }

  for (const { layoutType, width, cards } of LAYOUTS) {
    test(`distinguishes loading, loaded and empty results on ${layoutType}`, async ({
      page,
      gotoStory,
      getByTestId,
      setStoryArgs,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      const options = buildStoryOptions('loading');
      await gotoStory({ ...options, globals: { ...options.globals, layoutType } });
      const root = getByTestId(RELATIONS_TEST_IDS.root);

      await expect(root).toHaveAttribute('aria-busy', 'true');
      await expect(root.getByRole('heading', { name: 'Материалы по теме' })).toBeVisible();
      await expect(root.getByTestId(RELATIONS_TEST_IDS.skeleton)).toHaveCount(cards);
      await expect(root.getByRole('link')).toHaveCount(0);
      await expect(root.getByRole('button')).toHaveCount(0);

      await setStoryArgs({
        items: [
          {
            id: 'course',
            type: 'course',
            title: 'Курс',
            meta: 'Обучение',
            image: { src: '/fixtures/placeholder-80x40.svg', alt: '' },
            href: '#course',
          },
        ],
      });
      await expect(root.getByRole('link', { name: 'Подробнее о курсе — Курс' })).toBeVisible();
      await expect(root.getByTestId(RELATIONS_TEST_IDS.skeleton)).toHaveCount(0);
      await setStoryArgs({ loading: false });
      await expect(root).not.toHaveAttribute('aria-busy', 'true');
      await setStoryArgs({ loading: true, items: [] });
      await expect(root.getByTestId(RELATIONS_TEST_IDS.skeleton)).toHaveCount(cards);
      await setStoryArgs({ loading: false });
      await expect(root).toHaveCount(0);
    });
  }

  test('hides unused controls for a single card and skips an empty section', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());

    const root = getByTestId(RELATIONS_TEST_IDS.root);
    const src = await root.locator('img').first().getAttribute('src');
    const card = {
      id: 'course',
      type: 'course',
      title: 'Курс',
      meta: '4 часа',
      href: '#course',
      image: { src, alt: '' },
    };
    await setStoryArgs({ items: [card] });

    await expect(root.getByRole('link')).toHaveCount(1);
    await expect(getByTestId(CAROUSEL_TEST_IDS.arrowNext)).toHaveCount(0);
    await expect(getByTestId(CAROUSEL_TEST_IDS.pagination)).toHaveCount(0);

    const items = Array.from({ length: 4 }, (_, index) => ({
      ...card,
      id: String(index),
      title: `Курс ${index + 1}`,
      href: `#course-${index + 1}`,
    }));
    await setStoryArgs({ items });
    await expect(root.getByRole('link')).toHaveCount(3);
    const first = root.getByRole('link', { name: 'Подробнее о курсе — Курс 1' });
    const fourth = root.getByRole('link', { name: 'Подробнее о курсе — Курс 4' });
    const next = root.getByTestId(CAROUSEL_TEST_IDS.arrowNext);
    await expect(first).toBeVisible();
    await expect(fourth).toHaveCount(0);
    await next.focus();
    await root.locator('a[href="#course-4"]').focus();
    await expect(next).toBeFocused();
    await next.press('Enter');
    await expect(first).toHaveCount(0);
    await expect(fourth).toBeVisible();
    await fourth.focus();
    await expect(fourth).toBeFocused();

    await setStoryArgs({ items: [items[0]] });
    await expect(first).toBeVisible();
    await setStoryArgs({ items });
    await expect(first).toBeVisible();
    await expect(fourth).toHaveCount(0);

    await setStoryArgs({ items: [] });
    await expect(root).toHaveCount(0);
  });
});
