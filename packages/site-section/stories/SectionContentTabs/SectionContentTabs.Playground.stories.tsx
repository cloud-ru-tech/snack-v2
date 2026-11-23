import { CONTAINER, MEDIA_POSITION, SectionContentTabs, SectionContentTabsProps } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { BUTTON, TAB_ITEMS } from '../SectionContent/fixtures';
import { TEST_IDS } from '../SectionContent/testIds';
import {
  BACKGROUND_ARG_TYPES,
  BACKGROUND_STORY_ARGS,
  BackgroundStoryArgs,
  getBackgrounds,
} from '../shared/backgrounds';

type StoryProps = SectionContentTabsProps & BackgroundStoryArgs & { showButton: boolean };

const meta: Meta<StoryProps> = {
  title: 'Site/Section/SectionContentTabs',
  component: SectionContentTabs,
  parameters: { layout: 'fullscreen' },
  args: {
    container: CONTAINER.New,
    ...BACKGROUND_STORY_ARGS,
    items: TAB_ITEMS,
    mediaPosition: MEDIA_POSITION.Left,
    showButton: true,
    onPlay: fn(),
    onError: fn(),
    'data-test-id': TEST_IDS.sectionContentTabs,
  },
  argTypes: {
    ...BACKGROUND_ARG_TYPES,
    showButton: { name: '[Stories]: showButton', control: 'boolean' },
    defaultValue: { control: 'select', options: TAB_ITEMS.map(item => item.value) },
    value: { table: { disable: true } },
    onChange: { table: { disable: true } },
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
    showButton,
    ...args
  }) => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <SectionContentTabs
          // `defaultValue` читается только при монтировании: смена контрола перемонтирует секцию.
          key={args.defaultValue}
          {...args}
          {...getBackgrounds({
            backgroundColorScheme,
            backgroundFill,
            containerColorScheme,
            containerType,
            containerFill,
          })}
          button={showButton ? BUTTON : undefined}
        />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(TEST_IDS.sectionContentTabs)).toBeVisible();
  },
};
