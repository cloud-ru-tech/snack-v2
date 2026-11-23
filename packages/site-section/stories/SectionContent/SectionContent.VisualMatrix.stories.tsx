import { CONTAINER, MEDIA_POSITION, SECTION_CONTAINER_BACKGROUND_TYPE, SectionContent } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';

import { BUTTON, DESCRIPTION, IMAGE, LayoutMatrix, MatrixRow, TITLE, VIDEO_MEDIA } from './fixtures';

const meta: Meta<typeof SectionContent> = {
  title: 'Site/Section/SectionContent',
  component: SectionContent,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof SectionContent>;

const ROWS: MatrixRow[] = [
  {
    label: 'mediaPosition=left + button',
    render: () => (
      <SectionContent media={IMAGE} container={CONTAINER.New} title={TITLE} description={DESCRIPTION} button={BUTTON} />
    ),
  },
  {
    label: 'mediaPosition=right + button',
    desktopOnly: true,
    render: () => (
      <SectionContent
        media={IMAGE}
        container={CONTAINER.New}
        title={TITLE}
        description={DESCRIPTION}
        button={BUTTON}
        mediaPosition={MEDIA_POSITION.Right}
      />
    ),
  },
  {
    label: 'without button',
    render: () => <SectionContent media={IMAGE} container={CONTAINER.New} title={TITLE} description={DESCRIPTION} />,
  },
  {
    label: 'media=video',
    render: () => (
      <SectionContent media={VIDEO_MEDIA} container={CONTAINER.New} title={TITLE} description={DESCRIPTION} />
    ),
  },
  {
    label: 'containerBackground=accent + button',
    desktopOnly: true,
    render: () => (
      <SectionContent
        media={IMAGE}
        container={CONTAINER.New}
        containerBackground={{ type: SECTION_CONTAINER_BACKGROUND_TYPE.Accent }}
        title={TITLE}
        description={DESCRIPTION}
        button={BUTTON}
      />
    ),
  },
  {
    label: 'container=old',
    render: () => (
      <SectionContent media={IMAGE} container={CONTAINER.Old} title={TITLE} description={DESCRIPTION} button={BUTTON} />
    ),
  },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => <LayoutMatrix rows={ROWS} />,
};
