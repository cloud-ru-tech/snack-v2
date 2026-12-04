import { AiFieldRequest, APPEARANCE } from '@ds/ai-field-request';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { DemoActions, DemoPage, DemoPanel } from '#storybook/components';

import { LONG_CONTENT } from '../fixtures';
import styles from '../stories.module.scss';
import { TEST_IDS } from '../testIds';

const meta: Meta<typeof AiFieldRequest> = {
  title: 'Ai/AiFieldRequest/Tests/Interaction',
  component: AiFieldRequest,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    primaryAction: { label: 'Подтвердить', onClick: fn() },
    secondaryAction: { label: 'Отмена', onClick: fn() },
  },
};

export default meta;
type Story = StoryObj<typeof AiFieldRequest>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  args: { onClose: fn(), onOpenChange: fn() },
  render: args => (
    <DemoPage>
      <DemoPanel>
        <DemoActions align='start'>
          <AiFieldRequest
            {...args}
            className={styles.root}
            title='Удалить виртуальную машину?'
            content={LONG_CONTENT}
            hint='Подсказка под панелью'
            appearance={APPEARANCE.Primary}
            data-test-id={TEST_IDS.root}
          />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId(TEST_IDS.root);
    await expect(root).toBeVisible();

    await canvasElement.ownerDocument.fonts.ready;
    const expand = await canvas.findByTestId(TEST_IDS.expand);
    await waitFor(() => expect(expand).toBeVisible());
    await userEvent.click(expand);
    await expect(root).toHaveAttribute('data-open', 'true');
    expect(args.onOpenChange).toHaveBeenCalledTimes(1);
    expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
    await userEvent.click(expand);
    await expect(root).not.toHaveAttribute('data-open');
    expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
    await expect(expand).toHaveFocus();

    await userEvent.click(canvas.getByTestId(TEST_IDS.primaryAction));
    expect(args.primaryAction.onClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId(TEST_IDS.secondaryAction));
    expect(args.secondaryAction.onClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId(TEST_IDS.close));
    expect(args.onClose).toHaveBeenCalledTimes(1);
  },
};

function ControlledOpenDemo() {
  const [open, setOpen] = useState(false);

  return (
    <AiFieldRequest
      className={styles.root}
      title='Удалить виртуальную машину?'
      content={LONG_CONTENT}
      open={open}
      onOpenChange={setOpen}
      primaryAction={{ label: 'Подтвердить' }}
      secondaryAction={{ label: 'Отмена' }}
      data-test-id={TEST_IDS.root}
    />
  );
}

export const ControlledOpen: Story = {
  tags: ['test', 'dev'],
  render: () => (
    <DemoPage>
      <DemoPanel>
        <DemoActions align='start'>
          <ControlledOpenDemo />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId(TEST_IDS.root);
    await canvasElement.ownerDocument.fonts.ready;
    const expand = await canvas.findByTestId(TEST_IDS.expand);
    await waitFor(() => expect(expand).toBeVisible());
    await userEvent.click(expand);
    await expect(root).toHaveAttribute('data-open', 'true');
  },
};

export const ShortContent: Story = {
  tags: ['test', 'dev'],
  render: () => (
    <DemoPage>
      <DemoPanel>
        <DemoActions align='start'>
          <AiFieldRequest
            className={styles.root}
            title='Удалить виртуальную машину?'
            content='Диски будут удалены вместе с машиной.'
            primaryAction={{ label: 'Подтвердить' }}
            secondaryAction={{ label: 'Отмена' }}
            data-test-id={TEST_IDS.root}
          />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(canvas.getByTestId(TEST_IDS.expand)).toHaveAttribute('aria-hidden', 'true');
  },
};

export const Loading: Story = {
  tags: ['test', 'dev'],
  args: {
    title: 'Удалить виртуальную машину?',
    content: LONG_CONTENT,
    hint: 'Подсказка под панелью',
    primaryAction: { label: 'Подтвердить', loading: true },
    secondaryAction: { label: 'Отмена' },
  },
  render: args => (
    <DemoPage>
      <DemoPanel>
        <DemoActions align='start'>
          <AiFieldRequest {...args} className={styles.root} data-test-id={TEST_IDS.root} />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
};

function ConstrainedHeightDemo() {
  const [open, setOpen] = useState(true);

  return (
    <div className={styles.constrainedParent} data-test-id={TEST_IDS.constrainedParent}>
      <AiFieldRequest
        className={styles.constrainedRoot}
        title='Удалить виртуальную машину?'
        content={LONG_CONTENT}
        hint='Подсказка под панелью'
        appearance={APPEARANCE.Primary}
        primaryAction={{ label: 'Подтвердить' }}
        secondaryAction={{ label: 'Отмена' }}
        open={open}
        onOpenChange={setOpen}
        data-test-id={TEST_IDS.root}
      />
    </div>
  );
}

export const ConstrainedHeight: Story = {
  tags: ['test', 'dev'],
  render: () => (
    <DemoPage>
      <DemoPanel>
        <DemoActions align='start'>
          <ConstrainedHeightDemo />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
};
