import { forwardRef, lazy, memo } from 'react';
import { expect, test } from 'vitest';

import { isIconComponent } from '../src';

test('recognizes icon constructors and leaves rendered nodes alone', () => {
  function Glyph() {
    return <svg />;
  }
  const WithRef = forwardRef<SVGSVGElement>((_, ref) => <svg ref={ref} />);

  for (const component of [Glyph, WithRef, memo(WithRef), lazy(async () => ({ default: Glyph }))]) {
    expect(isIconComponent(component)).toBe(true);
  }
  expect(isIconComponent(<Glyph />)).toBe(false);
  expect(
    isIconComponent(
      <>
        <Glyph />
      </>,
    ),
  ).toBe(false);
  expect(isIconComponent([<Glyph key='icon' />])).toBe(false);
  expect(isIconComponent('/icon.svg')).toBe(false);
  expect(isIconComponent(null)).toBe(false);
});
