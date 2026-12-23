import { expect, Locator, test } from '#playwright-tooling/fixtures';
import { waitForImages } from '#playwright-tooling/utils';

import { TEST_IDS } from '../../src/components/HeroMain/constants';
import { buildStoryOptions } from './helpers';

async function visibleBounds(locator: Locator) {
  const bounds = await locator.boundingBox();
  if (!bounds) {
    throw new Error('Expected a visible element');
  }
  return bounds;
}

const DESKTOP_TYPE = { title: [56, 64], subtitle: [28, 36] };

for (const { layoutType, width, height, cards, cardWidth, typography, art } of [
  {
    layoutType: 'desktop',
    width: 1440,
    height: 700,
    cards: 2,
    cardWidth: 626,
    typography: DESKTOP_TYPE,
    art: { width: 1458.491, top: -305.677, left: -9.246 },
  },
  {
    layoutType: 'desktopSmall',
    width: 1024,
    height: 700,
    cards: 1,
    cardWidth: 840,
    typography: DESKTOP_TYPE,
    art: { width: 1458.491, top: -305.677, left: -217.246 },
  },
  {
    layoutType: 'tablet',
    width: 768,
    height: 800,
    cards: 1,
    cardWidth: 720,
    typography: { title: [48, 60], subtitle: [24, 32] },
    art: { width: 1183.567, top: -186.047, left: -207.784 },
  },
  {
    layoutType: 'mobile',
    width: 360,
    height: 560,
    cards: 1,
    cardWidth: 328,
    typography: { title: [32, 40], subtitle: [20, 28] },
    art: { width: 507.295, top: -119.66, left: -67.648 },
  },
]) {
  test(`HeroMain — ${layoutType} matches Figma geometry`, async ({ page, gotoStory, waitForFonts }) => {
    const peek = layoutType === 'desktop' || layoutType === 'desktopSmall' ? 48 : 16;
    await page.setViewportSize({ width: width + 32, height: height + peek });
    const options = buildStoryOptions('figma-layout');
    await gotoStory({ ...options, globals: { ...options.globals, layoutType }, props: { autoSwipe: 0 } });
    await waitForFonts();
    await waitForImages(page);
    const root = page.getByTestId(TEST_IDS.root);
    const visibleCards = root
      .locator(`[data-test-id="${TEST_IDS.page}"]:not([aria-hidden])`)
      .getByTestId(TEST_IDS.promo);

    expect((await root.boundingBox())?.width).toBe(width);
    expect((await root.boundingBox())?.height).toBe(height);
    const background = await visibleBounds(root.getByTestId(TEST_IDS.background));
    const rootBox = await visibleBounds(root);
    expect(background.width).toBeCloseTo(art.width, 1);
    expect(background.y - rootBox.y).toBeCloseTo(art.top, 1);
    expect(background.x - rootBox.x).toBeCloseTo(art.left, 1);
    await expect(visibleCards).toHaveCount(cards);
    const card = await visibleBounds(visibleCards.first());
    expect(card.width).toBe(cardWidth);

    for (const slot of ['title', 'subtitle'] as const) {
      const text = root.getByTestId(TEST_IDS[slot]);
      const [fontSize, lineHeight] = typography[slot];

      await expect(text).toHaveCSS('font-family', /SB Sans Display/);
      await expect(text).toHaveCSS('font-weight', '400');
      await expect(text).toHaveCSS('font-size', `${fontSize}px`);
      await expect(text).toHaveCSS('line-height', `${lineHeight}px`);
      await expect(text).toHaveCSS('letter-spacing', '-0.5px');
      await expect(text).toHaveCSS('height', `${lineHeight * (slot === 'title' ? 2 : 1)}px`);
    }

    expect(await root.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    const image = visibleCards.first().getByTestId(TEST_IDS.promoImage);
    await expect(image).toHaveCSS('object-fit', 'cover');
    await expect(image).toHaveCSS('width', layoutType === 'mobile' ? '112px' : '224px');
    await expect(image).toHaveCSS('height', layoutType === 'mobile' ? '77px' : '154px');

    const promoDescription = visibleCards.first().getByTestId(TEST_IDS.promoDescription);
    await expect(promoDescription).toHaveCSS('font-family', /SB Sans Text/);
    await expect(promoDescription).toHaveCSS('font-weight', '300');
    await expect(promoDescription).toHaveCSS('font-size', layoutType === 'mobile' ? '14px' : '16px');
    await expect(promoDescription).toHaveCSS('line-height', layoutType === 'mobile' ? '20px' : '24px');
    await expect(promoDescription).toHaveCSS('letter-spacing', '0.1px');

    const more = visibleCards.first().getByTestId(TEST_IDS.promoMore);
    if (layoutType === 'mobile') {
      expect(card.height).toBe(189);
      await expect(more).toHaveCount(0);
      const picture = await visibleBounds(image);
      const title = await visibleBounds(visibleCards.first().getByTestId(TEST_IDS.promoTitle));
      const description = await visibleBounds(promoDescription);
      expect(title.y - (picture.y + picture.height)).toBe(12);
      expect(picture.x).toBe(title.x);
      expect(title.x).toBe(card.x + 16);
      expect(title.width).toBe(card.width - 32);
      expect(description.width).toBe(title.width);
      const heights = await root
        .getByTestId(TEST_IDS.promo)
        .evaluateAll(els => els.map(el => el.getBoundingClientRect().height));
      expect(new Set(heights)).toEqual(new Set([card.height]));
      const pagination = await visibleBounds(root.getByTestId(TEST_IDS.pagination));
      expect(pagination.y - card.y - card.height).toBe(16);
    } else {
      expect(card.height).toBe(186);
      await expect(more).toHaveText('Подробнее');
      await expect(more.getByTestId('icon-chevron-right')).toBeVisible();
      await expect(visibleCards.first().locator('a, button, [role="button"]')).toHaveCount(0);
      const label = await visibleBounds(more);
      expect(label.height).toBe(40);
      expect(card.y + card.height - label.y - label.height).toBe(16);
    }
    if (layoutType === 'desktop' || layoutType === 'desktopSmall') {
      await expect(root.getByTestId(TEST_IDS.pagination).getByRole('button')).toHaveCount(4 / cards);
      for (const id of [TEST_IDS.previous, TEST_IDS.next]) {
        const arrow = root.getByTestId(id);
        await expect(arrow).toHaveCSS('background-color', 'rgb(30, 30, 30)');
        await expect(arrow).toHaveCSS('height', `${card.height}px`);
      }
    } else {
      await expect(root.getByTestId(TEST_IDS.previous)).toHaveCount(0);
    }
  });
}

test('HeroMain keeps both promo actions at the bottom when Button styles load last', async ({ page, gotoStory }) => {
  await page.setViewportSize({ width: 1472, height: 900 });
  await gotoStory({ ...buildStoryOptions(), props: { autoSwipe: 0 } });
  await page.addStyleTag({ content: '[data-view="function"] { margin: 0; }' });
  await page.getByTestId(TEST_IDS.next).click();

  for (const name of ['Облачные сервисы', 'Вычислительные ресурсы']) {
    const promo = page.getByRole('link', { name });
    await expect(promo).toBeVisible();
    const card = await visibleBounds(promo);
    const more = await visibleBounds(promo.getByTestId(TEST_IDS.promoMore));
    expect(card.y + card.height - more.y - more.height).toBe(16);
  }
});

test('HeroMain accounts for viewport and the external header height', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions('figma-layout'));
  const hero = page.getByTestId(TEST_IDS.root);
  await page.evaluate(() => document.documentElement.style.setProperty('--hero-header-height', '64px'));
  for (const [width, viewportHeight, heroHeight] of [
    [1366, 650, 538],
    [1536, 760, 648],
    [1920, 960, 700],
    [1440, 982, 700],
  ]) {
    await page.setViewportSize({ width, height: viewportHeight });
    await expect(hero).toHaveCSS('height', `${heroHeight}px`);
  }
  await page.setViewportSize({ width: 1366, height: 650 });
  await page.evaluate(() => document.documentElement.style.setProperty('--hero-header-height', '80px'));
  await expect(hero).toHaveCSS('height', '522px');

  const options = buildStoryOptions('figma-layout');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'tablet' } });
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(hero).toHaveCSS('height', '800px');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
  await page.setViewportSize({ width: 360, height: 900 });
  await expect(hero).toHaveCSS('height', '600px');
});

