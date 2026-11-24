import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { CONTAINER, SectionStats } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import layoutStyles from '../SectionBasic/styles.module.scss';
import { ITEMS_3, ITEMS_4, TITLE } from './fixtures';

const meta: Meta<typeof SectionStats> = {
  title: 'Site/Section/SectionStats',
  component: SectionStats,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof SectionStats>;

const LAYOUT_CELLS: { layoutType: LayoutType; className: string }[] = [
  { layoutType: LAYOUT_TYPE.Desktop, className: layoutStyles.desktopCell },
  { layoutType: LAYOUT_TYPE.Tablet, className: layoutStyles.tabletCell },
  { layoutType: LAYOUT_TYPE.Mobile, className: layoutStyles.mobileCell },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => (
    <StoryTable
      cellAlign='start'
      sectionTitle='count'
      firstColumnHeader='layout'
      columnHeaders={['3', '4']}
      rows={LAYOUT_CELLS.map(({ layoutType, className }) => ({
        variantLabel: layoutType,
        cells: [ITEMS_3, ITEMS_4].map(items => (
          <LayoutScope key={`${layoutType}-${items.length}`} layoutType={layoutType}>
            <div className={className}>
              <SectionStats container={CONTAINER.New} title={TITLE} items={items} />
            </div>
          </LayoutScope>
        )),
      }))}
    />
  ),
};
