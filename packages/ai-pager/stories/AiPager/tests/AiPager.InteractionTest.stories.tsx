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

export const DisabledActions: Story = {
  tags: ['dev', 'test'],
  play: async ({ mount, step }) => {
    for (const disabledAction of ['previous', 'next'] as const) {
      await step(`only the ${disabledAction} action is disabled`, async () => {
        const onChange = fn();
        const onPrevious = fn();
        const onNext = fn();
        const previousDisabled = disabledAction === 'previous';
        const canvas = await mount(
          <AiPager
            currentItem={3}
            itemsCount={5}
            onChange={onChange}
            previousAction={{ disabled: previousDisabled, onClick: onPrevious }}
            nextAction={{ disabled: !previousDisabled, onClick: onNext }}
          />,
        );
        const enabledAction = previousDisabled ? 'next' : 'previous';
        const disabledButton = canvas.getByTestId(TEST_IDS[disabledAction]);
        const enabledButton = canvas.getByTestId(TEST_IDS[enabledAction]);
        const disabledClick = previousDisabled ? onPrevious : onNext;
        const enabledClick = previousDisabled ? onNext : onPrevious;

        await expect(disabledButton).toBeDisabled();
        await userEvent.click(disabledButton);
        await expect(onChange).not.toHaveBeenCalled();
        await expect(disabledClick).not.toHaveBeenCalled();
        await expect(enabledClick).not.toHaveBeenCalled();

        await expect(enabledButton).toBeEnabled();
        await userEvent.click(enabledButton);
        await expect(onChange).toHaveBeenCalledTimes(1);
        await expect(onChange).toHaveBeenCalledWith(previousDisabled ? 4 : 2);
        await expect(enabledClick).toHaveBeenCalledTimes(1);
        await expect(onChange.mock.invocationCallOrder[0]).toBeLessThan(enabledClick.mock.invocationCallOrder[0]);
        await expect(disabledClick).not.toHaveBeenCalled();
      });
    }
  },
};

export const DefaultLabels: Story = {
  tags: ['dev', 'test'],
  globals: { language: 'ru-RU' },
  args: { currentItem: 2, itemsCount: 3, onChange: fn() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId(TEST_IDS.label)).toHaveTextContent('2 из 3');
    await expect(canvas.getByTestId(TEST_IDS.previous)).toHaveAccessibleName('Предыдущий элемент');
    await expect(canvas.getByTestId(TEST_IDS.next)).toHaveAccessibleName('Следующий элемент');
  },
};
