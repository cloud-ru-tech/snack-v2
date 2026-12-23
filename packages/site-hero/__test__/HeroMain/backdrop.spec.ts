import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS } from '../../src/components/HeroMain/constants';
import { buildStoryOptions } from './helpers';

for (const { layoutType, width, fadeOffset } of [
  { layoutType: 'mobile' as const, width: 360, fadeOffset: 0 },
  { layoutType: 'tablet' as const, width: 1023, fadeOffset: 116 },
]) {
  test(`HeroMain keeps the ${layoutType} illustration anchored on resize`, async ({
    page,
    gotoStory,
    setStoryArgs,
    waitForFonts,
  }) => {
    const options = buildStoryOptions('figma-layout');
    await page.setViewportSize({ width: width + 32, height: 800 });
    await gotoStory({ ...options, globals: { ...options.globals, layoutType }, props: { container: 'old' } });
    await waitForFonts();
    const hero = page.getByTestId(TEST_IDS.root);
    await expect(hero.getByTestId(TEST_IDS.background)).toHaveAttribute('src', /background/);
    for (const height of [800, 640]) {
      await page.setViewportSize({ width: width + 32, height });
      const bounds = await hero.evaluate(el => {
        const { top, bottom, height: heroHeight } = el.getBoundingClientRect();
        return { top, bottom, height: heroHeight };
      });
      const backgroundBox = await hero.getByTestId(TEST_IDS.background).evaluate(el => {
        const { top, left, width, height } = el.getBoundingClientRect();
        return { top, left, width, height };
      });
      const extra = layoutType === 'mobile' ? Math.min(240, Math.max(0, bounds.height - 560)) : 0;
      const artWidth = layoutType === 'mobile' ? 507.295 + extra * 0.5 : 1183.567;
      const artTop =
        layoutType === 'mobile' ? -119.66 + extra * 0.6 : bounds.height / 2 - 144.22 - (artWidth * 2178) / 2917 / 2;
      const artLeft = layoutType === 'mobile' ? width / 2 + 6 - artWidth / 2 : width / 2 - artWidth / 2;

      expect(backgroundBox.top - bounds.top).toBeCloseTo(artTop, 1);
      expect(backgroundBox.left - (await hero.evaluate(el => el.getBoundingClientRect().left))).toBeCloseTo(artLeft, 1);
      expect(backgroundBox.width).toBeCloseTo(artWidth, 1);
      expect(backgroundBox.height).toBeCloseTo((artWidth * 2178) / 2917, 1);
      if (layoutType === 'tablet') {
        const titleTop = await hero.getByTestId(TEST_IDS.title).evaluate(el => el.getBoundingClientRect().top);
        const fade = await hero.locator(':scope > :last-child').evaluate(container => {
          const style = getComputedStyle(container, '::before');
          const top = container.getBoundingClientRect().top + parseFloat(style.top);
          return {
            top,
            bottom: top + parseFloat(style.height),
            width: parseFloat(style.width),
            image: style.backgroundImage,
          };
        });
        expect(fade.image).toContain('linear-gradient');
        expect(titleTop - fade.top).toBeCloseTo(fadeOffset, 1);
        expect(fade.bottom).toBeCloseTo(bounds.bottom, 1);
        expect(fade.width).toBe(width);
      } else {
        await expect(hero.locator(':scope > :last-child')).toHaveCSS('content', 'none', { pseudo: 'before' });
      }
    }

    if (layoutType === 'tablet') {
      const carousel = hero.getByTestId(TEST_IDS.carousel);
      await expect(carousel).toHaveCSS('width', '911px');
      const carouselLeft = await carousel.evaluate(el => el.getBoundingClientRect().left);
      const heroLeft = await hero.evaluate(el => el.getBoundingClientRect().left);
      expect(carouselLeft - heroLeft).toBe(56);
    }

    await setStoryArgs({ backgroundImage: '' });
    await expect(hero.getByTestId(TEST_IDS.background)).toHaveCount(0);
    await expect(hero.locator(':scope > :last-child')).toHaveCSS('content', 'none', { pseudo: 'before' });
  });
}

test('HeroMain positions the wide desktop backdrop and switches the gradient at the actual hero height', async ({
  page,
  gotoStory,
}) => {
  const options = buildStoryOptions('figma-layout');
  await page.setViewportSize({ width: 1398, height: 900 });
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'desktop' } });
  const hero = page.getByTestId(TEST_IDS.root);
  const background = hero.getByTestId(TEST_IDS.background);

  await expect(background).toHaveAttribute('src', /background/);
  await expect(hero.locator(':scope > :last-child')).toHaveCSS('content', 'none', { pseudo: 'before' });
  for (const height of [570, 680, 681, 700]) {
    await hero.evaluate(
      (el, headerHeight) => el.style.setProperty('--hero-header-height', `${headerHeight}px`),
      900 - 48 - height,
    );
    await expect(hero).toHaveCSS('height', `${height}px`);
    const imageBox = await background.evaluate(el => {
      const { top, left, width, height } = el.getBoundingClientRect();
      return { top, left, width, height };
    });
    const heroBox = await hero.evaluate(el => {
      const { top, left, width, height } = el.getBoundingClientRect();
      return { top, left, width, height };
    });
    const artHeight = (1458.491 * 2178) / 2917;
    expect(imageBox.top - heroBox.top).toBeCloseTo(heroBox.height / 2 - 111.22 - artHeight / 2, 1);
    expect(imageBox.left - heroBox.left).toBeCloseTo(heroBox.width / 2 - 1458.491 / 2, 1);
    expect(imageBox.width).toBeCloseTo(1458.491, 1);
    expect(imageBox.height).toBeCloseTo(artHeight, 1);
    await expect(hero.locator('[aria-hidden] > img + div')).toHaveCSS('display', 'block');
    await expect(hero.locator('[aria-hidden] > img + div')).toHaveCSS(
      'mask-image',
      height <= 680 ? 'none' : /linear-gradient/,
    );
  }

  await page.setViewportSize({ width: 1472, height: 728 });
  await hero.evaluate(el => el.style.setProperty('--hero-header-height', '0px'));
  await expect(hero).toHaveCSS('width', '1440px');
  await expect(hero).toHaveCSS('height', '680px');
  await expect(hero.locator('[aria-hidden] > img + div')).toHaveCSS('display', 'block');
  await expect(hero.locator('[aria-hidden] > img + div')).toHaveCSS('mask-image', /linear-gradient/);

  await page.setViewportSize({ width: 1952, height: 900 });
  await hero.evaluate(el => el.style.setProperty('--hero-header-height', '52px'));
  await expect(hero).toHaveCSS('width', '1920px');
  await expect(hero).toHaveCSS('height', '700px');
  await expect(hero.locator('[aria-hidden] > img + div')).toHaveCSS('display', 'block');
  await expect(hero.locator('[aria-hidden] > img + div')).toHaveCSS('mask-image', /linear-gradient/);
});
