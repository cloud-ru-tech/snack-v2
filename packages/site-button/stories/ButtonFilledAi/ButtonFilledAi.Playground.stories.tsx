import { ButtonFilledAi } from '@ds/site-button';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, within } from 'storybook/test';

const meta: Meta<typeof ButtonFilledAi> = {
  title: 'Site/Button/ButtonFilledAi',
  component: ButtonFilledAi,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'centered' },
  args: { appearance: 'gradient', size: 'm', onClick: fn() },
  argTypes: {
    appearance: { control: 'radio', options: ['gradient', 'neutral'] },
    size: { control: 'radio', options: ['s', 'm', 'l'] },
  },
};
export default meta;
export const Playground: StoryObj<typeof ButtonFilledAi> = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId('button-filled-ai')).toBeVisible();
  },
};
