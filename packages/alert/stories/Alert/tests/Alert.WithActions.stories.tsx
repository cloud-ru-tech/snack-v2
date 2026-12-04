import { Alert, AlertButton } from '@ds/alert';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { TEST_IDS } from '../testIds';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert/Alert/Tests/WithActions',
  component: Alert,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: args => (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>WithActions</DemoTitle>
        <DemoHint>
          {'Alert с primary/secondary action и close-кнопкой — конфигурация с интерактивными слотами.'}
        </DemoHint>
        <DemoActions block>
          <Alert {...args} />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
};
export default meta;

type Story = StoryObj<typeof Alert>;

// Alert с onClose + primary/secondary action — единственная конфигурация, на которой
// есть интерактивные элементы (close-button, action-buttons), и hover/focus/pressed
// дают визуальный сигнал. Используется в visual.spec для interaction-states.
export const WithActions: Story = {
  tags: ['test', 'dev'],
  args: {
    title: 'Alert title',
    content: 'Alert description text',
    'data-test-id': TEST_IDS.alert.root,
    onClose: fn(),
    actions: {
      primary: { label: 'Primary', onClick: fn() },
      secondary: { label: 'Secondary', onClick: fn() },
    },
  },
};

export const InactiveActions: StoryObj<{ onAction(): void }> = {
  tags: ['test', 'dev'],
  args: { onAction: fn() },
  render: ({ onAction }) => (
    <>
      <AlertButton label='Retry' aria-label='Retry' loading onClick={onAction} />
      <AlertButton as='a' label='Details' href='#details' disabled onClick={onAction} />
    </>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Retry' }));
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    canvas.getByRole('link', { name: 'Details' }).dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
    expect(args.onAction).not.toHaveBeenCalled();
  },
};
