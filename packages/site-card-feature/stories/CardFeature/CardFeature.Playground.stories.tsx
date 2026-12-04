import { APPEARANCE, CardFeature, LEADING } from '@ds/site-card-feature';
import { Meta, StoryObj } from '@storybook/react';

import { CARD_PROPS, EXAMPLE_NUMBER } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof CardFeature> = {
  title: 'Site/CardFeature',
  component: CardFeature,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  args: CARD_PROPS,
  decorators: [
    Story => (
      <div className={styles.playground}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    appearance: { control: 'select', options: Object.values(APPEARANCE) },
    leading: { control: 'select', options: Object.values(LEADING) },
    showIcon: { if: { arg: 'leading', eq: LEADING.Icon } },
    icon: { if: { arg: 'leading', eq: LEADING.Icon } },
    number: { if: { arg: 'leading', eq: LEADING.Number } },
    onClick: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof CardFeature>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  args: { number: EXAMPLE_NUMBER },
};
