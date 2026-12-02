import { CTA_ACCENT_CARD_SIZE, CtaAccentCard } from '@ds/site-cta-accent-card';
import { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';

import { CARD_PROPS } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof CtaAccentCard> = {
  title: 'Site/CtaAccentCard',
  component: CtaAccentCard,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  args: { ...CARD_PROPS, onClick: fn(), size: CTA_ACCENT_CARD_SIZE.Xl },
  decorators: [
    Story => (
      <div className={styles.playground}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    size: { control: 'select', options: Object.values(CTA_ACCENT_CARD_SIZE) },
    onClick: { table: { disable: true } },
    layoutPresets: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof CtaAccentCard>;

export const Playground: Story = { tags: ['dev', 'test'] };
