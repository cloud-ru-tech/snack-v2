import { HeroWebinar } from '@ds/site-hero';
import type { Meta, StoryObj } from '@storybook/react';

import { Materials as MaterialsDemo } from '../../../demos/HeroWebinar/Materials';
import { RECORD_POSTER } from '../fixtures';

const meta: Meta<typeof HeroWebinar> = {
  title: 'Site/Hero/HeroWebinar/Examples/MaterialsWithoutRecording',
  component: HeroWebinar,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;

export const MaterialsWithoutRecording: StoryObj<typeof HeroWebinar> = {
  name: 'Материалы без записи',
  tags: ['dev', 'test'],
  render: () => <MaterialsDemo poster={RECORD_POSTER} sticky />,
};
