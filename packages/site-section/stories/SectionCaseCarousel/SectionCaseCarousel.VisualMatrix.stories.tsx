import { LAYOUT_TYPE } from '@ds/adaptive';
import { CONTAINER, SectionCaseCarousel } from '@ds/site-section';
import { ChildThemeProvider, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import { CASE_ITEMS } from '../../demos/examples/SectionCaseCarousel';
import styles from '../SectionBasic/styles.module.scss';

const meta: Meta<typeof SectionCaseCarousel> = {
  title: 'Site/Section/SectionCaseCarousel',
  component: SectionCaseCarousel,
  parameters: { layout: 'padded', controls: { disable: true } },
  globals: { brand: 'siteGreen', language: 'ru-RU' },
};

export default meta;

const LAYOUTS = [
  { layoutType: LAYOUT_TYPE.Desktop, className: styles.desktopCell, items: CASE_ITEMS },
  { layoutType: LAYOUT_TYPE.Desktop, className: styles.desktopCell, items: CASE_ITEMS.slice(0, 3) },
  { layoutType: LAYOUT_TYPE.Desktop, className: styles.desktopCell, items: CASE_ITEMS.slice(0, 2) },
  { layoutType: LAYOUT_TYPE.Tablet, className: styles.tabletCell, items: CASE_ITEMS },
  { layoutType: LAYOUT_TYPE.Tablet, className: styles.tabletCell, items: CASE_ITEMS.slice(0, 2) },
  { layoutType: LAYOUT_TYPE.Mobile, className: styles.mobileCell, items: CASE_ITEMS },
];

export const VisualMatrix: StoryObj<typeof SectionCaseCarousel> = {
  tags: ['dev', 'test', 'no-a11y'],
  render: () => (
    <StoryTable
      cellAlign='start'
      sectionTitle='Раскладка'
      firstColumnHeader='Устройство · кейсы'
      columnHeaders={['Кейсы клиентов']}
      rows={LAYOUTS.map(({ layoutType, className, items }) => ({
        variantLabel: `${layoutType} · ${items.length}`,
        cells: [
          <LayoutScope key={layoutType} layoutType={layoutType}>
            <ChildThemeProvider
              className={className}
              value={{
                density: layoutType === LAYOUT_TYPE.Tablet ? DENSITY.Compact : DENSITY.Comfort,
                platform: layoutType === LAYOUT_TYPE.Desktop ? PLATFORM.WebDesktop : PLATFORM.WebMobile,
              }}
            >
              <SectionCaseCarousel container={CONTAINER.New} title='Кейсы клиентов' items={items} />
            </ChildThemeProvider>
          </LayoutScope>,
        ],
      }))}
    />
  ),
};
