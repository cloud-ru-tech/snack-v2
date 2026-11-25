import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';

import { renderIcon } from '../src';

test('keeps the original JSX element unless the caller requests a component size', () => {
  function Glyph({ size }: { size: number }) {
    return <svg width={size} />;
  }
  const icon = <Glyph size={12} />;
  expect(renderIcon(icon, 40)).toBe(icon);
  expect(renderIcon(icon, 40, { resizeElement: true })).toMatchObject({ type: Glyph, props: { size: 40 } });

  const svg = <svg width={12} />;
  const fragment = <>{icon}</>;
  expect(renderIcon(svg, 40, { resizeElement: true })).toBe(svg);
  expect(renderIcon(fragment, 40, { resizeElement: true })).toBe(fragment);
});

test('applies the icon class to images, components and each element inside nested fragments', () => {
  const options = { className: 'feature-icon' };
  function Glyph({ className, size }: { className?: string; size?: number }) {
    return <svg className={className} width={size} />;
  }

  const markup = renderToStaticMarkup(
    <>
      {renderIcon('/url.svg', 32, options)}
      {renderIcon({ src: '/image.svg', alt: 'Логотип' }, 32, options)}
      {renderIcon(Glyph, 32, options)}
      {renderIcon(<Glyph className='custom' size={12} />, 32, { ...options, resizeElement: true })}
      {renderIcon(
        <>
          <svg className='first' />
          <>
            <svg className='second' />
          </>
        </>,
        32,
        options,
      )}
    </>,
  );
  const doc = new DOMParser().parseFromString(markup, 'text/html');

  expect(doc.querySelectorAll('img.feature-icon')).toHaveLength(2);
  expect(doc.querySelectorAll('svg.feature-icon[width="32"]')).toHaveLength(2);
  expect(doc.querySelector('svg.custom.feature-icon')).not.toBeNull();
  expect(doc.querySelector('svg.first.feature-icon')).not.toBeNull();
  expect(doc.querySelector('svg.second.feature-icon')).not.toBeNull();
});

test('applies the requested size and class to a component inside nested fragments', () => {
  function Glyph({ className, size }: { className?: string; size?: number }) {
    return <svg className={className} width={size} />;
  }

  const icon = (
    <>
      <>
        <Glyph className='custom' size={12} />
      </>
    </>
  );
  const markup = renderToStaticMarkup(renderIcon(icon, 32, { className: 'artwork', resizeElement: true }));
  const doc = new DOMParser().parseFromString(markup, 'text/html');
  expect(doc.querySelector('svg.custom.artwork')?.getAttribute('width')).toBe('32');
});
