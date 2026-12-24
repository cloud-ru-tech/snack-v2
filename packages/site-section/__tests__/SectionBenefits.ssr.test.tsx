// @vitest-environment node
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';

import { SectionBenefits } from '../src';

test('renders the footnote and all native action links before hydration', () => {
  const buttons = [
    { label: 'Каталог', href: '/catalog', target: '_blank' as const },
    { label: 'Помощь', href: '/help' },
  ];

  const html = renderToStaticMarkup(
    <SectionBenefits
      container='old'
      items={[{ id: 'one', title: 'Облако', leading: 'number', number: 1, 'data-test-id': 'item' }]}
      footnote='<p>Примечание</p>'
      buttons={buttons}
    />,
  );

  expect(html).toContain('Примечание');
  expect(html.indexOf('Облако')).toBeLessThan(html.indexOf('Примечание'));
  expect(html.indexOf('Примечание')).toBeLessThan(html.indexOf('Каталог'));
  expect(html).toMatch(/<a(?=[^>]*href="\/catalog")(?=[^>]*target="_blank")/);
  expect(html).toContain('href="/help"');
});
