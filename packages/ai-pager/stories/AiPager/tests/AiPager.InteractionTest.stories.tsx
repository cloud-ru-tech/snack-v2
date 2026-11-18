import { AiPager, TEST_IDS } from '@ds/ai-pager';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

const previousClick = fn().mockName('previousAction.onClick');
const nextClick = fn().mockName('nextAction.onClick');

const meta: Meta<typeof AiPager> = {
  title: 'Ai/AiPager/Tests/Interaction',
  component: AiPager,
  parameters: { layout: 'centered', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof AiPager>;

export const InteractionTest: Story = {
  tags: ['dev', 'test'],
  args: {
    currentItem: 1,
    itemsCount: 15,
    separator: 'из',
    onChange: fn(),
    previousAction: { onClick: () => previousClick(), tooltip: 'Текст', 'aria-label': 'Назад' },
    nextAction: { onClick: () => nextClick(), tooltip: 'Текст', 'aria-label': 'Вперёд' },
  },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const document = within(canvasElement.ownerDocument.body);
    const previous = canvas.getByTestId(TEST_IDS.previous);
    const next = canvas.getByTestId(TEST_IDS.next);

    await step('click: independent callbacks and disabled action', async () => {
      await expect(previous).toHaveAccessibleName('Назад');
      await expect(next).toHaveAccessibleName('Вперёд');
      await userEvent.click(previous);
      await expect(previousClick).not.toHaveBeenCalled();
      await expect(args.onChange).not.toHaveBeenCalled();
      await userEvent.click(next);
      await expect(nextClick).toHaveBeenCalledTimes(1);
      await expect(args.onChange).toHaveBeenCalledWith(2);
      await expect(canvas.getByTestId(TEST_IDS.label)).toHaveTextContent('1 из 15');
    });

    await step('keyboard: focus and activation', async () => {
      await userEvent.tab({ shift: true });
      await userEvent.tab();
      await expect(next).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(nextClick).toHaveBeenCalledTimes(2);
    });

    await step('tooltip: disabled and enabled arrows', async () => {
      await userEvent.hover(previous);
      await expect(await document.findByTestId(TEST_IDS.previousTooltip)).toHaveTextContent('Текст');
      await userEvent.unhover(previous);
      await userEvent.hover(next);
      await expect(await document.findByTestId(TEST_IDS.nextTooltip)).toHaveTextContent('Текст');
      await userEvent.unhover(next);
    });
  },
};
