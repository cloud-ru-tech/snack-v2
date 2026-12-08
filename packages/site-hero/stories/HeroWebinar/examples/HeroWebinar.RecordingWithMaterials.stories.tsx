import { HeroWebinar } from '@ds/site-hero';
import type { Meta, StoryObj } from '@storybook/react';

import { Materials as MaterialsDemo } from '../../../demos/HeroWebinar/Materials';
import { WEBINAR } from '../fixtures';

const meta: Meta<typeof HeroWebinar> = {
  title: 'Site/Hero/HeroWebinar/Examples/RecordingWithMaterials',
  component: HeroWebinar,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;

export const RecordingWithMaterials: StoryObj<typeof HeroWebinar> = {
  name: 'Запись с таймкодом и материалами',
  tags: ['dev', 'test'],
  render: () => <MaterialsDemo video={WEBINAR.video} startTime={2} sticky />,
};
