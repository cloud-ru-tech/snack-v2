import { BENEFITS_TEST_IDS } from '@ds/site-section';
import { StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { settings, StoryProps } from './storySettings';

const meta = { ...settings, title: 'Site/Section/SectionBenefits' };

export default meta;
type Story = StoryObj<StoryProps>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByTestId(BENEFITS_TEST_IDS.root)).toBeVisible();
    await expect(canvas.getAllByTestId(BENEFITS_TEST_IDS.card)).toHaveLength(9);
  },
};
