import { AiPager, TEST_IDS } from '@ds/ai-pager';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

const meta: Meta<typeof AiPager> = {
  title: 'Ai/AiPager/Examples/Controlled',
  component: AiPager,
  parameters: { layout: 'centered', controls: { disable: true } },
  args: { currentItem: 3, itemsCount: 15, separator: 'из' },
};

export default meta;
type Story = StoryObj<typeof AiPager>;

export const Controlled: Story = {
  tags: ['dev', 'test'],
  render: function Render(args) {
    const [currentItem, setCurrentItem] = useState(args.currentItem);
    return (
      <AiPager
        {...args}
        currentItem={currentItem}
        onChange={setCurrentItem}
        previousAction={{ tooltip: 'Текст' }}
        nextAction={{ tooltip: 'Текст' }}
      />
    );
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const previous = canvas.getByTestId(TEST_IDS.previous);
    const next = canvas.getByTestId(TEST_IDS.next);
    const label = canvas.getByTestId(TEST_IDS.label);

    await step('click: preserve the total across adjacent transitions', async () => {
      await expect(label).toHaveTextContent('3 из 15');
      await userEvent.click(previous);
      await expect(label).toHaveTextContent('2 из 15');
      await userEvent.click(next);
      await userEvent.click(next);
      await expect(label).toHaveTextContent('4 из 15');
    });

    await step('click: first and last item', async () => {
      for (let index = 0; index < 3; index += 1) await userEvent.click(previous);
      await expect(label).toHaveTextContent('1 из 15');
      await expect(previous).toBeDisabled();
      await userEvent.click(previous);
      await expect(label).toHaveTextContent('1 из 15');
      for (let index = 0; index < 14; index += 1) await userEvent.click(next);
      await expect(label).toHaveTextContent('15 из 15');
      await expect(next).toBeDisabled();
      await userEvent.click(next);
      await expect(label).toHaveTextContent('15 из 15');
    });

    await step('keyboard: Tab and Enter', async () => {
      await userEvent.tab();
      await expect(previous).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(label).toHaveTextContent('14 из 15');
      await userEvent.tab();
      await expect(next).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(label).toHaveTextContent('15 из 15');
    });
  },
};