for (const { layoutType, width, inset } of [
  { layoutType: 'desktopSmall', width: 1024, inset: 112 },
  { layoutType: 'desktop', width: 1366, inset: 112 },
  { layoutType: 'desktop', width: 1440, inset: 112 },
  { layoutType: 'desktop', width: 1920, inset: 352 },
  { layoutType: 'tablet', width: 768, inset: 40 },
  { layoutType: 'mobile', width: 360, inset: 16 },
]) {
  test(`HeroMain aligns the old ${layoutType} container with SectionBasic at ${width}px`, async ({
    page,
    gotoStory,
  }) => {
    const options = buildStoryOptions();

    await page.setViewportSize({ width: width + 32, height: 650 });
    await gotoStory({ ...options, globals: { ...options.globals, layoutType }, props: { container: 'old' } });

    const root = page.getByTestId(TEST_IDS.root);
    const left = await root.evaluate(el => el.getBoundingClientRect().left);
    const title = await root.getByTestId(TEST_IDS.title).boundingBox();
    const carousel = await root.getByTestId(TEST_IDS.carousel).boundingBox();

    await expect(root).toHaveCSS('width', `${width}px`);
    expect(title?.x).toBe(left + inset);
    expect(carousel?.x).toBe(title?.x);

    if (layoutType === 'desktop' && width === 1440) {
      const visibleCards = root
        .locator(`[data-test-id="${TEST_IDS.page}"]:not([aria-hidden])`)
        .getByTestId(TEST_IDS.promo);
      await expect(visibleCards).toHaveCount(1);
      await expect(visibleCards.first()).toHaveCSS('height', '186px');
    }
    expect(carousel?.width).toBe(width - 2 * inset);
  });
}

