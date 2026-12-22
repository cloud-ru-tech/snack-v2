import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

for (const [width, layoutType, imageWidth, imageHeight] of [
  [1440, 'desktop', 784, 480],
  [768, 'tablet', 434, 262],
  [360, 'mobile', 328, 200],
] as const) {
  test(`SectionPartners at ${width}px lays out the case, logos and catalog link`, async ({
    page,
    gotoStory,
    getByTestId,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    const options = buildStoryOptions({ autoPlayInterval: 0 });
    await gotoStory({
      ...options,
      globals: { ...options.globals, layoutType, density: layoutType === 'tablet' ? 'compact' : 'comfort' },
    });
    // Размер фрейма Figma относится к секции внутри StoryWrapper с собственными внешними отступами.
    const section = getByTestId(TEST_IDS.root);
    const gutter = await section.evaluate(element => innerWidth - element.getBoundingClientRect().width);
    await page.setViewportSize({ width: width + gutter, height: 1000 });
    await expect(section).toHaveCSS('width', `${width}px`);
    const panel = getByTestId(TEST_IDS.panel);
    const quote = panel.locator('blockquote');
    const highlight = quote.locator('mark');
    await expect(highlight).toHaveText('выдерживает 150 000 пользователей в день');
    await expect(highlight).toHaveCSS('color', 'rgb(38, 208, 124)');
    await expect(highlight).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(quote).toHaveCSS('color', 'rgb(255, 255, 255)');
    const logos = getByTestId(TEST_IDS.logos);
    const frame = getByTestId(TEST_IDS.imageFrame);
    const image = getByTestId(TEST_IDS.image);
    const positions = await Promise.all([
      quote.boundingBox(),
      frame.boundingBox(),
      image.boundingBox(),
      logos.getByRole('button').first().boundingBox(),
      logos.getByRole('button').nth(3).boundingBox(),
      getByTestId(TEST_IDS.allCases).boundingBox(),
    ]);
    const [quoteBox, frameBox, photo, first, fourth, link] = positions;
    if (!quoteBox || !frameBox || !photo || !first || !fourth || !link) {
      throw new Error('SectionPartners is missing case content');
    }
    expect(frameBox.width).toBeCloseTo(imageWidth, 0);
    expect(frameBox.height).toBeCloseTo(imageHeight, 0);
    expect(photo.height).toBeCloseTo(frameBox.height, 0);
    expect(photo.x).toBeGreaterThanOrEqual(frameBox.x);
    expect(photo.x + photo.width).toBeLessThanOrEqual(frameBox.x + frameBox.width);
    expect(photo.x + photo.width / 2).toBeCloseTo(frameBox.x + frameBox.width / 2, 0);
    expect(first.height).toBe(width === 1440 ? 104 : 64);
    if (width === 360) {
      expect(frameBox.y + frameBox.height).toBeLessThanOrEqual(quoteBox.y);
      expect(fourth.y - first.y).toBe(68);
      expect(fourth.width).toBeGreaterThan(first.width);
    } else {
      expect(quoteBox.x + quoteBox.width).toBeLessThanOrEqual(frameBox.x);
      expect(fourth.y).toBe(first.y);
    }
    if (width === 1440) {
      expect(link.y).toBe(first.y);
      expect(link.width).toBeCloseTo(236, 0);
      expect(link.height).toBe(first.height);
      const title = await getByTestId(TEST_IDS.allCases).getByText('99 кейсов').boundingBox();
      if (!title) throw new Error('SectionPartners is missing the catalog link title');
      expect(title.x - link.x).toBeCloseTo(24, 0);
      expect(link.y + link.height - title.y - title.height).toBeCloseTo(24, 0);
      expect(link.x + link.width - title.x - title.width).toBeCloseTo(56, 0);
    } else {
      expect(link.y).toBeGreaterThanOrEqual(fourth.y + fourth.height);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('a long tablet quote stays within six lines and its image stays within the grid track', async ({
  page,
  gotoStory,
  getByTestId,
  setStoryArgs,
}) => {
  await page.setViewportSize({ width: 800, height: 1000 });
  const options = buildStoryOptions({ autoPlayInterval: 0 });
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'tablet', density: 'compact' } });
  const section = getByTestId(TEST_IDS.root);
  const gutter = await section.evaluate(element => innerWidth - element.getBoundingClientRect().width);
  await page.setViewportSize({ width: 768 + gutter, height: 1000 });
  const panel = getByTestId(TEST_IDS.panel);
  const image = getByTestId(TEST_IDS.image);
  const frame = getByTestId(TEST_IDS.imageFrame);
  const src = await image.getAttribute('src');
  if (!src) throw new Error('Missing case image');
  const quote =
    'Мы перенесли сервисы в облако и упростили работу команд. Теперь инженеры разворачивают окружения самостоятельно, а после запуска видят затраты на одном экране. Это помогает нам быстрее проверять гипотезы и выпускать новые функции без ожидания согласований.';
  await setStoryArgs({
    items: [
      {
        value: 'sever',
        logo: { src, alt: 'Север' },
        image: { src, alt: '' },
        quote,
        caseLink: { href: '#case-sever' },
      },
    ],
  });
  const text = panel.locator('blockquote');
  await expect(text).toHaveText(quote);
  // Увеличенный межстрочный интервал делает карточку выше исходной иллюстрации.
  await text.evaluate(element => {
    element.style.lineHeight = '48px';
  });
  await expect(text).toHaveCSS('height', '288px');
  expect(await text.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
  await expect(frame).toHaveCSS('width', '434px');
  const frameBox = await frame.boundingBox();
  const photo = await image.boundingBox();
  if (!frameBox || !photo) throw new Error('SectionPartners is missing case image');
  expect(frameBox.height).toBeGreaterThan(262);
  expect(photo.height).toBeCloseTo(frameBox.height, 0);
  expect(photo.width).toBeLessThanOrEqual(frameBox.width);
  expect(photo.x).toBeGreaterThanOrEqual(frameBox.x);
  expect(photo.x + photo.width).toBeLessThanOrEqual(frameBox.x + frameBox.width);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('logos show their colors on selection, hover and keyboard focus', async ({ page, gotoStory, getByTestId }) => {
  await gotoStory(buildStoryOptions({ autoPlayInterval: 0 }));
  const logos = getByTestId(TEST_IDS.logos);
  const first = logos.getByRole('button', { name: 'Север' });
  const second = logos.getByRole('button', { name: 'Орбита' });
  const logo = second.getByRole('img');
  await expect(first.getByRole('img')).toHaveCSS('filter', 'none');
  await expect(logo).toHaveCSS('filter', 'grayscale(1)');
  await second.hover();
  await expect(logo).toHaveCSS('filter', 'none');
  await page.mouse.move(0, 0);
  await expect(logo).toHaveCSS('filter', 'grayscale(1)');
  await first.focus();
  await first.press('Tab');
  await expect(second).toBeFocused();
  await expect(second).toHaveAttribute('aria-pressed', 'false');
  await expect(logo).toHaveCSS('filter', 'none');
});

test('cases resume only after both hover and keyboard focus leave the section', async ({
  page,
  gotoStory,
  getByTestId,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.mouse.move(0, 0);
  await gotoStory(buildStoryOptions({ defaultValue: 'liniya' }));
  const logos = getByTestId(TEST_IDS.logos);
  const progress = logos.locator('[data-animate]');
  const first = logos.getByRole('button', { name: 'Север' });
  const second = logos.getByRole('button', { name: 'Орбита' });

  await expect(getByTestId(TEST_IDS.rotation)).toHaveCount(0);
  await expect(progress).toHaveCSS('animation-duration', '6s');
  await expect(logos.getByRole('button', { name: 'Линия' })).toHaveAttribute('aria-pressed', 'true');
  await progress.evaluate(element => element.getAnimations()[0].finish());
  await expect(first).toHaveAttribute('aria-pressed', 'true');

  await first.hover();
  await expect(progress).toHaveCSS('animation-play-state', 'paused');
  await getByTestId(TEST_IDS.caseLink).press('Tab');
  await expect(first).toBeFocused();
  await page.mouse.move(0, 0);
  await expect(progress).toHaveCSS('animation-play-state', 'paused');
  await page.keyboard.press('Tab');
  await expect(second).toBeFocused();
  await expect(progress).toHaveCSS('animation-play-state', 'paused');

  await getByTestId(TEST_IDS.allCases).press('Tab');
  await expect(progress).toHaveCSS('animation-play-state', 'running');
  await progress.evaluate(element => element.getAnimations()[0].finish());
  await expect(second).toHaveAttribute('aria-pressed', 'true');
  await expect(second).not.toBeFocused();
});

test('reduced motion leaves the selected case available for manual switching', async ({
  page,
  gotoStory,
  getByTestId,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const options = buildStoryOptions();
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
  const logos = getByTestId(TEST_IDS.logos);
  const quote = getByTestId(TEST_IDS.panel).locator('blockquote');
  await expect(quote).toHaveAttribute('aria-live', 'polite');
  await expect(logos.locator('[data-animate]')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Приостановить смену кейсов' })).toHaveCount(0);
  await logos.getByRole('button', { name: 'Орбита' }).click();
  await expect(getByTestId(TEST_IDS.panel).getByRole('link', { name: 'Смотреть кейс' })).toHaveAttribute(
    'href',
    '#case-orbita',
  );
  await expect(quote).toHaveAttribute('aria-live', 'polite');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(quote).toHaveAttribute('aria-live', 'off');
  await expect(logos.locator('[data-animate]')).toHaveCount(1);
});
