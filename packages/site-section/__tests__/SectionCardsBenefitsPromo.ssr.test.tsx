// @vitest-environment node
import { AdaptiveProvider } from '@ds/adaptive';
import { AiAssistantSVG } from '@ds/icons/interface/web';
import { COLOR_SCHEME, ColorScheme, RootThemeProvider } from '@ds/theme';
import { forwardRef, memo } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SectionCardsBenefitsPromo, SectionCardsBenefitsPromoProps } from '../src';

const PROPS: SectionCardsBenefitsPromoProps = {
  title: 'Доступные облачные сервисы',
  description: 'Почему мы',
  id: 'about',
  items: [
    {
      icon: AiAssistantSVG,
      title: 'Помощник',
      description: 'Ответы <a href="/docs">в документации</a>',
      link: '/assistant',
      background: '/pattern.webp',
    },
  ],
};

function render(props: SectionCardsBenefitsPromoProps, colorScheme: ColorScheme = COLOR_SCHEME.Light) {
  return renderToStaticMarkup(
    <RootThemeProvider value={{ colorScheme }}>
      <AdaptiveProvider layoutType='mobile'>
        <SectionCardsBenefitsPromo {...props} />
      </AdaptiveProvider>
    </RootThemeProvider>,
  );
}

describe('SectionCardsBenefitsPromo SSR', () => {
  it('renders legacy data, links and a component icon before effects', () => {
    const html = render(PROPS);

    expect(html).toContain('id="about"');
    expect(html).toContain('Почему мы');
    expect(html).toContain('Доступные облачные сервисы');
    expect(html).toContain('href="/assistant"');
    expect(html).toContain('href="/docs"');
    expect(html).toContain('src="/pattern.webp"');
    expect(html).toContain('<svg');
    expect(html).toContain('data-layout-type="mobile"');
  });

  it('renders a base section description on its own and forwards the container', () => {
    const html = render({ items: [], description: 'Условия программы', container: 'old' });

    expect(html).toContain('Условия программы');
    expect(html).toContain('data-container="old"');
    expect(html).not.toContain('<h2');
  });

  it.each([COLOR_SCHEME.Light, COLOR_SCHEME.Dark])('renders a dark container on a %s page in SSR', colorScheme => {
    const html = render(PROPS, colorScheme);
    const section = html.slice(html.indexOf('<section'));
    const schemes = section.match(/\bsn-(light|dark)\b/g);

    expect(schemes?.slice(0, 2)).toEqual([`sn-${colorScheme}`, 'sn-dark']);
  });

  it('accepts element and image icons in the same item format', () => {
    const html = render({
      ...PROPS,
      items: [
        { ...PROPS.items[0], icon: <AiAssistantSVG /> },
        { ...PROPS.items[0], icon: '/icon.svg' },
        { ...PROPS.items[0], icon: { src: '/partner.svg', alt: 'Партнёр' } },
      ],
    });

    expect(html).toContain('<svg');
    expect(html).toContain('src="/icon.svg"');
    expect(html).toMatch(/data-test-id="benefits-card-promo__icon"><img[^>]+src="\/partner.svg"[^>]+alt="Партнёр"/);
    expect(html.match(/data-test-id="benefits-card-promo"/g)).toHaveLength(3);
  });

  it('does not invent a more button or truncate items for legacy callers', () => {
    const html = render({ ...PROPS, items: Array.from({ length: 8 }, () => PROPS.items[0]) });

    expect(html.match(/data-test-id="benefits-card-promo"/g)).toHaveLength(8);
    expect(html).not.toContain('section-basic__more-button');
  });

  it('renders optional footer and an empty list without placeholders', () => {
    const html = render({ ...PROPS, items: [], moreButton: { label: 'Все преимущества', href: '/benefits' } });

    expect(html).not.toContain('data-test-id="benefits-card-promo"');
    expect(html).toContain('Все преимущества');
    expect(html).toContain('href="/benefits"');
  });
  it('uses the selected heading level and forwards support attributes', () => {
    const html = render({ ...PROPS, titleTag: 'h1', className: 'custom-section', 'aria-label': 'Преимущества' });
    expect(html).toContain('<h1');
    expect(html).toContain('<h3');
    expect(html).toContain('custom-section');
    expect(html).toContain('aria-label="Преимущества"');
  });

  it('preserves fragment icons and supports memo and forwardRef components', () => {
    const MemoIcon = memo(AiAssistantSVG);
    const RefIcon = forwardRef<SVGSVGElement, { className?: string; size?: number }>(({ size, className }, ref) => (
      <svg ref={ref} className={className} width={size} height={size} />
    ));
    const html = render({
      ...PROPS,
      items: [
        <>
          <>
            <RefIcon className='custom' size={12} />
          </>
        </>,
        MemoIcon,
        RefIcon,
      ].map(icon => ({ ...PROPS.items[0], icon })),
    });
    expect(html.match(/<svg/g)).toHaveLength(3);
    expect(html).toMatch(/<svg[^>]*class="custom [^"]+"[^>]*width="32"[^>]*height="32"/);
  });

  it('sanitizes card descriptions while preserving rich text and links', () => {
    const html = render({
      ...PROPS,
      items: [
        { ...PROPS.items[0], description: '<mark>Акцент</mark><script>alert(1)</script><a href="/docs">Документы</a>' },
      ],
    });
    expect(html).toContain('<mark>Акцент</mark>');
    expect(html).toContain('href="/docs"');
    expect(html).not.toContain('<script>');
  });
});
