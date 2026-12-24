// @vitest-environment node
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';

import { SectionAccordion, SectionBenefits, SectionTariffs } from '../src';

test('renders FAQ questions and collapsed answers before hydration', () => {
  const items = [
    { title: 'С чего начать?', description: '<p>Откройте <a href="/docs">документацию</a></p>' },
    { title: 'С чего начать?', description: <p>Создайте проект</p> },
  ];

  const html = renderToStaticMarkup(
    <SectionAccordion title='Ответы на вопросы' items={items} expandedDefault={['accordion-item-С чего начать?-1']} />,
  );

  expect(html.match(/<h2\b/g)).toHaveLength(1);
  expect(html.match(/<h3[^>]*><button\b/g)).toHaveLength(2);
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain('aria-expanded="true"');
  expect(html.match(/ inert=/g)).toHaveLength(1);
  expect(html).toContain('href="/docs"');
  expect(html).toContain('Создайте проект');
});

test('only renders a heading for a benefit that requests one', () => {
  const html = renderToStaticMarkup(
    <SectionBenefits
      container='old'
      title='Преимущества'
      items={[
        { id: 'cloud', title: 'Облачные сервисы', titleTag: 'h3' },
        { id: 'network', title: 'Сетевые сервисы' },
      ]}
    />,
  );

  expect(html).toMatch(/<h3[^>]*>Облачные сервисы<\/h3>/);
  expect(html).toMatch(/<span[^>]*>Сетевые сервисы<\/span>/);
});

test('renders static parameters while waiting for the tariff price', () => {
  const plan = {
    id: 'compute',
    type: 'detailed' as const,
    loading: true,
    keepParametersVisible: true,
    price: '700 ₽',
    parameters: [{ label: 'Объём RAM', value: '4 ГБ' }],
  };

  const html = renderToStaticMarkup(<SectionTariffs container='old' cards={[plan]} />);

  expect(html).toContain('Объём RAM');
  expect(html).toContain('4 ГБ');
  expect(html).not.toContain(plan.price);
});
