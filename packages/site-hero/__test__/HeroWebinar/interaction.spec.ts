import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS as TOASTER_TEST_IDS } from '../../../toaster/src/constants';
import { WEBINAR_TEST_IDS } from '../../src/components/HeroWebinar/constants';
import { buildStoryOptions } from './helpers';

test('поделиться записью можно с текущего таймкода в соцсети и через буфер', async ({
  browserName,
  context,
  page,
  gotoStory,
  setStoryArgs,
}) => {
  test.skip(browserName !== 'chromium', 'Чтение буфера через разрешения браузера поддерживает Chromium');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await gotoStory(buildStoryOptions({ status: 'record' }));
  const video = page.getByTestId('site-video__native-video');
  const share = page.getByTestId(WEBINAR_TEST_IDS.share);
  const copy = page.getByRole('menuitem', { name: 'Копировать ссылку' });
  const clipboardLink = () => page.evaluate(() => navigator.clipboard.readText());

  await expect.poll(() => video.evaluate((node: HTMLVideoElement) => node.readyState)).toBeGreaterThan(0);
  await video.evaluate((node: HTMLVideoElement) => {
    node.currentTime = 4.75;
  });

  // Перехватываем только внешние страницы, чтобы проверить адрес без обращения к соцсетям.
  await context.route(/^https:\/\/(telegram\.me|t\.me|vk\.com)\//, route =>
    route.fulfill({ contentType: 'text/html', body: '<title>Share</title>' }),
  );
  for (const [name, host] of [
    ['Telegram', /^(telegram\.me|t\.me)$/],
    ['VK', /^vk\.com$/],
  ] as const) {
    await share.click();
    const opened = context.waitForEvent('page');
    await page.getByRole('menuitem', { name, exact: true }).click();
    const popup = await opened;
    await expect.poll(() => new URL(popup.url()).hostname).toMatch(host);
    const link = new URL(popup.url()).searchParams.get('url');
    expect(link && new URL(link).searchParams.get('t')).toBe('4');
    await popup.close();
  }

  await share.click();
  await copy.click();
  await expect(page.getByText('Ссылка на 0:04 скопирована')).toBeVisible();

  const link = await clipboardLink();
  expect(new URL(link).searchParams.get('t')).toBe('4');
  await page.goto(link);
  await expect(page.getByTestId(WEBINAR_TEST_IDS.root)).toBeVisible();
  await setStoryArgs({ status: 'record', startTime: 1 });
  await expect(video).toHaveJSProperty('currentTime', 4);
  await video.evaluate((node: HTMLVideoElement) => {
    node.currentTime = 0;
  });
  const shareUrl = new URL('/events/webinar/', page.url()).href;
  await setStoryArgs({ shareUrl: `${shareUrl}?t=4` });
  await share.click();
  await copy.click();
  await expect.poll(clipboardLink).toBe(shareUrl);
});

test('ссылки из hero и панели приводят к форме под панелью', async ({ page, gotoStory, setStoryArgs }) => {
  await gotoStory(buildStoryOptions());
  const cta = page.getByTestId(WEBINAR_TEST_IDS.primaryAction);
  const bar = page.getByTestId(WEBINAR_TEST_IDS.stickyBar);
  const materials = page.getByTestId(WEBINAR_TEST_IDS.stickyMaterials);
  await expect(bar).toHaveCSS('top', '8px');

  async function expectTargetBelowPanel(selector: string) {
    const target = page.locator(selector);
    await expect(bar).toHaveCSS('opacity', '1');
    await expect(target).toBeInViewport();
    await expect
      .poll(async () => {
        const bounds = await target.boundingBox();
        const panel = await bar.boundingBox();
        return Boolean(bounds && panel && bounds.y >= panel.y + panel.height - 1);
      })
      .toBe(true);
  }

  await expect(page.locator('form')).toHaveCount(0);
  await expect(cta).toHaveAttribute('href', '#form');
  await cta.click();
  await expect(page).toHaveURL(/#form$/);
  await expect(bar).toBeInViewport();
  await expectTargetBelowPanel('#form');

  await setStoryArgs({ status: 'noRecord' });
  await expect(cta).toHaveAttribute('href', '#form-materials');
  await expect(materials).toHaveAttribute('href', '#form-materials');
  await expect(materials).toHaveCSS('height', '40px');
  await expect(page.locator('#form-materials')).toHaveCSS('scroll-margin-top', '64px');
  // Шапка сайта сдвигает закреплённую панель вниз.
  await page.addStyleTag({ content: ':root { --hero-webinar-sticky-top: 32px; }' });
  await materials.click();
  await expect(page).toHaveURL(/#form-materials$/);
  await expectTargetBelowPanel('#form-materials');

  await setStoryArgs({
    status: 'announce',
    registrationLink: { href: '/events/workshop', label: 'Перейти к событию' },
  });
  await expect(cta).toHaveAttribute('href', '/events/workshop');
  await expect(cta).toHaveAccessibleName('Перейти к событию');
});

test('закладка синхронизируется между панелями без уведомлений от HeroWebinar', async ({ page, gotoStory }) => {
  await gotoStory(buildStoryOptions());
  const bookmark = page.getByTestId(WEBINAR_TEST_IDS.bookmark);
  const stickyBookmark = page.getByTestId(WEBINAR_TEST_IDS.stickyBookmark);
  const toast = page.getByTestId(TOASTER_TEST_IDS.userActionRoot);

  await bookmark.click();
  await expect(bookmark).toHaveAttribute('aria-pressed', 'true');
  // Проверяем сразу, иначе Playwright может дождаться автоматического закрытия уведомления.
  expect(await toast.count()).toBe(0);

  await page.locator('#products').scrollIntoViewIfNeeded();
  await expect(stickyBookmark).toBeInViewport();
  await expect(stickyBookmark).toHaveAttribute('aria-pressed', 'true');

  await stickyBookmark.click();
  await expect(stickyBookmark).toHaveAttribute('aria-pressed', 'false');
  expect(await toast.count()).toBe(0);
  await expect(bookmark).toHaveAttribute('aria-pressed', 'false');
});
