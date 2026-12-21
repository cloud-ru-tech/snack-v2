import { CONTAINER, SECTION_COLORS, SectionLeading } from '@ds/site-section';
import { SECTION_TITLE_TYPE } from '@ds/site-section-title';
import { Meta } from '@storybook/react';

import { ITEMS } from './fixtures';

export const settings: Meta<typeof SectionLeading> = {
  component: SectionLeading,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    container: CONTAINER.New,
    title: 'Заголовок',
    items: ITEMS,
    footerDescription: 'Сноска',
    titleTag: 'h2',
    backgroundColor: SECTION_COLORS.NeutralBackground,
  },
  argTypes: {
    container: { control: 'radio', options: Object.values(CONTAINER) },
    backgroundColor: { control: 'select', options: Object.values(SECTION_COLORS) },
    titleTag: { control: 'radio', options: ['h1', 'h2', 'h3', 'h4'] },
    titleType: { control: 'radio', options: Object.values(SECTION_TITLE_TYPE) },
    items: { control: 'object' },
  },
  render: args => <SectionLeading {...args} />,
};
