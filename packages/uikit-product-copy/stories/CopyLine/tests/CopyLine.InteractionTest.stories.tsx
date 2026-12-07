import { COPY_BUTTON_HIDE_STRATEGY, CopyLine } from '@ds/uikit-product-copy';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { TEST_IDS } from '../../testIds';

const meta: Meta<typeof CopyLine> = {
  title: 'Uikit Product/Copy/CopyLine/Tests/Interaction',
  component: CopyLine,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof CopyLine>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  args: {
    content: 'value-to-copy',
    onClick: fn(),
    'data-test-id': TEST_IDS.copyLine.root,
    copyButtonHideStrategy: COPY_BUTTON_HIDE_STRATEGY.Never,
  },
  render: args => (
    <DemoPage>
      <DemoPanel>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>Клик по строке копирует значение и вызывает onClick.</DemoHint>
        <DemoActions block>
          <CopyLine {...args} />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const user = userEvent.setup({ document: canvasElement.ownerDocument });
    const canvas = within(canvasElement);
    const root = canvas.getByTestId(TEST_IDS.copyLine.root);
    const copyButton = canvas.getByTestId(TEST_IDS.copyLine.copyButton);

    const expectOneClick = async (activate: () => Promise<void>) => {
      const callsBefore = (args.onClick as ReturnType<typeof fn>).mock.calls.length;
      await activate();
      expect(args.onClick).toHaveBeenCalledTimes(callsBefore + 1);
    };

    await step('click: text fires onClick once', async () => {
      await expectOneClick(() => user.click(canvas.getByText('value-to-copy')));
    });

    await step('click: copy button fires onClick once', async () => {
      await expectOneClick(() => user.click(copyButton));
    });

    await step('keyboard: Tab focuses the inner copy button', async () => {
      root.blur();
      copyButton.blur();
      await user.tab();
      await expect(copyButton).toHaveFocus();
    });

    await step('keyboard: Enter fires onClick once', async () => {
      await expectOneClick(() => user.keyboard('{Enter}'));
    });
  },
};

export const KeyboardNavigation: Story = {
  tags: ['test', 'dev'],
  args: { content: 'plain-value' },
  render: args => (
    <DemoActions block>
      <CopyLine {...args} />
      <CopyLine content={<a href='#resource'>Resource</a>} valueToCopy='resource-id' />
    </DemoActions>
  ),
};
