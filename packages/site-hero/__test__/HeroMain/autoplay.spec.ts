import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS } from '../../src/components/HeroMain/constants';
import { buildStoryOptions } from './helpers';

test('the pagination resumes its elapsed interval and advances when the fill finishes', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions());
  const pagination = page.getByTestId(TEST_IDS.pagination);
  const active = pagination.locator('[aria-pressed="true"]');
  const fill = active.locator('[data-animated]');

  await expect(fill).toHaveCSS('animation-duration', '5s');
  await pagination.hover();
  await expect(fill).toHaveCSS('animation-play-state', 'paused');
  const label = await active.getAttribute('aria-label');
  await fill.evaluate(element => {
    element.getAnimations()[0].currentTime = 2500;
  });
  await expect(fill).toHaveCSS('transform', 'matrix(0.575, 0, 0, 1, 0, 0)');

  await page.mouse.move(0, 0);
  await expect(fill).toHaveCSS('animation-play-state', 'running');
  expect(await fill.evaluate(element => Number(element.getAnimations()[0].currentTime))).toBeGreaterThanOrEqual(2500);
  await fill.evaluate(element => element.getAnimations()[0].finish());
  await expect.poll(() => active.getAttribute('aria-label')).not.toBe(label);

  await active.hover();
  await expect(fill).toHaveCSS('animation-play-state', 'paused');
  await fill.evaluate(element => {
    element.getAnimations()[0].currentTime = 2500;
  });
  await active.click();
  await expect(fill).toHaveCSS('transform', 'matrix(0.15, 0, 0, 1, 0, 0)');

  await page.getByTestId(TEST_IDS.next).click();
  await expect.poll(() => active.getAttribute('aria-label')).toBe(label);
  await expect(fill).toHaveCSS('animation-play-state', 'paused');
  await expect(fill).toHaveCSS('transform', 'matrix(0.15, 0, 0, 1, 0, 0)');
});

test('keyboard focus pauses autoplay until it leaves the carousel', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions());
  const carousel = page.getByTestId(TEST_IDS.carousel);
  const fill = carousel.locator('[data-animated]');

  await page.keyboard.press('Tab');
  await expect(carousel.getByTestId(TEST_IDS.previous)).toBeFocused();
  await expect(fill).toHaveCSS('animation-play-state', 'paused');
  await fill.evaluate(element => {
    element.getAnimations()[0].currentTime = 2500;
  });
  await page.keyboard.press('Tab');
  await expect(fill).toHaveCSS('transform', 'matrix(0.575, 0, 0, 1, 0, 0)');

  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(fill).toHaveCSS('animation-play-state', 'running');
});

test('reduced motion keeps the active segment filled without autoplay', async ({ page, gotoStory }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await gotoStory({ ...buildStoryOptions('auto-swipe'), props: { autoSwipe: 0.1 } });
  const pagination = page.getByTestId(TEST_IDS.pagination);

  await expect(pagination.locator('[data-animated]')).toHaveCount(0);
  await expect(pagination.getByRole('button').first()).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('hero-main__slides')).toHaveAttribute('aria-live', 'polite');
});

test('a touch hold and a hidden document independently pause the same fill', async ({ page, gotoStory }) => {
  await gotoStory({ ...buildStoryOptions('auto-swipe'), props: { autoSwipe: 5 } });
  const carousel = page.getByTestId(TEST_IDS.carousel);
  const fill = carousel.locator('[data-animated]');
  const touch = { pointerType: 'touch', pointerId: 1 };

  await carousel.dispatchEvent('pointerdown', touch);
  await expect(fill).toHaveCSS('animation-play-state', 'paused');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await carousel.dispatchEvent('pointerup', touch);
  await expect(fill).toHaveCSS('animation-play-state', 'paused');

  await page.evaluate(() => {
    Reflect.deleteProperty(document, 'hidden');
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(fill).toHaveCSS('animation-play-state', 'running');
});
