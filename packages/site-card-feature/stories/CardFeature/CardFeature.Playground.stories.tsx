import { APPEARANCE, CardFeature, LEADING } from '@ds/site-card-feature';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { CARD_PROPS, EXAMPLE_NUMBER } from './fixtures';
import styles from './styles.module.scss';
import { TEST_IDS } from './testIds';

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
    tag: { control: 'object' },
    onClick: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof CardFeature>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  args: { number: EXAMPLE_NUMBER },
};

export const WithTag: Story = {
  tags: ['dev', 'test'],
  args: { tag: { label: 'Бесплатно', appearance: 'blue' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId(TEST_IDS.root);
    const tag = canvas.getByText('Бесплатно', { exact: true }).parentElement;

    await expect(tag).toBeVisible();
    await expect(tag).toHaveAttribute('data-size', 's');
    await expect(tag).toHaveAttribute('data-role-appearance', 'decor');
    await expect(tag?.parentElement).toBe(card.parentElement);
    await expect(card).not.toContainElement(tag);
  },
};
