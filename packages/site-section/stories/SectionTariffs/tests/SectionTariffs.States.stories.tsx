import { LAYOUT_TYPE } from '@ds/adaptive';
import { ChildThemeProvider, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { LayoutScope, StoryTable } from '#storybook/components';

import { TariffsDemo, TariffsDemoProps } from '../../../demos/tariffs/TariffsDemo';
import { CARD_VARIANTS, LAYOUTS } from '../fixtures';
import styles from '../styles.module.scss';

const meta: Meta<TariffsDemoProps> = {
  title: 'Site/Section/SectionTariffs/Tests',
  component: TariffsDemo,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  render: args => (
    <div className={styles.fullscreen}>
      <TariffsDemo {...args} />
    </div>
  ),
};
export default meta;

export const WithoutNavigation: StoryObj<TariffsDemoProps> = {
  tags: ['dev', 'test'],
  args: { showNavigation: false, cards: CARD_VARIANTS },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByTestId('section-tariffs__tabs')).not.toBeInTheDocument();
    await expect(canvas.getAllByTestId('card-tariff')).toHaveLength(CARD_VARIANTS.length);
  },
};

export const Loading: StoryObj<TariffsDemoProps> = {
  tags: ['dev', 'test'],
  args: { status: 'loading' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getAllByTestId('card-tariff__price-skeleton')).toHaveLength(3);
    await expect(canvas.getAllByTestId('card-tariff__parameter-skeleton')).toHaveLength(12);
    await expect(canvas.queryByTestId('card-tariff__price')).not.toBeInTheDocument();
    await expect(canvas.getAllByRole('button', { name: 'Подключить' })[0]).toBeDisabled();
  },
};

export const LoadingMatrix: StoryObj<TariffsDemoProps> = {
  tags: ['dev', 'test'],
  render: () => (
    <StoryTable
      className={styles.matrix}
      firstColumnHeader='Загрузка'
      columnHeaders={['Секция']}
      cellAlign='start'
      rows={LAYOUTS.map(({ layoutType, className }) => ({
        variantLabel: String(layoutType),
        cells: [
          <LayoutScope key={layoutType} layoutType={layoutType}>
            <ChildThemeProvider
              value={{
                density: layoutType === LAYOUT_TYPE.Tablet ? DENSITY.Compact : DENSITY.Comfort,
                platform:
                  layoutType === LAYOUT_TYPE.Tablet || layoutType === LAYOUT_TYPE.Mobile
                    ? PLATFORM.WebMobile
                    : PLATFORM.WebDesktop,
              }}
            >
              <div className={className}>
                <TariffsDemo status='loading' />
              </div>
            </ChildThemeProvider>
          </LayoutScope>,
        ],
      })).concat([
        {
          variantLabel: 'desktop / vertical',
          cells: [
            <LayoutScope key='vertical-loading' layoutType={LAYOUT_TYPE.Desktop}>
              <ChildThemeProvider value={{ platform: PLATFORM.WebDesktop, density: DENSITY.Comfort }}>
                <div className={styles.desktop}>
                  <TariffsDemo status='loading' navigation='vertical' />
                </div>
              </ChildThemeProvider>
            </LayoutScope>,
          ],
        },
      ])}
    />
  ),
};
