import { CONTAINER, PARTNERS_TEST_IDS, SectionPartners } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, within } from 'storybook/test';

import { PARTNERS, SECTION_PROPS } from './fixtures';

const meta: Meta<typeof SectionPartners> = {
  title: 'Site/Section/SectionPartners',
  component: SectionPartners,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: { ...SECTION_PROPS, 'data-test-id': PARTNERS_TEST_IDS.root, onChange: fn() },
  argTypes: {
    container: { control: 'radio', options: Object.values(CONTAINER) },
    defaultValue: { control: 'select', options: PARTNERS.map(item => item.value) },
    value: { table: { disable: true } },
    onChange: { table: { disable: true } },
  },
  render: args => <SectionPartners key={args.defaultValue} {...args} />,
};

export default meta;
type Story = StoryObj<typeof SectionPartners>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  play: async ({ args, canvasElement }) => {
    await expect(within(canvasElement).getByTestId(args['data-test-id'] ?? PARTNERS_TEST_IDS.root)).toBeVisible();
  },
};
