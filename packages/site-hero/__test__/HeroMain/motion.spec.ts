import { expect, Locator, test } from '#playwright-tooling/fixtures';

import { TEST_IDS } from '../../src/components/HeroMain/constants';
import { buildStoryOptions } from './helpers';

function clickAndReadCardMotion(arrow: Locator) {
  return arrow.evaluate(async button => {
    if (!(button instanceof HTMLButtonElement)) {
      throw new Error('Expected a carousel arrow button');
    }
    button.click();
    await new Promise(requestAnimationFrame);

    const carousel = button.closest('[aria-roledescription="carousel"]');
    if (!carousel) {
      throw new Error('The arrow must be inside the carousel');
    }
    return carousel.getAnimations({ subtree: true }).flatMap(({ effect }) => {
      if (!(effect instanceof KeyframeEffect) || !effect.target?.hasAttribute('data-promo-id')) {
        return [];
      }
      const { delay, duration, easing } = effect.getTiming();
      return [
        {
          id: effect.target.getAttribute('data-promo-id'),
          delay,
          duration,
          easing,
          offsets: effect.getKeyframes().map(frame => frame.transform ?? 'none'),
          opacity: effect.getKeyframes().map(frame => Number(frame.opacity)),
        },
      ];
    });
  });
}

test('HeroMain staggers desktop cards in travel order and wraps forwards', async ({ page, gotoStory }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await gotoStory({ ...buildStoryOptions('figma-layout'), props: { autoSwipe: 0 } });

  const backward = await clickAndReadCardMotion(page.getByTestId(TEST_IDS.previous));
  expect(backward).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ id: 'compute', duration: 300, delay: 100, offsets: ['translateX(-24px)', 'none'] }),
      expect.objectContaining({ id: 'services', duration: 300, delay: 150 }),
      expect.objectContaining({
        id: 'gigachat',
        duration: 140,
        easing: 'ease-out',
        offsets: ['none', 'translateX(12px)'],
      }),
    ]),
  );

  const forward = await clickAndReadCardMotion(page.getByTestId(TEST_IDS.next));
  expect(forward).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ id: 'gigachat', duration: 300, delay: 100, offsets: ['translateX(24px)', 'none'] }),
      expect.objectContaining({ id: 'hybrid', duration: 300, delay: 150 }),
      expect.objectContaining({ id: 'compute', duration: 140, offsets: ['none', 'translateX(-12px)'] }),
    ]),
  );
});

test('HeroMain fades without translation when the user requests reduced motion', async ({ page, gotoStory }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await gotoStory({ ...buildStoryOptions('figma-layout'), props: { autoSwipe: 0 } });

  const motion = await clickAndReadCardMotion(page.getByTestId(TEST_IDS.next));
  expect(motion).toHaveLength(4);
  expect(motion.every(card => card.offsets.every(offset => offset === 'none'))).toBe(true);
  expect(motion.map(card => card.opacity)).toEqual(
    expect.arrayContaining([
      [0, 1],
      [1, 0],
    ]),
  );
});

test('HeroMain follows a touch swipe across the last page with a four-pixel gap', async ({ page, gotoStory }) => {
  await page.setViewportSize({ width: 392, height: 800 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const options = buildStoryOptions('figma-layout');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' }, props: { autoSwipe: 0 } });
  const slides = page.getByTestId(TEST_IDS.slides);

  const result = await slides.evaluate(async viewport => {
    function touch(type: string, x: number) {
      const point = { identifier: 1, target: viewport, clientX: x, clientY: 64 };
      viewport.dispatchEvent(
        Object.assign(new Event(type, { bubbles: true, cancelable: true }), {
          touches: type === 'touchend' ? [] : [point],
          changedTouches: [point],
        }),
      );
    }

    touch('touchstart', 30);
    touch('touchmove', 160);
    await new Promise(requestAnimationFrame);
    const current = viewport.querySelector<HTMLElement>('[data-test-id="hero-main__page"]:not([aria-hidden])');
    const neighbor = viewport.querySelector<HTMLElement>('[data-preview="previous"]');
    if (!current || !neighbor) {
      throw new Error('Both adjacent pages must be visible during a swipe');
    }
    const gap = current.getBoundingClientRect().left - neighbor.getBoundingClientRect().right;
    touch('touchend', 160);
    await new Promise(requestAnimationFrame);
    const effect = neighbor.getAnimations()[0]?.effect;
    return { gap, motion: effect && { duration: effect.getTiming().duration, easing: effect.getTiming().easing } };
  });

  expect(result.gap).toBe(4);
  expect(result.motion).toEqual({ duration: 450, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' });
  await expect(page.getByTestId(TEST_IDS.pagination).getByRole('button').last()).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});
