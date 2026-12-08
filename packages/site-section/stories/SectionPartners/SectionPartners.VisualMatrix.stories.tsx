import { LAYOUT_TYPE } from '@ds/adaptive';
import { CONTAINER, SectionPartners } from '@ds/site-section';
import { ChildThemeProvider, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import styles from '../SectionBasic/styles.module.scss';
import { PARTNERS, SECTION_PROPS } from './fixtures';

const meta: Meta<typeof SectionPartners> = {
  title: 'Site/Section/SectionPartners',
  component: SectionPartners,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof SectionPartners>;

const ROWS = [
  { label: 'Desktop', layout: LAYOUT_TYPE.Desktop, width: 1440 },
  { label: 'Tablet', layout: LAYOUT_TYPE.Tablet, width: 768 },
  { label: 'Mobile', layout: LAYOUT_TYPE.Mobile, width: 360 },
  {
    label: 'Desktop · контейнер old, без ссылок',
    layout: LAYOUT_TYPE.Desktop,
    width: 1440,
    props: { container: CONTAINER.Old, value: PARTNERS[4].value, allCasesLink: undefined },
  },
];

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  parameters: { controls: { disable: true } },
  render: () => (
    <StoryTable
      firstColumnHeader='Раскладка'
      columnHeaders={['Секция']}
      cellAlign='start'
      className={styles.matrixTable}
      rows={ROWS.map(({ label, layout, width, props }) => ({
        variantLabel: label,
        cells: [
          <LayoutScope key={label} layoutType={layout}>
            <ChildThemeProvider
              value={{
                density: layout === LAYOUT_TYPE.Tablet ? DENSITY.Compact : DENSITY.Comfort,
                platform: layout === LAYOUT_TYPE.Desktop ? PLATFORM.WebDesktop : PLATFORM.WebMobile,
              }}
            >
              <div className={styles.cell} data-width={width}>
                <SectionPartners {...SECTION_PROPS} autoPlayInterval={0} {...props} />
              </div>
            </ChildThemeProvider>
          </LayoutScope>,
        ],
      }))}
    />
  ),
};
