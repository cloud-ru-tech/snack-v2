import { expect, test } from '#playwright-tooling/fixtures';

import { BENEFITS_PROMO_TEST_IDS as TEST_IDS } from '../../src/components/SectionCardsBenefitsPromo/constants';
import { TEST_IDS as SECTION_TEST_IDS } from '../../src/constants';
import { buildStoryOptions } from './helpers';

for (const { layoutType, width, height, cardHeight, iconSize } of [
  { layoutType: 'desktop', width: 1440, height: 958, cardHeight: 312, iconSize: '40px' },
  { layoutType: 'tablet', width: 768, height: 710, cardHeight: 240, iconSize: '32px' },
  { layoutType: 'mobile', width: 360, height: 1426, cardHeight: 200, iconSize: '32px' },
]) {
  test(`SectionCardsBenefitsPromo — ${layoutType} matches Figma`, async ({ page, gotoStory, waitForFonts }) => {
    await page.setViewportSize({ width: width + 32, height: 1600 });
    const options = buildStoryOptions('with-more-button');

    await gotoStory({ ...options, globals: { ...options.globals, layoutType } });
    await waitForFonts();
    const root = page.getByTestId(TEST_IDS.root);
    const cards = root.getByTestId(TEST_IDS.card);

    await expect(cards).toHaveCount(6);
    expect((await root.boundingBox())?.width).toBe(width);
    expect((await root.boundingBox())?.height).toBe(height);
    expect((await cards.first().boundingBox())?.height).toBe(cardHeight);
    await expect(root.getByTestId(TEST_IDS.icon).first()).toHaveCSS('width', iconSize);

    const first = await cards.nth(0).boundingBox();
    const second = await cards.nth(1).boundingBox();

    if (layoutType === 'mobile') {
      expect(second?.y).toBe((first?.y ?? 0) + cardHeight + 2);
    } else {
      expect(second?.y).toBe(first?.y);
      expect(second?.x).toBeCloseTo((first?.x ?? 0) + (first?.width ?? 0) + 2, 1);
    }

    expect(await root.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    if (layoutType !== 'desktop') {
      await expect(cards.first().getByTestId(TEST_IDS.description)).toBeVisible();
    }
  });
}

test('SectionCardsBenefitsPromo — hover and keyboard focus reveal the desktop description', async ({
  page,
  gotoStory,
}) => {
  await gotoStory(buildStoryOptions('legacy-props'));
  const card = page.getByTestId(TEST_IDS.card).first();
  const reveal = card.getByTestId(TEST_IDS.descriptionReveal);
  const pattern = card.getByTestId(TEST_IDS.background);

  await expect(reveal).toHaveCSS('opacity', '0');
  await expect(card.getByTestId(TEST_IDS.cardLink)).toHaveAccessibleDescription(
    'Возьмет на себя часть задач и упростит вашу работу в облаке',
  );
  await expect(pattern).toHaveCSS('opacity', '0');
  await card.hover();
  await expect(reveal).toHaveCSS('opacity', '1');
  await expect(pattern).toHaveCSS('opacity', '1');
  await expect(card.getByTestId(TEST_IDS.cardTitle)).toHaveCSS('color', 'rgb(38, 208, 124)');
  await page.mouse.move(0, 0);
  await expect(reveal).toHaveCSS('opacity', '0');

  const initialShift = await card.getByRole('link').evaluate(link => {
    const top = link.getBoundingClientRect().top;
    link.focus({ preventScroll: true });

    return link.getBoundingClientRect().top - top;
  });

  expect(initialShift).toBe(0);
  await expect(reveal).toHaveCSS('opacity', '1');
  await expect(card).toHaveCSS('outline-style', 'solid');
  await expect(card).toHaveCSS('outline-color', 'rgb(38, 208, 124)');
});

test('SectionCardsBenefitsPromo — rich description links remain separate from the card link', async ({
  page,
  gotoStory,
}) => {
  await gotoStory(buildStoryOptions('legacy-props'));
  const card = page.getByTestId(TEST_IDS.card).nth(3);

  await card.hover();
  await expect(card.getByTestId(TEST_IDS.background)).toHaveCSS('opacity', '1');
  await expect(card.getByRole('link', { name: 'Техническая поддержка 24/7' })).toHaveAttribute('href', '#support');
  await expect(card.getByRole('link', { name: '8 800 444-24-99' })).toHaveAttribute('href', 'tel:88004442499');
  await expect(card.getByRole('link', { name: 'почте' })).toHaveAttribute('href', 'mailto:support@cloud.ru');
  expect(await card.locator('a a').count()).toBe(0);

  const phone = await card.getByRole('link', { name: '8 800 444-24-99' }).boundingBox();
  const phoneHref = await page.evaluate(
    ({ x, y }) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href'),
    { x: (phone?.x ?? 0) + 2, y: (phone?.y ?? 0) + 2 },
  );
  expect(phoneHref).toBe('tel:88004442499');

  const firstCard = page.getByTestId(TEST_IDS.card).first();
  await firstCard.hover();
  await expect(firstCard.getByTestId(TEST_IDS.background)).toHaveCSS('opacity', '1');
  const description = await firstCard.getByTestId(TEST_IDS.description).boundingBox();
  const cardHref = await page.evaluate(
    ({ x, y }) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href'),
    { x: (description?.x ?? 0) + 2, y: (description?.y ?? 0) + 2 },
  );
  expect(cardHref).toBe('#ai-assistant');
});

test('SectionCardsBenefitsPromo — disabled card exposes the description and skips its links', async ({
  page,
  gotoStory,
}) => {
  const options = buildStoryOptions('disabled');
  await gotoStory({ ...options, name: `${options.name}-card` });
  const card = page.getByTestId(TEST_IDS.card);

  await card.hover();
  await expect(card).toHaveAttribute('aria-disabled', 'true');
  await expect(card).toHaveAccessibleDescription('Подробнее в документации');
  await expect(card.getByRole('link')).toHaveCount(0);
  await page.keyboard.press('Tab');
  expect(await card.evaluate(el => el.contains(document.activeElement))).toBe(false);
  await expect(card.getByTestId(TEST_IDS.background)).toHaveCSS('opacity', '0');
});

for (const layoutType of ['tablet', 'mobile']) {
  test(`SectionCardsBenefitsPromo — ${layoutType} hover preserves the visible description`, async ({
    page,
    gotoStory,
  }) => {
    const options = buildStoryOptions();
    await gotoStory({ ...options, globals: { ...options.globals, layoutType } });
    const card = page.getByTestId(TEST_IDS.card).first();

    await expect(card.getByTestId(TEST_IDS.description)).toBeVisible();
    await card.hover();
    await expect(card.getByTestId(TEST_IDS.background)).toHaveCSS('opacity', '1');
    await expect(card.getByTestId(TEST_IDS.cardTitle)).toHaveCSS('color', 'rgb(38, 208, 124)');
    await expect(card.getByTestId(TEST_IDS.description)).toBeVisible();
    await page.mouse.down();
    expect(await card.evaluate(el => getComputedStyle(el).getPropertyValue('--benefit-state-color').trim())).not.toBe(
      '',
    );
    await page.mouse.up();
  });
}

test('SectionCardsBenefitsPromo — only the outer background follows the page theme', async ({ page, gotoStory }) => {
  for (const [theme, outerColor] of [
    ['light', 'rgb(238, 239, 243)'],
    ['dark', 'rgb(19, 19, 19)'],
  ]) {
    const options = buildStoryOptions();
    await gotoStory({ ...options, globals: { ...options.globals, theme } });
    const root = page.getByTestId(TEST_IDS.root);
    const layers = root.locator('[data-acrylic-appearance="neutral"] > span');
    await expect(layers.first()).toHaveCSS('background-color', outerColor);
    await expect(layers.nth(1)).toHaveCSS('background-color', 'rgb(19, 19, 19)');
    await expect(root.locator('h2')).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(root.getByTestId(TEST_IDS.cardTitle).first()).toHaveCSS('color', 'rgb(255, 255, 255)');
  }
});

test('SectionCardsBenefitsPromo — static descriptions are visible without adding Tab stops', async ({
  page,
  gotoStory,
}) => {
  await page.setViewportSize({ width: 1056, height: 1000 });
  const options = buildStoryOptions('with-more-button');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'desktopSmall' } });
  const cards = page.getByTestId(TEST_IDS.card);
  await expect(cards).toHaveCount(6);
  for (const card of await cards.all()) {
    await expect(card.getByTestId(TEST_IDS.descriptionReveal)).toHaveCSS('opacity', '1');
    const scroll = card.getByTestId(TEST_IDS.descriptionScroll);
    expect(await scroll.evaluate(el => el.clientHeight > 0 && el.scrollHeight <= el.clientHeight)).toBe(true);
  }

  await page.getByRole('heading', { level: 2 }).click();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('benefits-more')).toBeFocused();
  expect(await cards.first().ariaSnapshot()).toContain('Описание преимущества для примера длины строки');
});

