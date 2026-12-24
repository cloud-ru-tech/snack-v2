// @vitest-environment node
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';

import { SectionTable } from '../src';

test('renders all rows of a long table before hydration', () => {
  const data = Array.from({ length: 11 }, (_, index) => ({ name: 'Строка ' + (index + 1) }));

  const html = renderToStaticMarkup(
    <SectionTable
      container='old'
      data={data}
      columnDefinitions={[{ accessorKey: 'name', header: 'Версия' }]}
      rowAutoHeight
    />,
  );

  expect(html).toContain('role="columnheader"');
  expect(html.match(/role="cell"/g)).toHaveLength(data.length);
  expect(html).toContain('Строка 11');
  expect(html).toContain('data-row-auto-height="true"');
});

test('hides only the header when suppressHeader is set', () => {
  const data = [{ name: 'Linux' }];

  const html = renderToStaticMarkup(
    <SectionTable
      container='old'
      data={data}
      columnDefinitions={[{ accessorKey: 'name', header: 'Версия' }]}
      suppressHeader
    />,
  );

  expect(html).not.toContain('role="columnheader"');
  expect(html).toContain('Linux');
});
