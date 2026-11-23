import { CONTAINER, MEDIA_POSITION, SectionContentTabs } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';

import { BUTTON, LayoutMatrix, MatrixRow, TAB_ITEMS } from '../SectionContent/fixtures';

const meta: Meta<typeof SectionContentTabs> = {
  title: 'Site/Section/SectionContentTabs',
  component: SectionContentTabs,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof SectionContentTabs>;

const ROWS: MatrixRow[] = [
  {
    label: 'mediaPosition=left + button',
    render: () => <SectionContentTabs container={CONTAINER.New} items={TAB_ITEMS} button={BUTTON} />,
  },
  {
    label: 'mediaPosition=right',
    desktopOnly: true,
    render: () => (
      <SectionContentTabs container={CONTAINER.New} items={TAB_ITEMS} mediaPosition={MEDIA_POSITION.Right} />
    ),
  },
  {
    label: 'disabled tab',
    render: () => (
      <SectionContentTabs
        container={CONTAINER.New}
        items={TAB_ITEMS.map(item => (item.value === 'ai' ? { ...item, disabled: true } : item))}
        defaultValue='data'
      />
    ),
  },
  {
    label: 'container=old + button',
    render: () => <SectionContentTabs container={CONTAINER.Old} items={TAB_ITEMS} button={BUTTON} />,
  },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => <LayoutMatrix rows={ROWS} />,
};
