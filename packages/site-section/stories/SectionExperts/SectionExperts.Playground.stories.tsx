import {
  CONTAINER,
  SECTION_BACKGROUND_FILL,
  SECTION_CONTAINER_BACKGROUND_TYPE,
  SectionBackgroundFill,
  SectionExperts,
  SectionExpertsProps,
} from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { ITEMS, TITLE } from './fixtures';
import { TEST_IDS } from './testIds';

type StoryProps = SectionExpertsProps & {
  containerFill: SectionBackgroundFill;
};

const meta: Meta<StoryProps> = {
  title: 'Site/Section/SectionExperts',
  component: SectionExperts,
  parameters: { layout: 'fullscreen' },
  args: {
    title: TITLE,
    items: ITEMS,
    container: CONTAINER.New,
    containerFill: SECTION_BACKGROUND_FILL.NeutralBackground1Level,
    'data-test-id': TEST_IDS.root,
  },
  argTypes: {
    containerFill: {
      name: '[Stories]: containerBackground.fill',
      control: 'select',
      options: Object.values(SECTION_BACKGROUND_FILL),
    },
    containerBackground: { table: { disable: true } },
    items: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

export const Playground: Story = {
  tags: ['dev', 'test'],

  render: ({ containerFill, ...args }) => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <SectionExperts
          {...args}
          containerBackground={{ type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg, fill: containerFill }}
        />
      </DemoPanel>
    </DemoPage>
  ),

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId(TEST_IDS.root)).toBeVisible();
    const firstCard = canvas.getByTestId(TEST_IDS.card0);
    await expect(firstCard).toBeVisible();
    await expect(within(firstCard).getByText('Имя Фамилия')).toBeVisible();
  },
};
