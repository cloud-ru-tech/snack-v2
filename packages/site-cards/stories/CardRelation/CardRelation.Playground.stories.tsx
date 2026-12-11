import { CARD_RELATION_TYPE, CardRelation, CardRelationProps } from '@ds/site-cards';
import { Meta, StoryContext, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { UPCOMING } from './fixtures';
import styles from './styles.module.scss';

type PlaygroundArgs = CardRelationProps & {
  date?: string;
  dateHint?: string;
  participantsCount?: number;
  hasRecording?: boolean;
};

const meta: Meta<PlaygroundArgs> = {
  title: 'Site/CardRelation',
  component: CardRelation,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  args: { ...UPCOMING, hasRecording: true },
  argTypes: {
    type: { control: 'select', options: Object.values(CARD_RELATION_TYPE) },
    actionLabel: { control: 'text' },
    target: { control: 'select', options: ['_self', '_blank'] },
    date: { control: 'text', if: { arg: 'type', eq: 'eventUpcoming' } },
    dateHint: { if: { arg: 'type', eq: 'eventUpcoming' } },
    participantsCount: { control: { type: 'number', min: 0 }, if: { arg: 'type', eq: 'eventUpcoming' } },
    hasRecording: { if: { arg: 'type', eq: 'eventPast' } },
    titleTag: { control: 'select', options: ['h2', 'h3', 'h4', 'h5', 'h6'] },
  },
  decorators: [
    Story => (
      <div className={styles.preview}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  play: async ({ args, canvasElement }: StoryContext<PlaygroundArgs>) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: args.title })).toBeVisible();
    await expect(canvas.getByRole('link')).toHaveAttribute('href', args.href);
  },
};
