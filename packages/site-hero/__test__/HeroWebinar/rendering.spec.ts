import { expect, test } from '#playwright-tooling/fixtures';

import { WEBINAR_TEST_IDS } from '../../src/components/HeroWebinar/constants';
import { buildStoryOptions } from './helpers';

test('постер сменяется одним SiteVideo только для записи', async ({ page, gotoStory, setStoryArgs }) => {
  await gotoStory(buildStoryOptions());
  const player = page.getByTestId('site-video__player');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(player).toHaveCount(0);
  await setStoryArgs({ status: 'record' });
  await expect(player).toHaveCount(1);
  await setStoryArgs({ status: 'noRecord' });
  await expect(player).toHaveCount(0);
});

test('без pageActions в верхней строке и закреплённой панели нет кнопок закладки и отправки ссылки', async ({
  page,
  gotoStory,
  setStoryArgs,
}) => {
  await gotoStory(buildStoryOptions());
  const { bookmark, share, stickyBookmark, stickyShare, breadcrumbs, stickyBar } = WEBINAR_TEST_IDS;

  await expect(page.getByTestId(bookmark)).toBeVisible();
  await expect(page.getByTestId(stickyBookmark)).toBeAttached();

  await setStoryArgs({ showPageActions: false });

  for (const id of [bookmark, share, stickyBookmark, stickyShare]) {
    await expect(page.getByTestId(id)).toHaveCount(0);
  }
  await expect(page.getByTestId(breadcrumbs)).toBeVisible();
  await expect(page.getByTestId(stickyBar)).toBeAttached();
});

test('на мобильном экране секция помещается по ширине', async ({ page, gotoStory }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  const story = buildStoryOptions({ status: 'record' });
  await gotoStory({ ...story, globals: { ...story.globals, layoutType: 'mobile', density: 'comfort' } });
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Поделиться' })).toHaveCSS('width', '48px');
  await expect(page.getByRole('link', { name: 'О мероприятии' })).toHaveAttribute('href', '#about');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await page.locator('#products').scrollIntoViewIfNeeded();
  const materials = page.getByTestId(WEBINAR_TEST_IDS.stickyMaterials);
  await expect(materials).toBeInViewport();
  await expect(materials).toHaveAttribute('data-variant', 'icon-only');
  await expect(materials).toHaveCSS('width', '48px');
  await expect(materials).toHaveCSS('height', '48px');
});

test('на планшете действия компактны, а запись предшествует описанию', async ({ page, gotoStory, setStoryArgs }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  const story = buildStoryOptions({ status: 'record' });
  await gotoStory({ ...story, globals: { ...story.globals, layoutType: 'tablet', density: 'compact' } });
  const share = page.getByRole('button', { name: 'Поделиться' });
  await expect(share).toHaveAttribute('data-variant', 'icon-only');
  await expect(share).toHaveCSS('width', '40px');
  await expect(share).toHaveCSS('height', '40px');
  const player = await page.getByTestId('site-video__player').boundingBox();
  const title = await page.getByRole('heading', { level: 1 }).boundingBox();
  expect(player && title && player.y + player.height <= title.y).toBe(true);

  await setStoryArgs({ status: 'announce', registered: true });
  await expect(page.getByTestId(WEBINAR_TEST_IDS.calendar)).toHaveCSS('height', '48px');
  await expect(page.getByText('Вы зарегистрированы', { exact: true })).toHaveCSS('height', '48px');
});

test('длинные имена и должности переносятся внутри списка спикеров шириной 400 px', async ({
  page,
  gotoStory,
  setStoryArgs,
}) => {
  await gotoStory(buildStoryOptions());
  await setStoryArgs({
    speakers: [
      { name: 'Александра '.repeat(12).trim(), description: 'Руководитель направления '.repeat(8).trim() },
      { name: 'Иван Петров' },
    ],
  });
  await page.getByRole('button', { name: '2 спикера' }).click();
  const panel = page.getByTestId(WEBINAR_TEST_IDS.speakers);
  await expect(panel).toHaveCSS('width', '400px');
  for (const id of [WEBINAR_TEST_IDS.speakerName(0), WEBINAR_TEST_IDS.speakerDescription(0)]) {
    const text = panel.getByTestId(id);
    expect(
      await text.evaluate(el => el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight)),
    ).toBeGreaterThan(1);
  }
  expect(await panel.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
});

