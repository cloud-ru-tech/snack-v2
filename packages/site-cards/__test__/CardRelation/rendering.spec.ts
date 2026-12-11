import { expect, test } from '#playwright-tooling/fixtures';

const PLAYGROUND = { category: 'site', name: 'cardrelation', story: 'playground' };

for (const { layoutType, width } of [
  { layoutType: 'desktop', width: 1440 },
  { layoutType: 'mobile', width: 360 },
]) {
  test(`limits long titles to five lines on ${layoutType}`, async ({ page, gotoStory, setStoryArgs, waitForFonts }) => {
    const title = 'Как масштабировать облачную инфраструктуру '.repeat(12).trim();
    await page.setViewportSize({ width, height: 900 });
    await gotoStory({ ...PLAYGROUND, globals: { layoutType } });
    await setStoryArgs({ title });
    await waitForFonts();

    const heading = page.getByRole('heading', { name: title, exact: true });
    const lineHeight = await heading.evaluate(el => parseFloat(getComputedStyle(el).lineHeight));
    await expect(heading).toHaveCSS('height', `${5 * lineHeight}px`);
    expect(await heading.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
    await expect(page.getByRole('article').getByRole('link')).toHaveAccessibleName(new RegExp(title));

    await setStoryArgs({ title: 'Курс' });
    await expect(page.getByRole('heading', { name: 'Курс', exact: true })).toHaveCSS('height', `${lineHeight}px`);
  });
}

test('applies the heading level, cover text and link destination', async ({ page, gotoStory, setStoryArgs }) => {
  await gotoStory(PLAYGROUND);
  await setStoryArgs({
    title: 'Cloud material',
    titleTag: 'h4',
    href: '/materials/cloud',
    image: { src: '/images/cloud.jpg', alt: 'Cloud cover' },
  });

  const card = page.getByRole('article');
  await expect(card.getByRole('heading', { level: 4 })).toHaveText('Cloud material');
  await expect(card.getByRole('link')).toHaveAttribute('href', '/materials/cloud');
  await expect(card.getByRole('img', { name: 'Cloud cover' })).toHaveAttribute('src', '/images/cloud.jpg');
});

test('keeps zero visible and removes event information when the type changes', async ({
  page,
  gotoStory,
  setStoryArgs,
}) => {
  await gotoStory({ ...PLAYGROUND, props: { participantsCount: 0 }, globals: { language: 'ru-RU' } });
  const card = page.getByRole('article');

  await expect(card.getByText('0', { exact: true })).toBeVisible();
  await setStoryArgs({ type: 'eventPast', hasRecording: true });
  await expect(card.getByText('Есть запись')).toBeVisible();
  await expect(card.getByText('0', { exact: true })).toHaveCount(0);
  await setStoryArgs({ hasRecording: false });
  await expect(card.getByText('Есть запись')).toHaveCount(0);
});

test('uses the localized course action unless the material provides its own label and target', async ({
  page,
  gotoStory,
  setStoryArgs,
}) => {
  await gotoStory(PLAYGROUND);
  await setStoryArgs({ type: 'course', title: 'Облачный инженер' });
  const link = page.getByRole('article').getByRole('link');
  await expect(link).toHaveAccessibleName('Подробнее о курсе — Облачный инженер');
  expect(await link.getAttribute('target')).toBeNull();
  await setStoryArgs({ actionLabel: '   ' });
  await expect(link).toHaveText('Подробнее о курсе');

  await setStoryArgs({
    meta: 'Сертификация',
    actionLabel: 'Подробнее о сертификации',
    target: '_blank',
    href: '#cert',
  });
  await expect(link).toHaveText('Подробнее о сертификации');
  await expect(link).toHaveAccessibleName('Подробнее о сертификации — Облачный инженер');
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  await link.focus();
  const popupPromise = page.waitForEvent('popup');
  await page.keyboard.press('Enter');
  const popup = await popupPromise;
  await expect(popup).toHaveURL(/#cert$/);
  await popup.close();
});