test('SectionCardsBenefitsPromo — the desktop section heading wraps at 840 pixels', async ({
  page,
  gotoStory,
  waitForFonts,
}) => {
  await page.setViewportSize({ width: 1472, height: 1000 });
  const options = buildStoryOptions('legacy-props');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'desktop' } });
  await waitForFonts();

  const title = page.getByTestId(SECTION_TEST_IDS.sectionTitle);
  await expect(title).toHaveCSS('width', '1344px');
  const heading = title.getByRole('heading', { name: 'Делаем доступ к облакам и AI простым и удобным' });
  await expect(heading).toHaveCSS('width', '840px');
  await expect(heading).toHaveCSS('line-height', '60px');
  await expect(heading).toHaveCSS('height', '120px');
});

test('SectionCardsBenefitsPromo — a long desktop heading fits and leaves room for the description', async ({
  page,
  gotoStory,
  setStoryArgs,
}) => {
  const title = 'Подготовка инфраструктуры и подключение облачных сервисов для распределённых команд '.repeat(3).trim();
  const options = buildStoryOptions();
  await page.setViewportSize({ width: 1056, height: 1000 });
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'desktopSmall' } });
  await setStoryArgs({ items: [{ icon: 'SquareDiagramSVG', title, description: 'Подробные условия подключения' }] });
  const card = page.getByTestId(TEST_IDS.card);
  const heading = card.getByRole('heading', { name: title });

  await expect(heading).toBeVisible();
  await card.hover();
  await expect(card.getByTestId(TEST_IDS.descriptionReveal)).toHaveCSS('opacity', '1');
  expect(await card.evaluate(el => el.clientHeight)).toBeGreaterThan(312);
  expect(await card.evaluate(el => el.scrollHeight <= el.clientHeight)).toBe(true);
  expect(await card.getByTestId(TEST_IDS.descriptionScroll).evaluate(el => el.clientHeight)).toBeGreaterThan(0);
});

