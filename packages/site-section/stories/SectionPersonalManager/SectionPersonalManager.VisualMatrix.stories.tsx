import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { CONTAINER, SectionPersonalManager } from '@ds/site-section';
import { ChildThemeProvider, DENSITY, Density, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import { ITEMS, MANAGER, PROMO } from '../../demos/examples/PersonalManager';
import styles from './styles.module.scss';
import { TEST_IDS } from './testIds';

const meta: Meta<typeof SectionPersonalManager> = {
  title: 'Site/Section/SectionPersonalManager',
  component: SectionPersonalManager,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof SectionPersonalManager>;

const LAYOUTS: { layoutType: LayoutType; className: string; density: Density }[] = [
  { layoutType: LAYOUT_TYPE.Desktop, className: styles.desktop, density: DENSITY.Comfort },
  { layoutType: LAYOUT_TYPE.DesktopSmall, className: styles.desktopSmall, density: DENSITY.Comfort },
  { layoutType: LAYOUT_TYPE.Tablet, className: styles.tablet, density: DENSITY.Compact },
  { layoutType: LAYOUT_TYPE.Mobile, className: styles.mobile, density: DENSITY.Comfort },
];

export const VisualMatrix: Story = {
  tags: ['dev', 'test', 'no-a11y'],
  render: () => (
    <StoryTable
      firstColumnHeader='Раскладка'
      columnHeaders={['Секция по макету']}
      cellAlign='start'
      rows={LAYOUTS.map(({ layoutType, className, density }) => ({
        variantLabel: layoutType,
        cells: [
          <LayoutScope key={layoutType} layoutType={layoutType}>
            <ChildThemeProvider
              value={{
                density,
                platform:
                  layoutType === LAYOUT_TYPE.Tablet || layoutType === LAYOUT_TYPE.Mobile
                    ? PLATFORM.WebMobile
                    : PLATFORM.WebDesktop,
              }}
            >
              <div className={className} data-test-id={TEST_IDS.matrixExample}>
                <SectionPersonalManager
                  container={CONTAINER.New}
                  title='Персональный менеджер'
                  manager={MANAGER}
                  items={ITEMS}
                  promo={PROMO}
                />
              </div>
            </ChildThemeProvider>
          </LayoutScope>,
        ],
      }))}
    />
  ),
};
