import { memo } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { expect, onTestFinished, test } from 'vitest';

import { TabsSegmented } from '../src';

const Glyph = memo(function Glyph({ size }: { size?: number }) {
  return <svg width={size} />;
});

const items = [
  { value: 'component', label: 'Компонент', icon: Glyph },
  { value: 'url', label: 'URL', icon: '/icon.svg' },
  { value: 'image', label: 'Изображение', icon: { src: '/image.svg', alt: 'Логотип' } },
  { value: 'jsx', label: 'JSX', icon: <svg className='custom-icon' /> },
];

test.each([
  ['horizontal', 's', 24],
  ['vertical', 's', 16],
  ['vertical', 'm', 24],
] as const)('renders icon sources in %s tabs of size %s', (orientation, size, iconSize) => {
  // eslint-disable-next-line @cloud-ru/ssr-safe-react/domApi -- Тест монтирует вкладки в jsdom.
  const doc = document.createElement('div');
  const root = createRoot(doc);
  onTestFinished(() => root.unmount());
  flushSync(() => root.render(<TabsSegmented orientation={orientation} size={size} items={items} />));

  expect(doc.querySelector('svg')?.getAttribute('width')).toBe(String(iconSize));
  expect(doc.querySelector('img[src="/icon.svg"]')?.getAttribute('alt')).toBe('');
  const image = doc.querySelector('img[src="/image.svg"]');
  expect(image?.getAttribute('alt')).toBe('Логотип');
  expect(image?.getAttribute('width')).toBe(String(iconSize));
  expect(doc.querySelector('svg.custom-icon')).toBeTruthy();
  expect(Array.from(doc.querySelectorAll('[role="tab"]'), tab => tab.textContent)).toEqual(
    items.map(item => item.label),
  );
});
