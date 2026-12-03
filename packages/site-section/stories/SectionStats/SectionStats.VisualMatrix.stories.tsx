import { AdaptiveProvider, LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { CONTAINER, SectionStats } from '@ds/site-section';
import { BRAND, ChildThemeProvider, DENSITY, PLATFORM, Platform } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import layoutStyles from '../SectionBasic/styles.module.scss';
import { FOOTNOTE, ITEMS_3, ITEMS_4, TITLE } from './fixtures';

const meta: Meta<typeof SectionStats> = {
  title: 'Site/Section/SectionStats',
  component: SectionStats,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof SectionStats>;

const LAYOUT_CELLS: { layoutType: LayoutType; platform: Platform; className: string }[] = [
  { layoutType: LAYOUT_TYPE.Desktop, platform: PLATFORM.WebDesktop, className: layoutStyles.desktopCell },
  { layoutType: LAYOUT_TYPE.Tablet, platform: PLATFORM.WebMobile, className: layoutStyles.tabletCell },
  { layoutType: LAYOUT_TYPE.Mobile, platform: PLATFORM.WebMobile, className: layoutStyles.mobileCell },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  globals: { brand: BRAND.SiteGreen, density: DENSITY.Comfort },
  parameters: { controls: { disable: true } },
  render: () => (
    <StoryTable
      cellAlign='start'
      sectionTitle='count'
      firstColumnHeader='layout'
      columnHeaders={['3', '4']}
      rows={LAYOUT_CELLS.map(({ layoutType, platform, className }) => ({
        variantLabel: layoutType,
        cells: [ITEMS_3, ITEMS_4].map(items => (
          <AdaptiveProvider key={`${layoutType}-${items.length}`} layoutType={layoutType}>
            <ChildThemeProvider value={{ platform }} className={className}>
              <SectionStats container={CONTAINER.New} title={TITLE} description={FOOTNOTE} items={items} />
            </ChildThemeProvider>
          </AdaptiveProvider>
        )),
      }))}
    />
  ),
};
