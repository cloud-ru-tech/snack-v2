import { SectionProducts } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';

import { CATEGORIES, DESCRIPTION, PROMO, TITLE } from './fixtures';

const meta: Meta<typeof SectionProducts> = {
  title: 'Site/SectionProducts',
  component: SectionProducts,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    showTabs: true,
    container: 'new',
    title: TITLE,
    description: DESCRIPTION,
    categories: CATEGORIES,
    promo: PROMO,
  },
  argTypes: {
    container: { control: 'radio', options: ['new', 'old'] },
    value: { control: 'select', options: CATEGORIES.map(category => category.value) },
    categories: { control: false },
    promo: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof SectionProducts>;

export const Playground: Story = { tags: ['dev', 'test'] };
export const WithoutTabs: Story = { tags: ['dev', 'test'], args: { showTabs: false } };
export const WithoutPromo: Story = { tags: ['dev', 'test'], args: { promo: undefined } };
export const Empty: Story = { tags: ['dev', 'test'], args: { categories: [], promo: undefined } };
