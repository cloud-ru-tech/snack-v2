// @vitest-environment node
import { AdaptiveProvider } from '@ds/adaptive';
import { RootThemeProvider } from '@ds/theme';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { HeroMain, HeroMainProps } from '../src';

const PROPS: HeroMainProps = {
  title: 'Облачные технологии',
  backgroundImage: '/background.png',
  promos: [
    {
      id: 'cloud',
      title: 'Облако для бизнеса',
      description: 'Инфраструктура для проектов',
      image: '/cloud.png',
      href: '/cloud',
      target: '_blank',
    },
    { id: 'bonus', title: 'Бонусы', onClick: () => undefined },
    { id: 'compute', title: 'Вычисления', disabled: true, href: '/compute' },
    { id: 'additional', title: 'Дополнительные услуги' },
  ],
};

function render(props: HeroMainProps, layoutType: 'desktop' | 'tablet' | 'mobile' = 'desktop') {
  return renderToStaticMarkup(
    <RootThemeProvider value={{ colorScheme: 'light' }}>
      <AdaptiveProvider layoutType={layoutType}>
        <HeroMain {...props} />
      </AdaptiveProvider>
    </RootThemeProvider>,
  );
}

describe('HeroMain SSR', () => {
  it('renders title, background and promo data before browser measurements', () => {
    const html = render(PROPS);

    expect(html).toContain('Облачные технологии');
    expect(html.match(/<h[1-6]\b/g)).toEqual(['<h1']);
    expect(html).toContain('src="/background.png"');
    expect(html).toContain('src="/cloud.png"');
    expect(html).toContain('Облако для бизнеса');
    expect(html).toContain('Инфраструктура для проектов');
    expect(html).toContain('Дополнительные услуги');
    expect(html.match(/data-test-id="hero-main__page"/g)).toHaveLength(2);
  });

  it('keeps the hero dark without changing its light page', () => {
    const html = render(PROPS);

    expect(html).toMatch(/class="[^"]*\bsn-light\b/);
    expect(html).toMatch(/class="[^"]*\bsn-dark\b/);
  });

  it('uses native link and button semantics and protects new-window links', () => {
    const html = render(PROPS);

    expect(html).toContain('href="/cloud"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('type="button"');
    expect(html).toContain('aria-disabled="true"');
  });

  it('can hide the details label for an individual promo', () => {
    const html = render({
      title: 'Главная',
      promos: [
        { id: 'first', title: 'Первое предложение', href: '/first', showButton: false },
        { id: 'second', title: 'Второе предложение', href: '/second' },
      ],
    });

    expect(html).toContain('href="/first"');
    expect(html).toContain('href="/second"');
    expect(html.match(/hero-main__promo-more/g)).toHaveLength(1);
  });

  it('omits navigation controls for one page', () => {
    const html = render({ ...PROPS, promos: PROPS.promos?.slice(0, 1) });

    expect(html).not.toContain('hero-main__previous');
    expect(html).not.toContain('hero-main__next');
    expect(html).not.toContain('hero-main__pagination');
  });

  it('supports a title-only hero with custom attributes', () => {
    const html = render({
      title: 'Главная',
      id: 'home',
      className: 'custom-hero',
      'data-test-id': 'custom-id',
    });

    expect(html).toContain('Главная');
    expect(html).toContain('id="home"');
    expect(html).toContain('custom-hero');
    expect(html).toContain('data-test-id="custom-id"');
    expect(html).not.toContain('hero-main__background');
    expect(html).not.toContain('hero-main__carousel');
  });

  it('includes optional content and limits offers to the first six', () => {
    const html = render({
      title: 'Главная',
      subtitle: 'Облачные сервисы',
      actions: <a href='/calculator'>Рассчитать стоимость</a>,
      facts: [{ value: 'Tier III', caption: 'Дата-центры' }],
      promos: Array.from({ length: 7 }, (_, i) => ({ id: String(i), title: `Promo number ${i + 1}` })),
    });

    expect(html).toContain('Облачные сервисы');
    expect(html).toContain('href="/calculator"');
    expect(html).toContain('<dt>Дата-центры</dt><dd>Tier III</dd>');
    expect(html).toContain('Promo number 6');
    expect(html).not.toContain('Promo number 7');
  });

  it('sanitizes inline markup in the main title', () => {
    const html = render({ title: 'Облако <em>для бизнеса</em><script>alert(1)</script>' });

    expect(html).toContain('<em>для бизнеса</em>');
    expect(html).not.toContain('<script');
  });

  it('sanitizes inline markup in a promo title', () => {
    const html = render({
      title: 'Главная',
      promos: [{ id: 'cloud', title: 'Облако<br>для бизнеса<script>alert(1)</script>', href: '/cloud' }],
    });

    expect(html).toContain('Облако<br>для бизнеса');
    expect(html).not.toContain('<script');
    expect(html).toContain('aria-label="Облако для бизнеса"');
  });
});