test('HeroMain positions the artwork on the wide desktop hero', async ({ page, gotoStory }) => {
  await page.setViewportSize({ width: 1952, height: 960 });
  await gotoStory(buildStoryOptions('figma-layout'));
  const root = page.getByTestId(TEST_IDS.root);
  await expect(root).toHaveCSS('width', '1920px');
  await expect(root).toHaveCSS('height', '700px');
  const image = root.getByTestId(TEST_IDS.background);
  const artHeight = (1458.491 * 2178) / 2917;
  expect(await image.evaluate(el => parseFloat(getComputedStyle(el).width))).toBeCloseTo(1458.491, 1);
  expect(await image.evaluate(el => parseFloat(getComputedStyle(el).height))).toBeCloseTo(artHeight, 1);
  const heroBox = await root.evaluate(el => {
    const { top, left, width, height } = el.getBoundingClientRect();
    return { top, left, width, height };
  });
  const imageBox = await image.evaluate(el => {
    const { top, left } = el.getBoundingClientRect();
    return { top, left };
  });
  expect(imageBox.top - heroBox.top).toBeCloseTo(heroBox.height / 2 - 111.22 - artHeight / 2, 1);
  expect(imageBox.left - heroBox.left).toBeCloseTo(heroBox.width / 2 - 1458.491 / 2, 1);
});

test('HeroMain keeps actions and facts visible when the promo changes', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions('with-actions-and-facts'));
  await page.getByTestId(TEST_IDS.next).click();
  await expect(page.getByRole('link', { name: 'Рассчитать стоимость' })).toHaveAttribute('href', '#calculator');
  await expect(page.getByText('Tier III')).toBeVisible();
});

