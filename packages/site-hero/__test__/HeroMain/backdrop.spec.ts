import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS } from '../../src/components/HeroMain/constants';
import { buildStoryOptions } from './helpers';

for (const { layoutType, width, imageTop, fadeOffset } of [
  { layoutType: 'mobile', width: 360, imageTop: -106, fadeOffset: 135 },
  { layoutType: 'tablet', width: 1023, imageTop: -162, fadeOffset: 116 },
]) {
  test(`HeroMain keeps the ${layoutType} illustration and gradient anchored on resize`, async ({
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
    for (const height of [800, 640]) {
      await page.setViewportSize({ width: width + 32, height });
      const bounds = await hero.evaluate(el => {
        const { top, bottom } = el.getBoundingClientRect();
        return { top, bottom };
      });
      const top = await hero.getByTestId(TEST_IDS.background).evaluate(el => el.getBoundingClientRect().top);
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

      expect(top - bounds.top).toBeCloseTo(imageTop, 1);
      expect(fade.image).toContain('linear-gradient');
      expect(titleTop - fade.top).toBeCloseTo(fadeOffset, 1);
      expect(fade.bottom).toBeCloseTo(bounds.bottom, 1);
      expect(fade.width).toBe(width);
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

  await expect(background).toHaveCSS('width', '1428px');
  await expect(hero.locator(':scope > :last-child')).toHaveCSS('content', 'none', { pseudo: 'before' });
  for (const height of [570, 680, 681, 800]) {
    await hero.evaluate(
      (el, headerHeight) => el.style.setProperty('--hero-header-height', `${headerHeight}px`),
      900 - 16 - height,
    );
    await expect(hero).toHaveCSS('height', `${height}px`);
    const imageBottom = await background.evaluate(el => el.getBoundingClientRect().bottom);
    const heroBottom = await hero.evaluate(el => el.getBoundingClientRect().bottom);
    expect(imageBottom - heroBottom).toBeCloseTo(0.3 * (800 - height), 1);
    await expect(hero.locator('[aria-hidden] > img + div')).toHaveCSS('display', height <= 680 ? 'block' : 'none');
  }
});
