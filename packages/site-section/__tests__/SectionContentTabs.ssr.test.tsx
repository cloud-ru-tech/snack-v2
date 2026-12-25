// @vitest-environment node
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';

import { SectionContentTabs } from '../src';

test('renders the section title and the first available text panel before hydration', () => {
  const items = [
    { value: 'image', label: 'Схема', disabled: true, media: { type: 'image' as const, src: '/schema.png', alt: '' } },
    {
      value: 'text',
      label: 'Обзор',
      caption: {
        title: 'Возможности',
        descriptions: ['<b>Начало</b>', '<i>Продолжение</i>'],
        link: { label: 'Документация', href: '/docs' },
      },
    },
  ];

  const html = renderToStaticMarkup(
    <SectionContentTabs title='Сервисы' container='old' items={items} defaultValue='image' />,
  );
  const selectedTab = html.match(/<button\b[^>]*aria-selected="true"[^>]*>.*?<\/button>/s)?.[0];
  const tabId = selectedTab?.match(/\sid="([^"]+)"/)?.[1];
  const captionId = selectedTab?.match(/aria-describedby="([^"]+)"/)?.[1];
  const panel = html.match(/<div\b[^>]*role="tabpanel"[^>]*>/)?.[0];

  expect(html).toContain('Сервисы');
  expect(selectedTab).toContain('Обзор');
  expect(tabId).toBeTruthy();
  expect(panel).toContain(`aria-labelledby="${tabId}"`);
  expect(captionId).toBeTruthy();
  expect(html).toContain(`id="${captionId}"`);
  expect(html).toContain('Возможности');
  expect(html).toContain('<b>Начало</b>');
  expect(html).toContain('<i>Продолжение</i>');
  expect(html).toContain('href="/docs"');
  expect(html).toContain('Документация');
  expect(html).not.toContain('/schema.png');
});