test('HeroMain — arrows wrap pages and pagination changes the visible cards', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions());
  const pagination = page.getByTestId(TEST_IDS.pagination).getByRole('button');

  await page.getByTestId(TEST_IDS.previous).click();
  await expect(pagination.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId(TEST_IDS.next).click();
  await expect(pagination.first()).toHaveAttribute('aria-pressed', 'true');
  await pagination.nth(1).click();
  await expect(pagination.nth(1)).toHaveAttribute('aria-pressed', 'true');
  const visible = page.locator(`[data-test-id="${TEST_IDS.page}"]:not([aria-hidden])`);
  await expect(visible.getByRole('link', { name: 'Облачные сервисы' })).toBeVisible();
});

test('HeroMain — arrows show hover and focus states from Figma', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions());
  const arrow = page.getByTestId(TEST_IDS.next);

  await arrow.hover();
  await expect(arrow).toHaveCSS('background-color', 'rgb(37, 37, 37)');
  await expect(arrow.locator('svg')).toHaveCSS('color', 'rgb(38, 208, 124)');
  await page.mouse.move(0, 0);
  await arrow.focus();
  await expect(arrow).toHaveCSS('outline-style', 'solid');
  await expect(arrow).toHaveCSS('background-color', 'rgb(37, 37, 37)');
});

test('HeroMain keeps the focused promo visible when the page size changes', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions('controlled'));
  const root = page.getByTestId(TEST_IDS.root);
  const pagination = root.getByTestId(TEST_IDS.pagination).getByRole('button');

  for (const [name, layoutType, width, index] of [
    ['Облачные сервисы', 'mobile', 392, 2],
    ['Облачные сервисы', 'desktop', 1472, 1],
    ['Вычислительные ресурсы', 'mobile', 392, 3],
  ] as const) {
    const card = root.getByRole('link', { name });
    await card.focus();
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(layout => {
      const { __STORYBOOK_PREVIEW__: preview } = window as Window & {
        __STORYBOOK_PREVIEW__?: { channel: { emit(event: string, payload: unknown): void } };
      };
      if (!preview) {
        throw new Error('Storybook preview is unavailable');
      }
      preview.channel.emit('updateGlobals', { globals: { layoutType: layout } });
    }, layoutType);
    await expect(root).toHaveAttribute('data-layout-type', layoutType);
    await expect(pagination.nth(index)).toHaveAttribute('aria-pressed', 'true');
    await expect(card).toBeFocused();
  }
});

test('HeroMain — offscreen cards are hidden and excluded from keyboard navigation', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions());
  const hidden = page.locator(`[data-test-id="${TEST_IDS.page}"][aria-hidden="true"]`);

  await expect(hidden).toHaveCount(1);
  const card = hidden.getByTestId(TEST_IDS.promo).first();
  await card.evaluate(el => el.focus());
  await expect(card).not.toBeFocused();
});

test('HeroMain — disabled card stays outside keyboard navigation', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions('disabled-promo'));
  const card = page.getByTestId(TEST_IDS.promo);

  await expect(card).toHaveAttribute('aria-disabled', 'true');
  await expect(card).toHaveAttribute('tabindex', '-1');
  const before = page.url();
  const box = await card.boundingBox();
  await page.mouse.click((box?.x ?? 0) + 10, (box?.y ?? 0) + 10);
  expect(page.url()).toBe(before);
});

test('HeroMain — a single promo needs no controls', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions('single-promo'));

  await expect(page.getByTestId(TEST_IDS.promo)).toHaveCount(1);
  await expect(page.getByTestId(TEST_IDS.previous)).toHaveCount(0);
  await expect(page.getByTestId(TEST_IDS.pagination)).toHaveCount(0);
});

