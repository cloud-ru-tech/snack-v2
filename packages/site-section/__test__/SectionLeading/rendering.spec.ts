import { expect, test } from '#playwright-tooling/fixtures';
import { waitForImages } from '#playwright-tooling/utils';

import { SECTION_TITLE_TYPE, TEST_IDS as TITLE_TEST_IDS } from '../../../site-section-title/src/constants';
import { LEADING_TEST_IDS as TEST_IDS } from '../../src/components/SectionLeading/constants';
import { TEST_IDS as SECTION_TEST_IDS } from '../../src/constants';
import { TEST_IDS as STORY_TEST_IDS } from '../../stories/SectionLeading/testIds';
import { buildStoryOptions } from './helpers';

for (const { layoutType, width, height, cardHeight, fontSize } of [
  { layoutType: 'desktop', width: 1440, height: 916, cardHeight: 620, fontSize: '48px' },
  { layoutType: 'tablet', width: 768, height: 535, cardHeight: 343, fontSize: '28px' },
  { layoutType: 'mobile', width: 360, height: 1213, cardHeight: 343, fontSize: '24px' },
]) {
  test(`SectionLeading — ${layoutType} matches Figma layout`, async ({ page, gotoStory, waitForFonts }) => {
    await page.setViewportSize({ width: width + 32, height: 1500 });
    const options = buildStoryOptions();
    await gotoStory({ ...options, globals: { ...options.globals, layoutType } });
    await waitForFonts();
    await waitForImages(page);

    const root = page.getByTestId(TEST_IDS.root);
    const cards = root.getByRole('listitem');
    await expect(cards).toHaveCount(3);
    await expect(root.getByTestId(TEST_IDS.footnote)).toHaveCSS('text-align', 'start');
    expect((await root.boundingBox())?.width).toBe(width);
    expect((await root.boundingBox())?.height).toBe(height);
    await expect(page.getByRole('heading', { level: 2, name: 'Заголовок', exact: true })).toHaveCSS(
      'font-size',
      fontSize,
    );

    const first = await cards.nth(0).boundingBox();
    const second = await cards.nth(1).boundingBox();
    expect(first?.height).toBe(cardHeight);

    if (layoutType === 'mobile') {
      expect(second?.y).toBe((first?.y ?? 0) + cardHeight + 2);
    } else {
      expect(second?.y).toBe(first?.y);
      expect(second?.x).toBeCloseTo((first?.x ?? 0) + (first?.width ?? 0) + 2, 1);
    }

    expect(await root.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  });
}

for (const titleType of Object.values(SECTION_TITLE_TYPE)) {
  test(`SectionLeading — passes titleType=${titleType} to the section heading`, async ({ page, gotoStory }) => {
    await gotoStory({ ...buildStoryOptions('legacy-props'), props: { titleType } });

    await expect(page.getByTestId(SECTION_TEST_IDS.sectionTitle)).toHaveAttribute('data-type', titleType);
  });
}

test('SectionLeading — legacy props preserve layout, data and heading tags', async ({ page, gotoStory }) => {
  const options = buildStoryOptions('legacy-props');
  await gotoStory({
    ...options,
    globals: { ...options.globals, layoutType: 'mobile' },
    props: { titleTag: 'h4', itemTitleTag: 'h5' },
  });

  const root = page.getByTestId(TEST_IDS.root);

  await expect(root).toHaveAttribute('id', 'leading-legacy');
  await expect(root).toHaveAttribute('data-container', 'new');
  await expect(root).toHaveAttribute('data-layout-type', 'mobile');
  await expect(root.getByTestId(SECTION_TEST_IDS.sectionTitle)).toHaveAttribute(
    'data-type',
    SECTION_TITLE_TYPE.DescriptionRight,
  );
  await expect(root).toHaveClass(/legacy-leading/);
  await expect(root.getByRole('heading', { level: 4 })).toBeVisible();
  await expect(page.getByTestId('legacy-iaas').getByTestId(TEST_IDS.cardTitle)).toHaveJSProperty('tagName', 'H5');
  await expect(page.getByTestId('legacy-iaas')).toContainText('№1 по темпам роста IaaS');
});

test('SectionLeading — the awards link stays inside the old container below the footnote', async ({
  page,
  gotoStory,
}) => {
  await gotoStory(buildStoryOptions('with-more-button'));

  const root = page.getByTestId(TEST_IDS.root);
  const link = root.getByTestId(STORY_TEST_IDS.moreButton);

  await expect(root).toHaveAttribute('data-container', 'old');
  await expect(link).toHaveRole('link');
  await expect(link).toHaveAccessibleName('Смотреть все награды');
  await expect(link).toHaveAttribute('href', '/awards');

  const footnote = await root.getByTestId(TEST_IDS.footnote).boundingBox();
  const button = await link.boundingBox();
  const section = await root.boundingBox();

  if (!footnote || !button || !section) {
    throw new Error('Expected a visible section, footnote and link');
  }

  expect(button.x + button.width / 2).toBeCloseTo(section.x + section.width / 2, 0);
  expect(button.y).toBeGreaterThan(footnote.y + footnote.height);
  expect(button.y + button.height).toBeLessThan(section.y + section.height);
});

test('SectionLeading — three mobile cards remain accessible without horizontal scrolling', async ({
  page,
  gotoStory,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  const options = buildStoryOptions('long-content');
  await gotoStory({ ...options, globals: { ...options.globals, layoutType: 'mobile' } });
  const root = page.getByTestId(TEST_IDS.root);

  await expect(root.getByRole('listitem')).toHaveCount(3);
  await root.getByRole('listitem').last().scrollIntoViewIfNeeded();
  await expect(root.getByRole('listitem').last()).toBeVisible();
  expect(await root.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
});

test('SectionLeading — matrix densities stay independent of the toolbar', async ({ page, gotoStory }) => {
  const expectedDensities = ['comfort', 'comfort', 'compact', 'comfort'];

  for (const density of ['comfort', 'compact']) {
    const options = buildStoryOptions('visual-matrix');
    await gotoStory({ ...options, globals: { ...options.globals, density } });

    const themes = page.getByTestId(STORY_TEST_IDS.matrixTheme);

    for (const [index, expectedDensity] of expectedDensities.entries()) {
      const themeClassName = await themes.nth(index).evaluate(el => el.parentElement?.className);

      expect(themeClassName).toMatch(new RegExp(`\\bsn-${expectedDensity}\\b`));
    }
  }
});

test('SectionLeading — limits the desktop heading width without a description', async ({ page, gotoStory }) => {
  await page.setViewportSize({ width: 1472, height: 1000 });
  await gotoStory(buildStoryOptions());
  const heading = page.getByRole('heading', { level: 2, name: 'Заголовок', exact: true });
  expect((await heading.boundingBox())?.width).toBe(840);
});

test('SectionLeading — section follows the page theme and cards remain dark', async ({ page, gotoStory }) => {
  const colors: { title: string; card: string }[] = [];

  for (const theme of ['light', 'dark']) {
    const options = buildStoryOptions();
    await gotoStory({ ...options, globals: { ...options.globals, theme } });
    colors.push({
      title: await page
        .getByRole('heading', { level: 2, name: 'Заголовок', exact: true })
        .evaluate(el => getComputedStyle(el).color),
      card: await page.getByTestId('leading-card-0').evaluate(el => getComputedStyle(el).backgroundColor),
    });
  }

  expect(colors[0].title).not.toBe(colors[1].title);
  expect(colors[0].card).toBe(colors[1].card);
  expect(colors[0].card).toBe('rgb(30, 30, 30)');
});

test('SectionLeading — graphite background keeps light text on a light page', async ({ page, gotoStory }) => {
  await gotoStory({ ...buildStoryOptions(), props: { backgroundColor: 'graphite-accent-default' } });
  await expect(page.getByRole('heading', { level: 2, name: 'Заголовок', exact: true })).toHaveCSS(
    'color',
    'rgb(255, 255, 255)',
  );
});

for (const width of [1440, 1600, 1920]) {
  test(`SectionLeading — description aligns with the card grid at ${width}px`, async ({ page, gotoStory }) => {
    await page.setViewportSize({ width: width + 32, height: 1000 });
    await gotoStory(buildStoryOptions('legacy-props'));

    const description = page.getByTestId(TITLE_TEST_IDS.description);
    const [title, desc, grid] = await Promise.all([
      page.getByRole('heading', { level: 2 }).boundingBox(),
      description.boundingBox(),
      page.getByTestId(TEST_IDS.cards).boundingBox(),
    ]);
    if (!title || !desc || !grid) throw new Error('Expected visible header and card grid');

    expect((await page.getByTestId(TEST_IDS.root).boundingBox())?.width).toBe(width);
    expect(title.y).toBe(desc.y);
    expect(title.x).toBe(grid.x);
    expect(desc.width).toBe(480);
    expect(desc.x + desc.width).toBe(grid.x + grid.width);
    expect(title.width).toBe(Math.min(840, grid.width - desc.width - 24));
    await expect(description).toHaveCSS('font-size', '32px');
    await expect(description).toHaveCSS('line-height', '40px');
  });
}

test('SectionLeading — an empty grid leaves one gap before the footnote', async ({ page, gotoStory }) => {
  for (const [layoutType, gap] of [
    ['desktop', 40],
    ['tablet', 32],
    ['mobile', 24],
  ] as const) {
    const options = buildStoryOptions('empty');
    await gotoStory({
      ...options,
      globals: { ...options.globals, layoutType },
    });
    const heading = await page.getByRole('heading', { level: 2, name: 'Заголовок', exact: true }).boundingBox();
    const footnote = await page.getByTestId(TEST_IDS.footnote).boundingBox();
    if (!footnote || !heading) throw new Error('Expected visible heading and footnote');
    expect(footnote.y - heading.y - heading.height).toBe(gap);
  }
});
