import { HeroWebinar } from '@ds/site-hero';
import type { Meta, StoryObj } from '@storybook/react';

import { Registration as RegistrationDemo } from '../../../demos/HeroWebinar/Registration';
import { POSTER } from '../fixtures';

const meta: Meta<typeof HeroWebinar> = {
  title: 'Site/Hero/HeroWebinar/Examples/Registration',
  component: HeroWebinar,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;

export const Registration: StoryObj<typeof HeroWebinar> = {
  name: 'Регистрация на вебинар',
  tags: ['!dev', 'test'],
  render: () => <RegistrationDemo poster={POSTER} sticky />,
};