test('HeroMain — mobile supports pointer swipe', async ({ page, gotoStory }) => {
  await page.setViewportSize({ width: 392, height: 1000 });
  const options = buildStoryOptions('figma-layout');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
  const card = page.getByTestId(TEST_IDS.promo).first();
  const box = await card.boundingBox();

  await page.mouse.move((box?.x ?? 0) + 280, (box?.y ?? 0) + 100);
  await page.mouse.down();
  await page.mouse.move((box?.x ?? 0) + 30, (box?.y ?? 0) + 100, { steps: 12 });
  await page.mouse.up();
  await expect(page.getByTestId(TEST_IDS.pagination).getByRole('button').nth(1)).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('HeroMain — controlled page follows external state', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions('controlled'));

  await expect(page.getByTestId(TEST_IDS.pagination).getByRole('button').nth(1)).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('HeroMain — shortening the list clamps the selected page', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions('changing-promos'));
  await page.getByTestId(TEST_IDS.pagination).getByRole('button').last().click();
  await page.getByRole('button', { name: 'Оставить одно предложение' }).click();

  await expect(page.getByTestId(TEST_IDS.pagination)).toHaveCount(0);
  await expect(page.getByTestId(TEST_IDS.promo)).toHaveCount(1);
  await expect(page.getByTestId(TEST_IDS.promo)).toBeVisible();
  await page.getByTestId(TEST_IDS.promo).focus();
  await expect(page.getByTestId(TEST_IDS.promo)).toBeFocused();
});

test('HeroMain — optional autoplay pauses while the carousel is hovered', async ({ page, gotoStory }) => {
  await gotoStory({ ...buildStoryOptions('auto-swipe'), props: { autoSwipe: 0.2 } });
  const pagination = page.getByTestId(TEST_IDS.pagination);
  const initialPage = await pagination.locator('[aria-pressed="true"]').getAttribute('aria-label');

  await expect.poll(() => pagination.locator('[aria-pressed="true"]').getAttribute('aria-label')).not.toBe(initialPage);
  await page.getByTestId(TEST_IDS.carousel).hover();
  await expect(page.getByTestId('hero-main__slides')).toHaveAttribute('aria-live', 'polite');
  const pausedPage = await pagination.locator('[aria-pressed="true"]').getAttribute('aria-label');
  await page.waitForTimeout(500);
  expect(await pagination.locator('[aria-pressed="true"]').getAttribute('aria-label')).toBe(pausedPage);
});

test('HeroMain — long mobile content grows without overflow or clipped text', async ({ page, gotoStory }) => {
  await page.setViewportSize({ width: 392, height: 360 });
  const options = buildStoryOptions('long-content');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
  const root = page.getByTestId(TEST_IDS.root);
  const card = root.getByTestId(TEST_IDS.promo).first();

  expect((await root.boundingBox())?.width).toBe(360);
  for (const [id, limit] of [
    [TEST_IDS.promoTitle, 2],
    [TEST_IDS.promoDescription, 4],
  ] as const) {
    const copy = card.getByTestId(id);
    const { scrollHeight, clientHeight, lineHeight } = await copy.evaluate(el => ({
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
      lineHeight: parseFloat(getComputedStyle(el).lineHeight),
    }));
    expect(clientHeight).toBeGreaterThan(limit * lineHeight);
    expect(scrollHeight).toBe(clientHeight);
  }
  expect(await root.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  expect(await card.evaluate(el => el.scrollHeight <= el.clientHeight)).toBe(true);
  expect((await root.boundingBox())?.height).toBeGreaterThan(360);
});

test('HeroMain — dark scope is preserved on light and dark pages', async ({ page, gotoStory }) => {
  for (const theme of ['light', 'dark']) {
    const options = buildStoryOptions('without-background');
    await gotoStory({ ...options, globals: { ...options.globals, theme } });
    await expect(page.getByTestId(TEST_IDS.title)).toHaveCSS('color', 'rgb(255, 255, 255)');
    const background = await page.getByTestId(TEST_IDS.root).evaluate(element => {
      const context = document.createElement('canvas').getContext('2d');
      if (!context) {
        throw new Error('Canvas 2D is unavailable');
      }

      context.fillStyle = getComputedStyle(element).backgroundColor;
      context.fillRect(0, 0, 1, 1);

      return Array.from(context.getImageData(0, 0, 1, 1).data);
    });
    expect(background).toEqual([3, 3, 3, 255]);
  }
});
