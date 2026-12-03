import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, within } from 'storybook/test';

import { TariffsDemo, TariffsDemoProps } from '../../demos/tariffs/TariffsDemo';
import styles from './styles.module.scss';

const meta: Meta<TariffsDemoProps> = {
  title: 'Site/Section/SectionTariffs',
  component: TariffsDemo,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    container: 'new',
    navigation: 'horizontal',
    showNavigation: true,
    showPeriod: false,
    empty: false,
    status: 'success',
    onTabBarChange: fn(),
    onConnect: fn(),
  },
  render: args => (
    <div className={styles.fullscreen}>
      <TariffsDemo {...args} />
    </div>
  ),
  argTypes: {
    showPeriod: { if: { arg: 'navigation', eq: 'horizontal' } },
    navigation: { control: 'radio', options: ['horizontal', 'vertical'] },
    container: { control: 'radio', options: ['new', 'old'] },
    status: { control: 'radio', options: ['success', 'loading', 'error'] },
    cards: { control: 'object' },
    filters: { control: false },
    tabBarItems: { control: false },
  },
};
export default meta;
export const Playground: StoryObj<TariffsDemoProps> = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId('section-tariffs')).toBeVisible();
  },
};
