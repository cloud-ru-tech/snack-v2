import { APPEARANCE } from '@ds/site-card-feature';
import { CONTAINER, SectionBenefits, SectionBenefitsProps } from '@ds/site-section';
import { Meta } from '@storybook/react';
import { fn } from 'storybook/test';

import { DESCRIPTION, ITEMS, TABS, TITLE, withStoryIcons } from './fixtures';

export type StoryProps = SectionBenefitsProps & { showIcons: boolean };

export const settings: Meta<StoryProps> = {
  component: SectionBenefits,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    container: CONTAINER.New,
    title: TITLE,
    description: DESCRIPTION,
    items: ITEMS,
    tabBarItems: TABS,
    showIcons: true,
    appearance: APPEARANCE.Filled,
    columns: 3,
    onTabBarChange: fn(),
  },
  argTypes: {
    container: { control: 'radio', options: Object.values(CONTAINER) },
    items: { control: 'object' },
    appearance: { control: 'radio', options: Object.values(APPEARANCE) },
    columns: { control: { type: 'number', min: 1, max: 4, step: 1 } },
    layoutPresets: { control: 'object' },
    tabBarItems: { control: 'object' },
    tabBarValue: { table: { disable: true } },
    defaultTabBarValue: { control: 'select', options: TABS.map(tab => tab.value) },
    showIcons: { name: '[Stories]: showIcons', control: 'boolean' },
    background: { control: 'object' },
    containerBackground: { control: 'object' },
  },
  render: ({ showIcons, items, ...args }) => (
    <SectionBenefits key={args.defaultTabBarValue} {...args} items={withStoryIcons(items, showIcons)} />
  ),
};
