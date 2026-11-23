import {
  CONTAINER,
  MEDIA_POSITION,
  MEDIA_TYPE,
  MediaType,
  SectionContent,
  SectionContentProps,
} from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import {
  BACKGROUND_ARG_TYPES,
  BACKGROUND_STORY_ARGS,
  BackgroundStoryArgs,
  getBackgrounds,
} from '../shared/backgrounds';
import { BUTTON, DESCRIPTION, MEDIA_BY_TYPE, TITLE } from './fixtures';
import { TEST_IDS } from './testIds';

type StoryProps = SectionContentProps & BackgroundStoryArgs & { mediaType: MediaType; showButton: boolean };

const meta: Meta<StoryProps> = {
  title: 'Site/Section/SectionContent',
  component: SectionContent,
  parameters: { layout: 'fullscreen' },
  args: {
    container: CONTAINER.New,
    ...BACKGROUND_STORY_ARGS,
    title: TITLE,
    description: DESCRIPTION,
    mediaType: MEDIA_TYPE.Image,
    mediaPosition: MEDIA_POSITION.Left,
    showButton: true,
    onPlay: fn(),
    onError: fn(),
    'data-test-id': TEST_IDS.sectionContent,
  },
  argTypes: {
    ...BACKGROUND_ARG_TYPES,
    mediaType: { name: '[Stories]: media.type', control: 'radio', options: Object.values(MEDIA_TYPE) },
    showButton: { name: '[Stories]: showButton', control: 'boolean' },
    media: { table: { disable: true } },
    button: { table: { disable: true } },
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
    showButton,
    ...args
  }) => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <SectionContent
          {...args}
          {...getBackgrounds({
            backgroundColorScheme,
            backgroundFill,
            containerColorScheme,
            containerType,
            containerFill,
          })}
          media={MEDIA_BY_TYPE[mediaType]}
          button={showButton ? BUTTON : undefined}
        />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(TEST_IDS.sectionContent)).toBeVisible();
  },
};
