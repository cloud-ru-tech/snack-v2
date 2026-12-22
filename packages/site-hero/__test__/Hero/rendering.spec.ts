import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS } from '../../src/constants';
import { buildStoryOptions, STORIES } from './helpers';

test.describe('Hero — rendering', () => {
  test('preserves navigation URLs for actions and breadcrumbs', async ({ page, gotoStory, setStoryArgs, isMobile }) => {
    await gotoStory({ ...buildStoryOptions(), globals: { layoutType: isMobile ? 'mobile' : 'desktop' } });
    await setStoryArgs({
      primaryAction: { label: 'Каталог', href: '/products?tab=all' },
      secondaryAction: { label: 'Подробнее', href: '#details' },
      breadcrumbs: [
        { id: 'home', label: 'Главная', href: 'https://cloud.ru/' },
        { id: 'contacts', label: 'Контакты', href: '#contacts' },
        { id: 'current', label: 'Сервис' },
      ],
    });
    await expect(page.getByTestId(TEST_IDS.primaryAction)).toHaveAttribute('href', '/products?tab=all');
    await expect(page.getByTestId(TEST_IDS.secondaryAction)).toHaveAttribute('href', '#details');
    const crumbs = page.getByTestId(TEST_IDS.breadcrumbs);
    await expect(crumbs.getByRole('link', { name: 'Главная' })).toHaveAttribute('href', 'https://cloud.ru/');
    await expect(crumbs.getByRole('link', { name: 'Контакты' })).toHaveAttribute('href', '#contacts');

    await setStoryArgs({
      primaryAction: { label: 'Написать', href: 'mailto:support@example.org' },
      secondaryAction: { label: 'Позвонить', href: 'tel:+123456789' },
    });
    await expect(page.getByTestId(TEST_IDS.primaryAction)).toHaveAttribute('href', 'mailto:support@example.org');
    await expect(page.getByTestId(TEST_IDS.secondaryAction)).toHaveAttribute('href', 'tel:+123456789');
  });

  test('omits unsafe navigation URLs from actions and breadcrumbs', async ({
    page,
    gotoStory,
    setStoryArgs,
    isMobile,
  }) => {
    await gotoStory({ ...buildStoryOptions(), globals: { layoutType: isMobile ? 'mobile' : 'desktop' } });
    const href = 'javascript:';
    await setStoryArgs({
      primaryAction: { label: 'Подключить', href },
      secondaryAction: { label: 'Подробнее', href },
      breadcrumbs: [
        { id: 'catalog', label: 'Каталог', href },
        { id: 'current', label: 'Сервис' },
      ],
    });
    for (const testId of [TEST_IDS.primaryAction, TEST_IDS.secondaryAction]) {
      const action = page.getByTestId(testId);
      await expect.soft(action).not.toHaveAttribute('href');
      await expect.soft(action).toBeDisabled();
    }
    const crumbs = page.getByTestId(TEST_IDS.breadcrumbs);
    await expect(crumbs.getByText('Каталог', { exact: true })).toBeVisible();
    await expect(crumbs.getByRole('link')).toHaveCount(0);
  });

  test('propagates root attributes and removes absent slots', async ({ page, gotoStory, setStoryArgs }) => {
    await gotoStory(buildStoryOptions({ 'data-test-id': 'product-intro' }));
    const hero = page.getByTestId('product-intro');
    await expect(hero.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(hero.getByTestId(TEST_IDS.media)).toBeVisible();
    await expect(hero.getByTestId(TEST_IDS.navBar)).toBeVisible();

    await setStoryArgs({
      title: 'Облачная <em>платформа</em>',
      subtitle: '',
      description: '',
      showBreadcrumbs: false,
      showPageActions: false,
      showTags: false,
      showMedia: false,
      showNavBar: false,
      showPrimaryAction: false,
      showSecondaryAction: false,
    });
    await expect(hero.getByRole('heading', { level: 1, name: 'Облачная платформа' }).locator('em')).toHaveText(
      'платформа',
    );
    for (const id of [
      TEST_IDS.subtitle,
      TEST_IDS.description,
      TEST_IDS.breadcrumbs,
      TEST_IDS.bookmark,
      TEST_IDS.tags,
      TEST_IDS.primaryAction,
      TEST_IDS.secondaryAction,
      TEST_IDS.media,
      TEST_IDS.navBar,
    ]) {
      await expect(hero.getByTestId(id)).toHaveCount(0);
    }
  });

  test('keeps the tooltip inside the formatted title and omits it for empty text', async ({
    page,
    gotoStory,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());
    await setStoryArgs({
      layout: 'centered',
      title: 'Cloud.ru<br/><em>Облачные сервисы</em>',
      tooltipText: 'Источник данных',
      tooltipPlacement: 'top-end',
      showTags: false,
    });

    const title = page.getByRole('heading', { level: 1 });
    const trigger = title.getByRole('button');

    await expect(title.locator('br')).toHaveCount(1);
    await expect(title.locator('em')).toHaveText('Облачные сервисы');
    await expect(trigger).toHaveAccessibleDescription('Источник данных');
    await expect(page.getByTestId(TEST_IDS.tags)).toHaveCount(0);

    await setStoryArgs({ tooltipText: '   ' });
    await expect(trigger).toHaveCount(0);
    await expect(title.locator('em')).toHaveText('Облачные сервисы');
  });

  test('renders a configured navigation bar and removes it when its items are empty', async ({
    page,
    gotoStory,
    setStoryArgs,
  }) => {
    await gotoStory(buildStoryOptions());
    const wrapper = page.getByTestId(TEST_IDS.navBar);
    const nav = wrapper.getByRole('navigation', { name: 'Разделы продукта' });
    await expect(nav.getByRole('link', { name: 'Возможности' })).toHaveAttribute('href', '#features');
    await expect(nav.getByRole('link', { name: 'Возможности' })).toHaveAttribute('aria-current', 'location');

    await setStoryArgs({
      layout: 'centered',
      navBar: { 'aria-label': 'Документация', items: [{ id: 'guide', label: 'Инструкция' }], activeId: 'guide' },
    });
    const guide = wrapper.getByRole('navigation', { name: 'Документация' }).getByRole('link', { name: 'Инструкция' });
    await expect(guide).toHaveAttribute('href', '#guide');
    await expect(guide).toHaveAttribute('aria-current', 'location');

    await setStoryArgs({ navBar: { items: [] } });
    await expect(wrapper).toHaveCount(0);
  });

  test('keeps a pinned navigation link clickable above the next section', async ({ page, gotoStory, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    const topOffset = 64;
    await setStoryArgs({
      navBar: { sticky: true, topOffset, items: [{ id: 'pricing', label: 'Тарифы' }] },
    });

    await page.getByTestId(TEST_IDS.root).evaluate(hero => {
      const section = document.createElement('section');
      section.id = 'pricing';
      section.style.position = 'relative';
      section.style.minHeight = '200vh';
      hero.after(section);
      section.scrollIntoView();
    });

    const nav = page.getByTestId(TEST_IDS.navBar).getByRole('navigation');
    await expect.poll(() => nav.evaluate(node => node.getBoundingClientRect().top)).toBe(topOffset);
    await nav.getByRole('link', { name: 'Тарифы' }).click();
    await expect(page).toHaveURL(/#pricing$/);
  });

  test('fills both frame shapes with the landscape poster', async ({ page, gotoStory, setStoryArgs }) => {
    await gotoStory(buildStoryOptions());
    const media = page.getByTestId(TEST_IDS.media);
    await expect(media).toHaveCSS('object-fit', 'cover');

    const src = await media.evaluate((image: HTMLImageElement) => image.src);
    await setStoryArgs({ media: { src, alt: 'Квадратный постер', aspectRatio: 'square' } });
    await expect(media).toHaveAccessibleName('Квадратный постер');
    await expect(media).toHaveCSS('object-fit', 'cover');
  });

  test('retains the selected aspect ratio when an illustration fails to load', async ({
    page,
    gotoStory,
    setStoryArgs,
  }) => {
    const missingImage = '/missing-hero-image.png';
    await page.route('**/missing-hero-image.png', route => route.fulfill({ status: 404 }));
    await gotoStory(buildStoryOptions());
    const media = page.getByTestId(TEST_IDS.media);
    await expect(media).toBeVisible();
    const box = await media.boundingBox();
    if (!box) throw new Error('Expected an image in the split Hero');

    await setStoryArgs({ media: { src: missingImage, alt: 'Схема платформы', aspectRatio: 'square' } });
    await expect(media).toHaveAccessibleName('Схема платформы');
    await expect(media).toHaveJSProperty('complete', true);
    await expect(media).toHaveJSProperty('naturalWidth', 0);
    const square = await media.boundingBox();
    if (!square) {
      throw new Error('Expected a square illustration after the image failed to load');
    }

    expect(square.width).toBeGreaterThan(0);
    expect(square.height).toBeCloseTo(square.width, 3);

    await setStoryArgs({ media: { src: missingImage, alt: 'Схема платформы', aspectRatio: '16/10' } });
    await expect.poll(() => media.boundingBox()).toEqual(box);
  });

  for (const [layoutType, width, inset, gap] of [
    ['desktop', 1440, 48, 32],
    ['desktopSmall', 1024, 48, 32],
    ['tablet', 768, 40, 24],
    ['mobile', 360, 16, 16],
  ] as const) {
    test(`закладка в верхней строке Hero на ${layoutType}`, async ({ page, gotoStory, setStoryArgs, waitForFonts }) => {
      await page.setViewportSize({ width, height: 900 });
      await gotoStory({ ...buildStoryOptions(), globals: { layoutType, language: 'ru-RU' } });
      const hero = page.getByTestId(TEST_IDS.root);
      const bookmark = hero.getByTestId(TEST_IDS.bookmark);

      await expect(bookmark).toHaveAccessibleName('Добавить в закладки');
      await expect(hero.getByRole('button', { name: 'Поделиться' })).toHaveCount(0);
      if (layoutType === 'tablet' || layoutType === 'mobile') {
        await expect(bookmark).toHaveAttribute('data-variant', 'icon-only');
      } else {
        await expect(bookmark).toHaveText('Добавить в закладки');
      }

      await waitForFonts();
      const section = await hero.boundingBox();
      const button = await bookmark.boundingBox();
      const tags = await hero.getByTestId(TEST_IDS.tags).boundingBox();
      if (!section || !button || !tags) {
        throw new Error('Не удалось измерить Hero, закладку и теги');
      }

      expect(section.x + section.width - button.x - button.width).toBeCloseTo(inset);
      expect(tags.y - button.y - button.height).toBeCloseTo(gap);

      await setStoryArgs({ layout: 'centered', showBreadcrumbs: false, saved: true });
      await expect(bookmark).toHaveAttribute('aria-pressed', 'true');
      await expect(bookmark).toHaveAccessibleName('В закладках');
      await expect(hero.getByTestId(TEST_IDS.breadcrumbs)).toHaveCount(0);
      await expect(hero.getByTestId(TEST_IDS.media)).toHaveCount(0);
    });
  }

  test('scales the split illustration and centers wide Hero content', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory({
      ...buildStoryOptions({ showNavBar: false }),
      globals: { layoutType: 'desktopSmall', brand: 'siteGreen', density: 'comfort' },
    });
    await waitForFonts();
    const hero = page.getByTestId(TEST_IDS.root);
    for (const [width, imageWidth, inset] of [
      [1024, 393, 48],
      [1280, 506, 48],
      [1440, 576, 48],
      [1920, 576, 80],
      [2560, 576, 400],
    ]) {
      await hero.evaluate((section, width) => {
        section.style.width = `${width}px`;
      }, width);
      const [section, title, image] = await Promise.all([
        hero.boundingBox(),
        hero.getByRole('heading', { level: 1 }).boundingBox(),
        hero.getByTestId(TEST_IDS.media).boundingBox(),
      ]);

      if (!section || !title || !image) {
        throw new Error(`Expected the split Hero to render at ${width}px`);
      }

      expect(image.width).toBeCloseTo(imageWidth, 0);
      expect(image.height).toBeCloseTo(image.width / 1.6, 1);
      expect(title.x - section.x).toBeCloseTo(inset);
      expect(section.x + section.width - image.x - image.width).toBeCloseTo(inset);
    }
  });

  test('uses the selected layout at each device width', async ({ page, gotoStory }) => {
    await gotoStory(buildStoryOptions(undefined, STORIES.visualMatrix));

    for (const [device, width, navWidth] of [
      ['desktop', 1440, 1344],
      ['tablet', 768, 688],
      ['mobile', 360, 328],
    ] as const) {
      const split = page.locator(`section[data-layout="split"][data-layout-type="${device}"]`);
      const centered = page.locator(`section[data-layout="centered"][data-layout-type="${device}"]`);
      await expect(split).toHaveCSS('width', `${width}px`);
      await expect(centered).toHaveCSS('width', `${width}px`);
      await expect(split.getByRole('navigation', { name: 'Разделы продукта' })).toHaveCSS('width', `${navWidth}px`);
      await expect(centered.getByRole('heading', { level: 1 })).toHaveCSS('text-align', 'center');
      await expect(centered.getByTestId(TEST_IDS.media)).toHaveCount(0);

      const image = split.getByTestId(TEST_IDS.media);
      const primary = split.getByTestId(TEST_IDS.primaryAction);
      const secondary = split.getByTestId(TEST_IDS.secondaryAction);
      const [imageBox, primaryBox, secondaryBox] = await Promise.all([
        image.boundingBox(),
        primary.boundingBox(),
        secondary.boundingBox(),
      ]);

      if (!imageBox || !primaryBox || !secondaryBox) {
        throw new Error(`Expected media and both actions in the ${device} split Hero`);
      }
      if (device === 'desktop') {
        expect(imageBox.x).toBeGreaterThanOrEqual(secondaryBox.x + secondaryBox.width);
      } else {
        expect(imageBox.y).toBeGreaterThanOrEqual(secondaryBox.y + secondaryBox.height);
        expect(primaryBox.width).toBeCloseTo(imageBox.width);
        expect(secondaryBox.width).toBeCloseTo(imageBox.width);
      }
    }
  });
});
