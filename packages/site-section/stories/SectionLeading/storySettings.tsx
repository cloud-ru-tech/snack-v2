import { SECTION_COLORS, SectionLeading } from '@ds/site-section';
import { Meta } from '@storybook/react';

import { ITEMS } from './fixtures';

export const settings: Meta<typeof SectionLeading> = {
  component: SectionLeading,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Заголовок',
    items: ITEMS,
    footerDescription: 'Сноска',
    titleTag: 'h2',
    backgroundColor: SECTION_COLORS.NeutralBackground,
  },
  argTypes: {
    backgroundColor: { control: 'select', options: Object.values(SECTION_COLORS) },
    titleTag: { control: 'radio', options: ['h1', 'h2', 'h3', 'h4'] },
    items: { control: 'object' },
  },
  render: args => <SectionLeading {...args} />,
};