for (const { layoutType, width } of [
  { layoutType: 'desktop', width: 1440 },
  { layoutType: 'desktopSmall', width: 1024 },
]) {
  test(`SectionCardsBenefitsPromo — ${layoutType} hover preserves card and section height`, async ({
    page,
    gotoStory,
    waitForFonts,
  }) => {
    await page.setViewportSize({ width: width + 32, height: 1600 });
    for (const story of ['legacy-props', 'long-content']) {
      const options = buildStoryOptions(story);
      await gotoStory({ ...options, globals: { ...options.globals, layoutType } });
      await waitForFonts();
      const root = page.getByTestId(TEST_IDS.root);
      const initialSection = await root.boundingBox();
      const cards = root.getByTestId(TEST_IDS.card);

      for (const card of await cards.all()) {
        expect((await card.boundingBox())?.height).toBe(312);
        await card.hover();
        await expect(card.getByTestId(TEST_IDS.descriptionReveal)).toHaveCSS('opacity', '1');
        expect((await card.boundingBox())?.height).toBe(312);
        expect((await root.boundingBox())?.height).toBe(initialSection?.height);
        expect(await card.evaluate(el => el.scrollHeight <= el.clientHeight)).toBe(true);
        await expect(card.getByTestId(TEST_IDS.description)).toHaveCSS('font-size', '16px');
        await expect(card.getByTestId(TEST_IDS.description)).toHaveCSS('line-height', '24px');
        await page.mouse.move(0, 0);
      }
    }
  });
}

test('SectionCardsBenefitsPromo — a long description scrolls without losing its card link', async ({
  page,
  gotoStory,
}) => {
  await page.setViewportSize({ width: 1056, height: 1000 });
  const options = buildStoryOptions('long-content');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'desktopSmall' } });
  const card = page.getByTestId(TEST_IDS.card).first();
  const scroll = card.getByTestId(TEST_IDS.descriptionScroll);

  await card.hover();
  await expect(card.getByTestId(TEST_IDS.descriptionReveal)).toHaveCSS('opacity', '1');
  await scroll.hover();
  await page.mouse.wheel(0, 96);
  await expect.poll(() => scroll.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  const box = await scroll.boundingBox();
  const href = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href'), {
    x: (box?.x ?? 0) + 2,
    y: (box?.y ?? 0) + 2,
  });
  expect(href).toBe('#benefit');
  expect((await card.boundingBox())?.height).toBe(312);
});

test('SectionCardsBenefitsPromo — density follows the Storybook toolbar setting', async ({ page, gotoStory }) => {
  const fontSizes: string[] = [];
  for (const density of ['comfort', 'compact']) {
    const options = buildStoryOptions();
    await gotoStory({ ...options, globals: { ...options.globals, density } });
    fontSizes.push(
      await page
        .getByTestId(TEST_IDS.description)
        .first()
        .evaluate(el => getComputedStyle(el).fontSize),
    );
  }
  expect(fontSizes[0]).not.toBe(fontSizes[1]);
});

test('SectionCardsBenefitsPromo — long mobile content does not overflow or get clipped', async ({
  page,
  gotoStory,
}) => {
  await page.setViewportSize({ width: 352, height: 1000 });
  const options = buildStoryOptions('long-content');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
  const root = page.getByTestId(TEST_IDS.root);

  expect(await root.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  expect(
    await root
      .getByTestId(TEST_IDS.card)
      .first()
      .evaluate(el => el.scrollHeight <= el.clientHeight),
  ).toBe(true);
  await expect(root.getByTestId(TEST_IDS.description).first()).toBeVisible();
});
