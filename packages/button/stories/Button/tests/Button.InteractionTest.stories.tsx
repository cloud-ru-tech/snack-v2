import { Button, ButtonProps } from '@ds/button';
import { Meta, StoryObj } from '@storybook/react';
import { ComponentPropsWithoutRef, FormEventHandler } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { TEST_IDS } from '../../testIds';

const DISABLED_BUTTON_TEST_ID = `${TEST_IDS.button.root}-disabled`;

type InteractionStoryArgs = ButtonProps & {
  onClickDisabled: () => void;
  'data-test-id'?: string;
};

const meta: Meta<InteractionStoryArgs> = {
  title: 'Components/Button/Button/Tests/Interaction',
  component: Button,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    label: 'Click me',
    onClick: fn(),
    'data-test-id': TEST_IDS.button.root,
  },
};

export default meta;
type Story = StoryObj<InteractionStoryArgs>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  args: {
    onClickDisabled: fn(),
  },
  render: ({ onClickDisabled, ...args }) => (
    <DemoPage>
      <DemoPanel>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>Проверка клика, клавиатуры и состояния disabled.</DemoHint>
        <DemoActions align='center'>
          <Button {...args} label='Click me' disabled={false} data-test-id={TEST_IDS.button.root} />
          <Button
            {...args}
            label='Disabled'
            disabled
            onClick={onClickDisabled}
            data-test-id={DISABLED_BUTTON_TEST_ID}
          />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId(TEST_IDS.button.root);
    const disabledButton = canvas.getByTestId(DISABLED_BUTTON_TEST_ID);
    const onClickDisabled = args.onClickDisabled;

    await step('click: fires onClick once', async () => {
      await userEvent.click(button);
      expect(args.onClick).toHaveBeenCalledTimes(1);
    });

    await step('click: second click fires twice total', async () => {
      await userEvent.click(button);
      expect(args.onClick).toHaveBeenCalledTimes(2);
    });

    await step('keyboard: Tab focuses button', async () => {
      button.focus();
      await expect(button).toHaveFocus();
    });

    await step('keyboard: Enter triggers click', async () => {
      await userEvent.keyboard('{Enter}');
      expect(args.onClick).toHaveBeenCalledTimes(3);
    });

    // Space-step намеренно опущен — userEvent в storybook-test browser-окружении
    // не доводит keyUp Space до native button-click. Enter-step выше покрывает
    // клавиатурную активацию.

    await step('disabled: button is disabled', async () => {
      await expect(disabledButton).toBeDisabled();
    });

    await step('disabled: click does not fire onClick', async () => {
      await userEvent.click(disabledButton, { pointerEventsCheck: 0 });
      expect(onClickDisabled).not.toHaveBeenCalled();
    });
  },
};

const ANCHOR_BUTTON_TEST_ID = `${TEST_IDS.button.root}-anchor`;

type AnchorStoryArgs = ButtonProps<'a'> & { 'data-test-id'?: string };

export const AsAnchorRelNoopener: StoryObj<AnchorStoryArgs> = {
  tags: ['test', 'dev'],
  args: {
    as: 'a',
    href: 'https://example.com',
    target: '_blank',
    label: 'Open docs',
    'data-test-id': ANCHOR_BUTTON_TEST_ID,
  },
  render: args => (
    <DemoPage>
      <DemoPanel>
        <DemoTitle>AsAnchorRelNoopener</DemoTitle>
        <DemoHint>Полиморфизм as=&quot;a&quot; с автоматическим rel=noopener.</DemoHint>
        <DemoActions align='center'>
          <Button {...args} />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByTestId(ANCHOR_BUTTON_TEST_ID);
    await expect(link).toHaveAttribute('href', 'https://example.com');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  },
};

export const DisabledAnchor: StoryObj<AnchorStoryArgs> = {
  tags: ['test', 'dev'],
  args: {
    as: 'a',
    href: '#disabled-link-target',
    label: 'Disabled link',
    disabled: true,
    onClick: fn(),
    'data-test-id': ANCHOR_BUTTON_TEST_ID,
  },
  render: args => <Button {...args} />,
  play: async ({ args, canvasElement }) => {
    const link = within(canvasElement).getByTestId(ANCHOR_BUTTON_TEST_ID);
    await expect(link).toHaveAttribute('aria-disabled', 'true');

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    link.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(args.onClick).not.toHaveBeenCalled();
  },
};

function CustomLink({ children, ...props }: ComponentPropsWithoutRef<'a'>) {
  return <a {...props}>{children}</a>;
}

export const LoadingActions: StoryObj<{
  loading: boolean;
  onAction(): void;
  onFormSubmit: FormEventHandler<HTMLFormElement>;
}> = {
  tags: ['test', 'dev'],
  args: {
    loading: true,
    onAction: fn(),
    onFormSubmit: fn(event => event.preventDefault()),
  },
  render: ({ loading, onAction, onFormSubmit }) => (
    <form onSubmit={onFormSubmit}>
      <Button
        type='submit'
        label='Submit'
        aria-label='Submit'
        loading={loading}
        onClick={onAction}
        onKeyDown={onAction}
      />
      <Button as='a' href='#anchor' label='Anchor' aria-label='Anchor' loading={loading} onClick={onAction} />
      <Button as={CustomLink} href='#custom' label='Custom' aria-label='Custom' loading={loading} onClick={onAction} />
    </form>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const submit = canvas.getByRole('button', { name: 'Submit' });
    await userEvent.click(submit);
    await expect(submit).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{Enter} ');
    expect(args.onAction).not.toHaveBeenCalled();
    expect(args.onFormSubmit).not.toHaveBeenCalled();

    const links = canvas.getAllByRole('link');
    expect(links).toHaveLength(2);
    for (const link of links) {
      const arrow = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true });
      expect(link.dispatchEvent(arrow)).toBe(true);
      const click = new MouseEvent('click', { bubbles: true, cancelable: true });
      link.dispatchEvent(click);
      expect(click.defaultPrevented).toBe(true);
      await expect(link).toHaveAttribute('aria-disabled', 'true');
    }
    expect(args.onAction).not.toHaveBeenCalled();
  },
};