test('переход к разделу страницы показывает закреплённую панель', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions());
  const mainTitle = page.getByRole('heading', { level: 1 });
  const bar = page.getByTestId(WEBINAR_TEST_IDS.stickyBar);
  await expect(bar).toBeAttached();
  await expect(bar).toBeHidden();
  await page.getByRole('link', { name: 'Продукты' }).click();
  await expect(page).toHaveURL(/#products$/);
  await expect(mainTitle).not.toBeInViewport();
  await expect(page.getByTestId(WEBINAR_TEST_IDS.stickyTitle)).toBeInViewport();
  await page.locator('#speakers').evaluate(section => section.scrollIntoView());
  await expect(page.getByRole('link', { name: 'Спикеры' }).last()).toHaveAttribute('aria-current', 'location');
  await page.getByTestId(WEBINAR_TEST_IDS.stickyShare).click();
  const copy = page.getByRole('menuitem', { name: 'Копировать ссылку' });
  await expect(copy).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(copy).toBeHidden();
  await expect(mainTitle).toBeInViewport();
  await expect(bar).toBeHidden();
  await expect(bar).toBeAttached();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(bar).toHaveCSS('transform', 'none');
});

test('при скролле запись продолжает играть на своём месте в hero', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions({ status: 'record' }));
  const video = page.getByTestId('site-video__native-video');
  // Короткий локальный фрагмент должен играть, пока проверяется прокрутка.
  const original = await video.evaluateHandle((node: HTMLVideoElement) => {
    node.loop = true;
    return node;
  });
  await page.getByTestId('site-video__play').click();
  await expect(video).toHaveJSProperty('paused', false);
  await page.locator('#products').scrollIntoViewIfNeeded();
  await expect(page.getByTestId(WEBINAR_TEST_IDS.stickyBar)).toBeInViewport();
  await expect(video).not.toBeInViewport();
  await expect(video).toHaveJSProperty('paused', false);
  expect(await video.evaluate((node, initial) => node === initial, original)).toBe(true);
  await original.dispose();
});

test('на узком десктопе постер выровнен по верху текста, а метаданные используют одинаковые иконки', async ({
  page,
  gotoStory,
  setStoryArgs,
}) => {
  await page.setViewportSize({ width: 1024, height: 800 });
  const story = buildStoryOptions({ registered: true });
  await gotoStory({ ...story, globals: { ...story.globals, layoutType: 'desktopSmall' } });
  const meta = page.getByTestId(WEBINAR_TEST_IDS.status).locator('..');
  const poster = page.getByTestId(WEBINAR_TEST_IDS.poster);
  await expect
    .poll(async () => {
      const media = await poster.boundingBox();
      const text = await meta.boundingBox();
      return media && text && Math.abs(media.y - text.y);
    })
    .toBeLessThanOrEqual(1);

  for (const status of ['announce', 'record', 'noRecord']) {
    await setStoryArgs({ registered: false, status });
    const action = page.getByTestId(WEBINAR_TEST_IDS.primaryAction);
    // У анонса под кнопкой есть ещё счётчик регистраций.
    const lastRow = status === 'announce' ? page.getByText('94 регистрации') : action;
    const text = await lastRow.boundingBox();
    const media = await page.getByTestId(WEBINAR_TEST_IDS.media).boundingBox();
    expect(text && media && Math.abs(text.y + text.height - media.y - media.height)).toBeLessThanOrEqual(4);
  }

  const icon = meta.getByText('Город, офлайн').locator('svg');
  await expect(icon).toHaveCSS('width', '24px');
  await expect(icon).toHaveCSS('height', '24px');
});

for (const width of [1024, 1280, 1440, 1920]) {
  test(`между заголовком и паттерном остаётся 32 px при ширине ${width} px`, async ({
    page,
    gotoStory,
    setStoryArgs,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const title = 'Вебинар'.repeat(24);
    const story = buildStoryOptions();
    await gotoStory({ ...story, globals: { ...story.globals, layoutType: width < 1280 ? 'desktopSmall' : 'desktop' } });

    await setStoryArgs({ title, showStageGrid: true });
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toHaveText(title);
    const media = page.getByTestId(WEBINAR_TEST_IDS.media);
    for (const status of ['announce', 'record', 'noRecord']) {
      await setStoryArgs({ status });
      await expect(
        media.getByTestId(status === 'record' ? WEBINAR_TEST_IDS.video : WEBINAR_TEST_IDS.poster),
      ).toBeVisible();
      const patternLeft = await media.evaluate(element => {
        const pattern = getComputedStyle(element, '::before');
        return element.getBoundingClientRect().left + parseFloat(pattern.left);
      });
      const textRight = await heading.evaluate(element => element.getBoundingClientRect().right);
      expect(patternLeft - textRight).toBeCloseTo(32, 1);
    }
    await setStoryArgs({ showStageGrid: false });
    await expect.poll(() => media.evaluate(element => getComputedStyle(element, '::before').content)).toBe('none');
  });
}
