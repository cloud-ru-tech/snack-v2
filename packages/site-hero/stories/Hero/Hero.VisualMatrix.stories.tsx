import { AdaptiveProvider, LAYOUT_TYPE } from '@ds/adaptive';
import { Hero, HERO_LAYOUT } from '@ds/site-hero';
import { BRAND, ChildThemeProvider, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import { MEDIA, PRODUCT, PRODUCT_NAV_BAR, ProductTags, SUPPORT } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof Hero> = {
  title: 'Site/Hero',
  component: Hero,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof Hero>;

const DEVICES = [
  { device: LAYOUT_TYPE.Desktop, platform: PLATFORM.WebDesktop, density: DENSITY.Comfort },
  { device: LAYOUT_TYPE.Tablet, platform: PLATFORM.WebMobile, density: DENSITY.Compact },
  { device: LAYOUT_TYPE.Mobile, platform: PLATFORM.WebMobile, density: DENSITY.Comfort },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  render: () => (
    <StoryTable
      className={styles.matrix}
      firstColumnHeader='Устройство и раскладка'
      columnHeaders={['Hero']}
      cellAlign='start'
      rows={DEVICES.flatMap(({ device, platform, density }) =>
        Object.values(HERO_LAYOUT).map(layout => ({
          variantLabel: `${device} · ${layout}`,
          cells: [
            <AdaptiveProvider key={device} layoutType={device}>
              <ChildThemeProvider value={{ brand: BRAND.SiteGreen, platform, density }} className={styles[device]}>
                {layout === HERO_LAYOUT.Split ? (
                  <Hero {...PRODUCT} media={MEDIA} tags={<ProductTags />} navBar={PRODUCT_NAV_BAR} />
                ) : (
                  <Hero {...SUPPORT} layout={layout} />
                )}
              </ChildThemeProvider>
            </AdaptiveProvider>,
          ],
        })),
      )}
    />
  ),
};
