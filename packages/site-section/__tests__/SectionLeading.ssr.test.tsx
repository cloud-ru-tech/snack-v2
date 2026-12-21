// @vitest-environment node
import { AdaptiveProvider, LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { ColorScheme, RootThemeProvider } from '@ds/theme';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { CONTAINER, SectionLeading, SectionLeadingProps } from '../src';

const PROPS: SectionLeadingProps = {
  id: 'legacy-section-leading',
  container: CONTAINER.New,
  title: 'Достижения компании',
  description: 'Результаты исследований рынка',
  titleTag: 'h3',
  backgroundColor: 'neutral-background1-level',
  footerDescription: 'Источник исследования',
  items: [
    {
      value: '№1',
      label: 'на рынке AI',
      description: 'CNews Analytics, 2023',
      image: '/ai.png',
      'data-test-id': 'legacy-card',
    },
  ],
};

function render(props: SectionLeadingProps, colorScheme?: ColorScheme, layoutType: LayoutType = LAYOUT_TYPE.Desktop) {
  return renderToStaticMarkup(
    <RootThemeProvider value={{ colorScheme }}>
      <AdaptiveProvider layoutType={layoutType}>
        <SectionLeading {...props} />
      </AdaptiveProvider>
    </RootThemeProvider>,
  );
}

describe('SectionLeading SSR and legacy props', () => {
  it('renders the card row in dark without an explicit color scheme', () => {
    const html = render(PROPS);

    expect(html).toMatch(/class="[^"]*\bsn-dark\b/);
    expect(html).not.toMatch(/class="[^"]*\bsn-light\b/);
  });

  it('inherits a light section theme while keeping the card row dark', () => {
    const html = render(PROPS, 'light');

    expect(html).toMatch(/class="[^"]*\bsn-light\b/);
    expect(html).toMatch(/class="[^"]*\bsn-dark\b/);
  });

  it('renders legacy data before browser measurements or effects', () => {
    const html = render(PROPS);

    expect(html).toContain('id="legacy-section-leading"');
    expect(html).toContain('<h3');
    expect(html).toContain('Достижения компании');
    expect(html).toContain('Результаты исследований рынка');
    expect(html).toContain('№1 на рынке AI');
    expect(html).toContain('CNews Analytics, 2023');
    expect(html).toContain('src="/ai.png"');
    expect(html).toContain('data-test-id="legacy-card"');
    expect(html).toContain('Источник исследования');
  });

  it.each([LAYOUT_TYPE.Desktop, LAYOUT_TYPE.Tablet, LAYOUT_TYPE.Mobile])(
    'renders only three cards in %s',
    layoutType => {
      const html = render(
        {
          ...PROPS,
          items: Array.from({ length: 5 }, (_, index) => ({ ...PROPS.items[0], label: `Достижение ${index}` })),
        },
        undefined,
        layoutType,
      );

      expect(html.match(/<div\b[^>]*role="listitem"/g)).toHaveLength(3);
      expect(html).not.toContain('section-leading__carousel');
      expect(html).not.toContain('Достижение 3');
      expect(html).toContain(`data-layout-type="${layoutType}"`);
    },
  );

  it('renders an empty list without a carousel or card placeholders', () => {
    const html = render({ ...PROPS, items: [] });

    expect(html).not.toContain('section-leading__cards');
    expect(html).not.toContain('section-leading__carousel');
    expect(html).toContain('Источник исследования');
  });
  it('renders the section heading at h4 and the card heading at h5', () => {
    const html = render({ ...PROPS, titleTag: 'h4', itemTitleTag: 'h5' });
    expect(html).toMatch(/<h4[^>]*data-test-id="section-title__title"/);
    expect(html).toMatch(/<h5[^>]*data-test-id="section-leading__card-title"/);
  });

  it('uses h3 for achievements without a section title', () => {
    const html = render({ ...PROPS, title: '' });
    expect(html).toMatch(/<h3[^>]*data-test-id="section-leading__card-title"/);
  });

  it('supports an h1 section title with h3 card headings', () => {
    const html = render({ ...PROPS, titleTag: 'h1' });
    expect(html).toMatch(/<h1[^>]*data-test-id="section-title__title"/);
    expect(html).toMatch(/<h3[^>]*data-test-id="section-leading__card-title"/);
  });

  it('keeps inline markup while sanitizing the heading contents', () => {
    const html = render({ ...PROPS, title: 'Достижения <strong>компании</strong><script>alert(1)</script>' });
    expect(html).toContain('<strong>компании</strong>');
    expect(html).not.toContain('<script>');
  });
});
