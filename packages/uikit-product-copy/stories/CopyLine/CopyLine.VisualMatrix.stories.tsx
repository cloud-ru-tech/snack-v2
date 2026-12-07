import { LAYOUT_TYPE } from '@ds/adaptive';
import { CopyLine } from '@ds/uikit-product-copy';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import styles from './styles.module.scss';

const meta: Meta<typeof CopyLine> = {
  title: 'Uikit Product/Copy/CopyLine',
  component: CopyLine,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof CopyLine>;

const layouts = [LAYOUT_TYPE.Desktop, LAYOUT_TYPE.Mobile] as const;
const contentVariants = [
  { label: 'Short', content: 'copy-me-42' as const, truncated: false },
  {
    label: 'Long',
    content: 'very-long-identifier-that-should-be-truncated-1234567890-abcdefghij' as const,
    truncated: true,
  },
  { label: 'Number', content: 1234567890 as const, truncated: false },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev'],
  parameters: { controls: { disable: true } },
  render: () => (
    <StoryTable
      cellAlign='start'
      sectionTitle='Layout × Content'
      firstColumnHeader='Layout'
      columnHeaders={contentVariants.map(v => v.label)}
      rows={layouts.map(layoutType => ({
        variantLabel: layoutType,
        cells: contentVariants.map(v => (
          <LayoutScope key={v.label} layoutType={layoutType}>
            <div className={v.truncated ? styles.truncatedCell : undefined}>
              <CopyLine content={v.content} />
            </div>
          </LayoutScope>
        )),
      }))}
    />
  ),
};
