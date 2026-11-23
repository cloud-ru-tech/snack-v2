import { CONTAINER, MEDIA_POSITION, SectionContentList } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';

import { IMAGE, LayoutMatrix, LIST_ITEMS, MatrixRow, VIDEO_MEDIA } from '../SectionContent/fixtures';

const meta: Meta<typeof SectionContentList> = {
  title: 'Site/Section/SectionContentList',
  component: SectionContentList,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof SectionContentList>;

const ROWS: MatrixRow[] = [
  {
    label: 'mediaPosition=left',
    render: () => <SectionContentList media={IMAGE} container={CONTAINER.New} items={LIST_ITEMS} />,
  },
  {
    label: 'mediaPosition=right',
    desktopOnly: true,
    render: () => (
      <SectionContentList
        media={IMAGE}
        container={CONTAINER.New}
        items={LIST_ITEMS}
        mediaPosition={MEDIA_POSITION.Right}
      />
    ),
  },
  {
    label: 'items without description',
    render: () => (
      <SectionContentList media={IMAGE} container={CONTAINER.New} items={LIST_ITEMS.map(({ title }) => ({ title }))} />
    ),
  },
  {
    label: 'media=video',
    render: () => <SectionContentList media={VIDEO_MEDIA} container={CONTAINER.New} items={LIST_ITEMS} />,
  },
  {
    label: 'container=old',
    render: () => <SectionContentList media={IMAGE} container={CONTAINER.Old} items={LIST_ITEMS} />,
  },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => <LayoutMatrix rows={ROWS} />,
};
