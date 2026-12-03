import {
  CONTAINER,
  SECTION_BACKGROUND_FILL,
  SECTION_CONTAINER_BACKGROUND_TYPE,
  SectionBackgroundFill,
  SectionContainerBackground,
  SectionContainerBackgroundType,
  SectionStats,
  SectionStatsProps,
} from '@ds/site-section';
import { COLOR_SCHEME, ColorScheme } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { MAX_STAT_ITEMS } from '../../src/components/SectionStats/constants';
import { SAMPLE_IMAGE } from '../SectionBasic/fixtures';
import { FOOTNOTE, ITEMS_4, TITLE } from './fixtures';
import { TEST_IDS } from './testIds';

type StoryProps = SectionStatsProps & {
  containerColorScheme?: ColorScheme;
  containerType: SectionContainerBackgroundType;
  containerFill: SectionBackgroundFill;
};

const meta: Meta<StoryProps> = {
  title: 'Site/Section/SectionStats',
  component: SectionStats,
  parameters: { layout: 'fullscreen' },
  args: {
    container: CONTAINER.New,
    containerType: SECTION_CONTAINER_BACKGROUND_TYPE.Bg,
    containerFill: SECTION_BACKGROUND_FILL.NeutralBackground,
    title: TITLE,
    description: FOOTNOTE,
    items: ITEMS_4,
    'data-test-id': TEST_IDS.root,
  },
  argTypes: {
    description: { control: 'text' },
    container: { control: 'radio', options: Object.values(CONTAINER) },
    containerColorScheme: {
      name: '[Stories]: containerBackground.theme.colorScheme',
      control: 'select',
      options: Object.values(COLOR_SCHEME),
    },
    containerType: {
      name: '[Stories]: containerBackground.type',
      control: 'radio',
      options: Object.values(SECTION_CONTAINER_BACKGROUND_TYPE),
    },
    containerFill: {
      name: '[Stories]: containerBackground.fill',
      control: 'select',
      options: Object.values(SECTION_BACKGROUND_FILL),
      if: { arg: 'containerType', eq: SECTION_CONTAINER_BACKGROUND_TYPE.Bg },
    },
    containerBackground: { table: { disable: true } },
    background: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

function getContainerBackground(
  type: SectionContainerBackgroundType,
  fill: SectionBackgroundFill,
  colorScheme?: ColorScheme,
): SectionContainerBackground {
  const theme = colorScheme ? { colorScheme } : undefined;

  switch (type) {
    case SECTION_CONTAINER_BACKGROUND_TYPE.Image:
      return { type, src: SAMPLE_IMAGE, theme };
    case SECTION_CONTAINER_BACKGROUND_TYPE.Accent:
      return { type, theme };
    default:
      return { type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg, fill, theme };
  }
}

export const Playground: Story = {
  tags: ['dev', 'test'],

  render: ({ containerColorScheme, containerType, containerFill, ...args }) => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <SectionStats
          {...args}
          containerBackground={getContainerBackground(containerType, containerFill, containerColorScheme)}
        />
      </DemoPanel>
    </DemoPage>
  ),

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(canvas.queryAllByTestId(TEST_IDS.items)).toHaveLength(Math.min(args.items.length, MAX_STAT_ITEMS));
  },
};
