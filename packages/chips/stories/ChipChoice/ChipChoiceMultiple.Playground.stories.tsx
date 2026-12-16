import { ChipChoice } from '@ds/chips';
import { Meta, StoryObj } from '@storybook/react';
import { ComponentProps } from 'react';
import { expect, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoResizable, DemoTitle } from '#storybook/components';

import { TEST_IDS } from '../testIds';
import {
  CHIP_CHOICE_COMMON_ARG_TYPES,
  CHIP_CHOICE_COMMON_ARGS,
  ChipChoiceCustomStoryProps,
  OPTIONS,
  useControlledStoryArgs,
  useCustomFooter,
} from './playground.helpers';

type StoryProps = ChipChoiceCustomStoryProps & ComponentProps<typeof ChipChoice.Multiple> & { showFooter?: boolean };

const Template = ({ showFooter, ...args }: StoryProps) => {
  const controlledArgs = useControlledStoryArgs<StoryProps>({ defaultValue: [] });
  const footerProps = useCustomFooter(controlledArgs.onOpenChange);

  return (
    <DemoPage>
      <DemoPanel>
        <DemoTitle>Playground (Multiple)</DemoTitle>
        <DemoHint>Чип-фильтр с выпадающим множественным выбором.</DemoHint>
        <DemoActions align='center'>
          <DemoResizable width='fit'>
            <ChipChoice.Multiple {...args} {...controlledArgs} {...(showFooter && footerProps)} />
          </DemoResizable>
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  );
};

const meta: Meta<StoryProps> = {
  title: 'Components/Chips/ChipChoice/Multiple',
  component: ChipChoice.Multiple,
  parameters: { layout: 'fullscreen' },
  render: Template,
  args: {
    ...CHIP_CHOICE_COMMON_ARGS,
    label: 'Filter',
    options: OPTIONS,
    autoApply: true,
    showFooter: false,
    searchable: false,
    disableFuzzySearch: false,
    'data-test-id': TEST_IDS.chipChoice.root,
  },
  argTypes: {
    ...CHIP_CHOICE_COMMON_ARG_TYPES,
    showFooter: { name: '[Story] showFooter', control: 'boolean' },
    footerDivider: { control: 'boolean', if: { arg: 'showFooter' } },
    disableFuzzySearch: { control: 'boolean', if: { arg: 'searchable', eq: true } },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(TEST_IDS.chipChoice.root)).toBeVisible();
  },
};

export const CustomFooter: Story = {
  args: { showFooter: true, footerDivider: true },
};
