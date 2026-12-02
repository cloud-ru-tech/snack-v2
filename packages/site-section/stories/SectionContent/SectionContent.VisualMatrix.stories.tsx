import { LAYOUT_TYPE } from '@ds/adaptive';
import { CONTAINER, MEDIA_POSITION, SECTION_CONTAINER_BACKGROUND_TYPE, SectionContent } from '@ds/site-section';
import { BRAND, ChildThemeProvider, DENSITY } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import { BUTTON, DESCRIPTION, IMAGE, LayoutMatrix, MatrixRow, TITLE, VIDEO_MEDIA } from './fixtures';

const meta: Meta<typeof SectionContent> = {
  title: 'Site/Section/SectionContent',
  component: SectionContent,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof SectionContent>;

const sectionWithButton = {
  container: CONTAINER.New,
  media: IMAGE,
  title: TITLE,
  description: DESCRIPTION,
  button: BUTTON,
};

const ROWS: MatrixRow[] = [
  {
    label: 'mediaPosition=left + button',
    render: () => <SectionContent {...sectionWithButton} />,
  },
  {
    label: 'mediaPosition=right + button',
    desktopOnly: true,
    render: () => <SectionContent {...sectionWithButton} mediaPosition={MEDIA_POSITION.Right} />,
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
  render: () => (
    <>
      <LayoutMatrix rows={ROWS} />
      <ChildThemeProvider value={{ brand: BRAND.SiteGreen, density: DENSITY.Comfort }}>
        <StoryTable
          sectionTitle='Section width'
          firstColumnHeader='Layout / media position'
          columnHeaders={['SectionContent']}
          rows={[
            { layoutType: LAYOUT_TYPE.Tablet, width: 768, mediaPosition: MEDIA_POSITION.Left },
            { layoutType: LAYOUT_TYPE.DesktopSmall, width: 1024, mediaPosition: MEDIA_POSITION.Left },
            { layoutType: LAYOUT_TYPE.DesktopSmall, width: 1100, mediaPosition: MEDIA_POSITION.Right },
            { layoutType: LAYOUT_TYPE.DesktopSmall, width: 1216, mediaPosition: MEDIA_POSITION.Left },
            { layoutType: LAYOUT_TYPE.DesktopSmall, width: 1279, mediaPosition: MEDIA_POSITION.Right },
          ].map(({ layoutType, width, mediaPosition }) => ({
            variantLabel: `${layoutType} ${width} px / ${mediaPosition}`,
            cells: [
              <LayoutScope key={width} layoutType={layoutType}>
                <div style={{ width }}>
                  <SectionContent {...sectionWithButton} mediaPosition={mediaPosition} />
                </div>
              </LayoutScope>,
            ],
          }))}
        />
      </ChildThemeProvider>
    </>
  ),
};
