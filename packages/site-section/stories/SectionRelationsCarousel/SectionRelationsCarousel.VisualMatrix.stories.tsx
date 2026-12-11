import { AdaptiveProvider, LAYOUT_TYPE } from '@ds/adaptive';
import { CONTAINER, SectionRelationsCarousel } from '@ds/site-section';
import { ChildThemeProvider, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import { RELATIONS_ITEMS } from '../../demos/examples/SectionRelationsCarousel';
import layoutStyles from '../SectionBasic/styles.module.scss';

const meta: Meta<typeof SectionRelationsCarousel> = {
  title: 'Site/Section/SectionRelationsCarousel',
  component: SectionRelationsCarousel,
  parameters: { layout: 'padded' },
  globals: { brand: 'siteGreen', language: 'ru-RU' },
};

export default meta;

const LAYOUTS = [
  {
    layoutType: LAYOUT_TYPE.Desktop,
    platform: PLATFORM.WebDesktop,
    density: DENSITY.Comfort,
    className: layoutStyles.desktopCell,
  },
  {
    layoutType: LAYOUT_TYPE.Tablet,
    platform: PLATFORM.WebMobile,
    density: DENSITY.Compact,
    className: layoutStyles.tabletCell,
  },
  {
    layoutType: LAYOUT_TYPE.Mobile,
    platform: PLATFORM.WebMobile,
    density: DENSITY.Comfort,
    className: layoutStyles.mobileCell,
  },
];

export const VisualMatrix: StoryObj<typeof SectionRelationsCarousel> = {
  tags: ['dev', 'test', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => (
    <StoryTable
      cellAlign='start'
      sectionTitle='device'
      firstColumnHeader='layout'
      columnHeaders={['Материалы по теме']}
      rows={LAYOUTS.map(({ layoutType, platform, density, className }) => ({
        variantLabel: layoutType,
        cells: [
          <AdaptiveProvider key={layoutType} layoutType={layoutType}>
            <ChildThemeProvider value={{ platform, density }}>
              <div className={className}>
                <SectionRelationsCarousel container={CONTAINER.New} title='Материалы по теме' items={RELATIONS_ITEMS} />
              </div>
            </ChildThemeProvider>
          </AdaptiveProvider>,
        ],
      }))}
    />
  ),
};
