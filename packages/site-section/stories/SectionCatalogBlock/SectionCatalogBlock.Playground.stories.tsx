import { CONTAINER, SectionCatalogBlock } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { CatalogExample } from './CatalogExample';
import { CATEGORIES, DESCRIPTION, FOOTER, LIST, TITLE } from './fixtures';

const meta: Meta<typeof SectionCatalogBlock> = {
  title: 'Site/SectionCatalogBlock',
  component: SectionCatalogBlock,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    showFilter: true,
    container: CONTAINER.New,
    title: TITLE,
    description: DESCRIPTION,
    categories: CATEGORIES,
    footer: FOOTER,
  },
  argTypes: {
    container: { control: 'radio', options: Object.values(CONTAINER) },
    categories: { control: 'object' },
    selectedCategory: { control: 'object' },
    footer: { control: 'object' },
  },
  render: args => <CatalogExample {...args} />,
};

export default meta;
type Story = StoryObj<typeof SectionCatalogBlock>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('tab', { name: 'Популярное' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  },
};

export const WithoutFilter: Story = {
  tags: ['dev', 'test'],
  args: { showFilter: false },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('tablist')).not.toBeInTheDocument();
    await expect(within(canvasElement).getByTestId('card-products-0')).toHaveAttribute('href', '#products-0');
  },
};

export const Empty: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [{ id: 'empty', label: 'Результаты поиска', list: [] }],
    emptyState: 'Ничего не найдено',
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Ничего не найдено')).toBeVisible();
    await expect(within(canvasElement).queryByTestId('card-products-0')).not.toBeInTheDocument();
  },
};

export const CustomCard: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [{ ...CATEGORIES[0], list: LIST.slice(0, 1) }],
    renderItem: item => <a href={item.href}>{item.title} — своя карточка продукта</a>,
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole('link', { name: /своя карточка продукта/ })).toHaveLength(4);
  },
};
