import { Slider } from '@ds/slider';
import { Meta, StoryObj } from '@storybook/react';

import { DemoHint, DemoPage, DemoPanel, DemoResizable, DemoTitle } from '#storybook/components';

import { TEST_IDS } from '../testIds';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider/Examples/DiskSize',
  component: Slider,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  decorators: [
    Story => (
      <DemoPage>
        <DemoPanel>
          <DemoTitle>Размер диска</DemoTitle>
          <DemoHint>Потяните за край области, чтобы увидеть, как меняются подписи шкалы.</DemoHint>
          <DemoResizable>
            <Story />
          </DemoResizable>
        </DemoPanel>
      </DemoPage>
    ),
  ],
};

export default meta;

export const DiskSize: StoryObj<typeof Slider> = {
  tags: ['dev', 'test'],
  args: {
    min: 1,
    max: 16384,
    defaultValue: 16348,
    marks: { 1: '1 ГБ', 8192: '8192 ГБ', 12288: '12288 ГБ', 16384: '16384 ГБ' },
    handleTip: true,
    'data-test-id': TEST_IDS.root,
  },
};
