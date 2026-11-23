import {
  CONTAINER,
  MEDIA_POSITION,
  MEDIA_TYPE,
  MediaType,
  SectionContentList,
  SectionContentListProps,
} from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { LIST_ITEMS, MEDIA_BY_TYPE } from '../SectionContent/fixtures';
import { TEST_IDS } from '../SectionContent/testIds';
import {
  BACKGROUND_ARG_TYPES,
  BACKGROUND_STORY_ARGS,
  BackgroundStoryArgs,
  getBackgrounds,
} from '../shared/backgrounds';

type StoryProps = SectionContentListProps & BackgroundStoryArgs & { mediaType: MediaType };

const meta: Meta<StoryProps> = {
  title: 'Site/Section/SectionContentList',
  component: SectionContentList,
  parameters: { layout: 'fullscreen' },
  args: {
    container: CONTAINER.New,
    ...BACKGROUND_STORY_ARGS,
    items: LIST_ITEMS,
    mediaType: MEDIA_TYPE.Image,
    mediaPosition: MEDIA_POSITION.Left,
    onPlay: fn(),
    onError: fn(),
    'data-test-id': TEST_IDS.sectionContentList,
  },
  argTypes: {
    ...BACKGROUND_ARG_TYPES,
    mediaType: { name: '[Stories]: media.type', control: 'radio', options: Object.values(MEDIA_TYPE) },
    media: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  render: ({
    backgroundColorScheme,
    backgroundFill,
    containerColorScheme,
    containerType,
    containerFill,
    mediaType,
    ...args
  }) => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <SectionContentList
          {...args}
          {...getBackgrounds({
            backgroundColorScheme,
            backgroundFill,
            containerColorScheme,
            containerType,
            containerFill,
          })}
          media={MEDIA_BY_TYPE[mediaType]}
        />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(TEST_IDS.sectionContentList)).toBeVisible();
  },
};
