import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { ProductStatsColumn, ProductStatsColumnProps } from '@ds/site-section';
import { ChildThemeProvider, COLOR_SCHEME, ColorScheme, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope } from '#storybook/components';

import { LONG_TARIFF, TARIFF } from '../SectionProducts/fixtures';

const meta: Meta<typeof ProductStatsColumn> = {
  title: 'Site/ProductStatsColumn',
  component: ProductStatsColumn,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof ProductStatsColumn>;

const previews: {
  layoutType: LayoutType;
  width: number;
  colorScheme?: ColorScheme;
  tariff: ProductStatsColumnProps;
}[] = [
  ...[COLOR_SCHEME.Light, COLOR_SCHEME.Dark].flatMap(colorScheme =>
    [LAYOUT_TYPE.Desktop, LAYOUT_TYPE.Tablet, LAYOUT_TYPE.Mobile].map(layoutType => ({
      colorScheme,
      layoutType,
      width: 280,
      tariff: TARIFF,
    })),
  ),
  { layoutType: LAYOUT_TYPE.Desktop, width: 400, tariff: TARIFF },
  { layoutType: LAYOUT_TYPE.Desktop, width: 180, tariff: TARIFF },
  { layoutType: LAYOUT_TYPE.Desktop, width: 160, tariff: LONG_TARIFF },
  { layoutType: LAYOUT_TYPE.Tablet, width: 223, tariff: { ...TARIFF, price: LONG_TARIFF.price } },
];

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
      {previews.map(({ colorScheme = COLOR_SCHEME.Light, layoutType, width, tariff }) => (
        <LayoutScope key={`${colorScheme}-${layoutType}-${width}`} layoutType={layoutType}>
          <ChildThemeProvider
            value={{
              colorScheme,
              platform: layoutType === LAYOUT_TYPE.Desktop ? PLATFORM.WebDesktop : PLATFORM.WebMobile,
            }}
          >
            <div style={{ width }}>
              <ProductStatsColumn {...tariff} />
            </div>
          </ChildThemeProvider>
        </LayoutScope>
      ))}
    </div>
  ),
};
