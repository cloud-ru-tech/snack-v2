import { AdaptiveProvider, LAYOUT_TYPE } from '@ds/adaptive';
import { CardRelation } from '@ds/site-cards';
import { ChildThemeProvider, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import { MATERIALS } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof CardRelation> = {
  title: 'Site/CardRelation',
  component: CardRelation,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof CardRelation>;

const DEVICES = [
  { layoutType: LAYOUT_TYPE.Desktop, platform: PLATFORM.WebDesktop, density: DENSITY.Comfort },
  { layoutType: LAYOUT_TYPE.Tablet, platform: PLATFORM.WebMobile, density: DENSITY.Compact },
  { layoutType: LAYOUT_TYPE.Mobile, platform: PLATFORM.WebMobile, density: DENSITY.Comfort },
];

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <StoryTable
      cellAlign='start'
      firstColumnHeader='Материал'
      columnHeaders={DEVICES.map(({ layoutType }) => layoutType)}
      rows={MATERIALS.map(item => ({
        variantLabel: item.type,
        cells: DEVICES.map(({ layoutType, platform, density }) => (
          <AdaptiveProvider key={layoutType} layoutType={layoutType}>
            <ChildThemeProvider value={{ platform, density }}>
              <div className={styles.matrixCard} data-layout-type={layoutType}>
                <CardRelation {...item} />
              </div>
            </ChildThemeProvider>
          </AdaptiveProvider>
        )),
      }))}
    />
  ),
};
