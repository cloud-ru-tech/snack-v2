import { LAYOUT_TYPE } from '@ds/adaptive';
import { SectionTariffs } from '@ds/site-section';
import { ChildThemeProvider, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import { TariffsDemo } from '../../demos/tariffs/TariffsDemo';
import { CARD_VARIANTS, LAYOUTS } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof SectionTariffs> = {
  title: 'Site/Section/SectionTariffs',
  component: SectionTariffs,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};
export default meta;
export const VisualMatrix: StoryObj<typeof SectionTariffs> = {
  tags: ['dev', 'test', 'no-a11y'],
  render: () => (
    <StoryTable
      className={styles.matrix}
      firstColumnHeader='Раскладка'
      columnHeaders={['Секция']}
      cellAlign='start'
      rows={LAYOUTS.map(({ layoutType, className }) => ({
        variantLabel: String(layoutType),
        cells: [
          <LayoutScope key={layoutType} layoutType={layoutType}>
            <ChildThemeProvider
              value={{
                platform: layoutType === 'tablet' || layoutType === 'mobile' ? PLATFORM.WebMobile : PLATFORM.WebDesktop,
                density: layoutType === 'tablet' ? DENSITY.Compact : DENSITY.Comfort,
              }}
            >
              <div className={className}>
                <TariffsDemo />
              </div>
            </ChildThemeProvider>
          </LayoutScope>,
        ],
      })).concat([
        {
          variantLabel: 'desktop / vertical',
          cells: [
            <LayoutScope key='vertical' layoutType='desktop'>
              <ChildThemeProvider value={{ platform: PLATFORM.WebDesktop, density: DENSITY.Comfort }}>
                <div style={{ width: 1440 }}>
                  <TariffsDemo navigation='vertical' />
                </div>
              </ChildThemeProvider>
            </LayoutScope>,
          ],
        },
        ...(['light', 'dark'] as const).map(colorScheme => ({
          variantLabel: `${colorScheme} / basic, detailed, promo`,
          cells: [
            <LayoutScope key={colorScheme} layoutType={LAYOUT_TYPE.DesktopSmall}>
              <ChildThemeProvider value={{ colorScheme, platform: PLATFORM.WebDesktop, density: DENSITY.Comfort }}>
                <div style={{ width: 1024 }}>
                  <SectionTariffs container='new' cards={CARD_VARIANTS} />
                </div>
              </ChildThemeProvider>
            </LayoutScope>,
          ],
        })),
      ])}
    />
  ),
};
