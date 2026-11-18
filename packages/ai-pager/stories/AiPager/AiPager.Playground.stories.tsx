import { AiPager, AiPagerProps, TEST_IDS } from '@ds/ai-pager';
import { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/preview-api';
import { expect, fn, within } from 'storybook/test';

const meta: Meta<typeof AiPager> = {
  title: 'Ai/AiPager',
  component: AiPager,
  parameters: { layout: 'centered' },
  args: {
    currentItem: 3,
    itemsCount: 15,
    separator: 'из',
    onChange: fn(),
    previousAction: { disabled: false, tooltip: 'Текст' },
    nextAction: { disabled: false, tooltip: 'Текст' },
    'data-test-id': TEST_IDS.root,
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs<AiPagerProps>();
    const handleChange = (currentItem: number) => {
      updateArgs({ currentItem });
      args.onChange?.(currentItem);
    };

    return <AiPager {...args} onChange={handleChange} />;
  },
  argTypes: {
    currentItem: { control: { type: 'number', min: 1, step: 1 } },
    itemsCount: { control: { type: 'number', min: 1, step: 1 } },
    previousAction: { control: 'object' },
    nextAction: { control: 'object' },
    onChange: { table: { disable: true } },
    innerRef: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof AiPager>;

export const Playground: Story = {
  args: {
    currentItem: 1,
    separator: 'из',
    itemsCount: 3,

    previousAction: {
      disabled: false,
      tooltip: 'Назад',
    },

    nextAction: {
      disabled: false,
      tooltip: 'Вперед',
    },
  },
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(TEST_IDS.root)).toBeVisible();
  },
};
