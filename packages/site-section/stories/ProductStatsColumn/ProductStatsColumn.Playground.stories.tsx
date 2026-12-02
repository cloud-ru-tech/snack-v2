import { Button } from '@ds/button';
import { ProductStatsColumn } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { LONG_TARIFF, TARIFF } from '../SectionProducts/fixtures';

const meta: Meta<typeof ProductStatsColumn> = {
  title: 'Site/ProductStatsColumn',
  component: ProductStatsColumn,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { controls: { exclude: ['children'] } },
  args: TARIFF,
  render: args => (
    <div style={{ width: '100%', maxWidth: 400 }}>
      <ProductStatsColumn {...args} />
    </div>
  ),
};

export default meta;
type Story = StoryObj<typeof ProductStatsColumn>;

export const Playground: Story = { tags: ['dev', 'test'] };

export const CustomContent: Story = {
  tags: ['dev', 'test'],
  args: {
    price: <strong>По запросу</strong>,
    period: 'Индивидуальные условия',
    load: 'Для больших проектов',
    children: <Button label='Выбрать тариф' onClick={fn()} />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('По запросу')).toBeVisible();
    await expect(canvas.getByText('Для больших проектов')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Выбрать тариф' }));
  },
};

function ResizableTariff() {
  const [width, setWidth] = useState(400);
  return (
    <>
      <button type='button' onClick={() => setWidth(180)}>
        Узкий контейнер
      </button>
      <button type='button' onClick={() => setWidth(400)}>
        Широкий контейнер
      </button>
      <div style={{ width, maxWidth: '100%' }}>
        <ProductStatsColumn {...TARIFF} />
      </div>
    </>
  );
}

export const ContainerResize: Story = {
  tags: ['dev', 'test'],
  render: () => <ResizableTariff />,
};

export const ScaleLimits: Story = {
  tags: ['dev', 'test'],
  args: {
    resources: [
      { label: 'Больше максимума', value: 150, segments: 100 },
      { label: 'Меньше минимума', value: -10, segments: 0 },
      { label: 'Нет значения', value: NaN, segments: NaN },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const high = canvas.getByRole('meter', { name: 'Больше максимума' });
    const low = canvas.getByRole('meter', { name: 'Меньше минимума' });
    await expect(high).toHaveAttribute('aria-valuenow', '100');
    await expect(high.children.length).toBe(20);
    await expect(low).toHaveAttribute('aria-valuenow', '0');
    await expect(low.children.length).toBe(1);
    await expect(canvas.getByRole('meter', { name: 'Нет значения' })).toHaveAttribute('aria-valuenow', '0');
  },
};

export const LongContent: Story = {
  tags: ['dev', 'test'],
  args: LONG_TARIFF,
  render: args => (
    <div style={{ width: 160 }}>
      <ProductStatsColumn {...args} />
    </div>
  ),
};
