import { expect, test } from '#playwright-tooling/fixtures';
import { waitForStableBbox } from '#playwright-tooling/utils';

import { TEST_IDS as CAROUSEL_TEST_IDS } from '../../../carousel/src/constants';
import { getSliderItemTestId } from '../../../pagination/src/constants';
import { buildStoryOptions, TEST_IDS } from './helpers';

test('keeps the outgoing card visible during a transition, including on hover', async ({
  page,
  gotoStory,
  getByTestId,
  isMobile,
  waitForFonts,
}) => {
  await gotoStory(buildStoryOptions('playground', isMobile ? 'mobile' : 'desktop'));
  await waitForFonts();

  const track = getByTestId(CAROUSEL_TEST_IDS.trackLine);
  const cards = track.getByRole('link', { includeHidden: true });
  const outgoing = cards.first();
  const supportsHover = await page.evaluate(() => window.matchMedia('(hover: hover)').matches);

  // Останавливаем реальный переход до выхода первой карточки за границу карусели.
  await track.evaluate(el => {
    el.addEventListener(
      'transitionrun',
      () => {
        const [animation] = el.getAnimations();
        animation.pause();
        animation.currentTime = Number(animation.effect?.getTiming().duration) / 4;
      },
      { once: true },
    );
  });
  await getByTestId(isMobile ? getSliderItemTestId(2) : CAROUSEL_TEST_IDS.arrowNext).press('Enter');
  await expect.poll(() => track.evaluate(el => el.getAnimations()[0]?.playState)).toBe('paused');
  if (supportsHover) await cards.nth(1).hover();
  await expect(outgoing).toBeInViewport();
  await expect(outgoing).toBeVisible();

  await track.evaluate(el => el.getAnimations()[0].finish());
  if (supportsHover) {
    await cards.nth(1).hover();
    await expect(outgoing).toBeHidden();
    await expect(cards.last()).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } else {
    await expect(outgoing).not.toBeInViewport();
  }
});

test('dragging across a case moves the carousel without opening the link', async ({
  page,
  gotoStory,
  getByTestId,
  isMobile,
  waitForFonts,
}) => {
  await gotoStory(buildStoryOptions('playground', isMobile ? 'mobile' : 'desktop'));
  await waitForFonts();

  const carousel = getByTestId(TEST_IDS.carousel);
  const url = page.url();
  const first = carousel.getByRole('link').first();
  const secondHref = await carousel.getByRole('link', { includeHidden: true }).nth(1).getAttribute('href');
  const box = await first.boundingBox();
  if (!box || !secondHref) throw new Error('Expected a visible card and a second case link');

  // Жест начинается и заканчивается в пределах исходной карточки.
  const x = box.x + box.width * 0.7;
  const y = box.y + box.height / 2;
  if (isMobile) {
    const start = { identifier: 1, clientX: x, clientY: y };
    const end = { ...start, clientX: x - 88 };
    await first.dispatchEvent('touchstart', { touches: [start] });
    await first.dispatchEvent('touchmove', { touches: [end] });
    await first.dispatchEvent('touchend', { changedTouches: [end] });
  } else {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 88, y, { steps: 14 });
    await page.mouse.up();
  }

  await expect(first).toHaveAttribute('href', secondHref);
  await waitForStableBbox(first);
  await expect(page).toHaveURL(url);
  if (isMobile) await first.tap();
  else await first.click();
  await expect(page).toHaveURL(new URL(secondHref, url).href);
});
