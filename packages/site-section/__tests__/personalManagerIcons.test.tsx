import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';

import { PersonalManagerBenefit } from '../src/components/SectionPersonalManager/components/PersonalManagerBenefit';

function Glyph({ size }: { size?: number }) {
  return <svg width={size} />;
}

test('renders manager benefit icons at 40px and exposes meaningful image descriptions', () => {
  const html = renderToStaticMarkup(
    <>
      <PersonalManagerBenefit id='component' content='Компонент' icon={Glyph} />
      <PersonalManagerBenefit id='jsx' content='JSX' icon={<Glyph size={12} />} />
      <PersonalManagerBenefit id='url' content='URL' icon='/icon.svg' />
      <PersonalManagerBenefit id='image' content='Изображение' icon={{ src: '/image.svg', alt: 'Партнёр' }} />
    </>,
  );
  const doc = new DOMParser().parseFromString(html, 'text/html');

  expect(Array.from(doc.querySelectorAll('svg'), svg => svg.getAttribute('width'))).toEqual(['40', '40']);
  const decorative = doc.querySelector('img[src="/icon.svg"]');
  expect(decorative?.getAttribute('alt')).toBe('');
  expect(decorative?.closest('[aria-hidden="true"]')).toBeTruthy();
  const named = doc.querySelector('img[src="/image.svg"]');
  expect(named?.getAttribute('alt')).toBe('Партнёр');
  expect(named?.getAttribute('width')).toBe('40');
  expect(named?.closest('[aria-hidden="true"]')).toBeNull();
});
