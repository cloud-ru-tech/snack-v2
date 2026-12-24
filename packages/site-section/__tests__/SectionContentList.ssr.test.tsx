// @vitest-environment node
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';

import { SectionContentList, TEST_IDS } from '../src';

test('renders a standalone list with a section heading and a link in the item title', () => {
  const items = [
    { title: 'Каталог', titleLink: { href: '/products' }, description: '<p>Сервисы</p>' },
    { title: 'Поддержка' },
  ];

  const html = renderToStaticMarkup(<SectionContentList container='old' title='Облако' items={items} />);

  expect(html).toMatch(/<h2[^>]*>Облако<\/h2>/);
  expect(html).toMatch(/<h3[^>]*><a[^>]*href="\/products"[^>]*>Каталог<\/a><\/h3>/);
  expect(html).toMatch(/<h3[^>]*>Поддержка<\/h3>/);
  expect(html).toContain('<p>Сервисы</p>');
  expect(html).not.toContain(TEST_IDS.contentLayout);
  expect(html).not.toContain(TEST_IDS.media);
});
