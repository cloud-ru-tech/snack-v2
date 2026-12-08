// @vitest-environment node
import { createElement, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { BannerButton, BannerPrimary, BannerSecondary, BannerTertiary, TEST_IDS } from '../src';

describe('banner actions', () => {
  it.each(['#details', '../catalog', '//example.org', 'https://example.org', 'mailto:team@example.org', 'tel:+123'])(
    'preserves the supported destination %s',
    href => {
      const html = renderToStaticMarkup(<BannerTertiary title='Сервисы' button={{ label: 'Открыть', href }} />);
      expect(html).toContain(`href="${href}"`);
    },
  );

  it('passes a named target to the link', () => {
    const html = renderToStaticMarkup(
      <BannerTertiary title='Сервисы' button={{ label: 'Условия', href: '/terms', target: 'partner' }} />,
    );
    expect(html).toContain('target="partner"');
  });

  it('uses the supplied button test ID and defaults the other button to its slot ID', () => {
    const html = renderToStaticMarkup(
      <BannerPrimary
        title='Сервисы'
        buttons={[
          { label: 'Открыть', href: '/services', 'data-test-id': 'custom-action' },
          { label: 'Выбрать', onClick: vi.fn() },
        ]}
      />,
    );
    expect(html).toContain('data-test-id="custom-action"');
    expect(html).toContain(`data-test-id="${TEST_IDS.buttonSecondary}"`);
    expect(html).not.toContain(`data-test-id="${TEST_IDS.buttonPrimary}"`);
  });

  it('defaults a null target from CMS data to the current context', () => {
    const button: BannerButton = JSON.parse('{"label":"Условия","href":"/terms","target":null}');
    const html = renderToStaticMarkup(<BannerTertiary title='Сервисы' button={button} />);
    expect(html).toContain('href="/terms"');
    expect(html).toContain('target="_self"');
    expect(html).not.toContain('rel=');
  });

  it('omits buttons when none are provided or their actions are invalid', () => {
    const withoutButtons = renderToStaticMarkup(<BannerPrimary title='Сервисы' />);
    const invalidActions = renderToStaticMarkup(
      <BannerSecondary title='Сервисы' buttons={[{ label: ' ', href: '/terms' }, { label: 'Условия' }]} />,
    );
    expect(withoutButtons).not.toContain(TEST_IDS.buttonPrimary);
    expect(invalidActions).not.toContain(TEST_IDS.buttonPrimary);
    expect(invalidActions).not.toContain(TEST_IDS.buttonSecondary);
  });

  it.each(['javascript:', 'data:text/plain,example', 'https://[', '  '])(
    'discards an invalid destination, preserving a separate click action (%s)',
    href => {
      const html = renderToStaticMarkup(
        <BannerPrimary
          title='Сервисы'
          buttons={[
            { label: 'Перейти', href },
            { label: 'Выбрать', href, onClick: vi.fn() },
          ]}
        />,
      );
      expect(html).not.toContain('href=');
      expect(html).not.toContain(TEST_IDS.buttonPrimary);
      expect(html).toContain('<button');
      expect(html).toContain(TEST_IDS.buttonSecondary);
    },
  );
});

describe('banner tips', () => {
  it('omits the disclosure and question button for empty descriptions', () => {
    const html = renderToStaticMarkup(
      <BannerPrimary title='Сервисы' erid={{ tip: createElement(Fragment) }} tags={[{ label: 'Курсы', tip: '   ' }]} />,
    );
    expect(html).not.toContain(TEST_IDS.erid);
    expect(html).not.toContain(TEST_IDS.tagTooltip);
  });

  it('preserves zero as a description', () => {
    const html = renderToStaticMarkup(
      <BannerPrimary title='Сервисы' erid={{ tip: 0 }} tags={[{ label: 'Стоимость', tip: 0 }]} />,
    );
    expect(html).toContain(TEST_IDS.erid);
    expect(html).toContain(TEST_IDS.tagTooltip);
  });
});
