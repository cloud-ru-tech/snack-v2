import { Dislike } from '@ds/ai-feedback';
import { TEST_IDS as FIELD_TEST_IDS } from '@ds/fields';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fireEvent, fn, screen, userEvent, waitFor, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { REASONS } from '../reasons';
import { TEST_IDS } from '../testIds';

const MARK_ONLY_ID = `${TEST_IDS.trigger}-mark`;
const HOVER_ID = `${TEST_IDS.trigger}-hover`;
const SUBMITTED_ID = `${TEST_IDS.trigger}-submitted`;
const REASON_ID = REASONS[0].id;
const REASON_LABEL = REASONS[0].label;
const onSubmit = fn();

const meta: Meta<typeof Dislike> = {
  title: 'AI/AiFeedback/Tests/Interaction',
  component: Dislike,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => (
    <DemoPage>
      <DemoPanel>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>
          Нажатие без отметки открывает форму, повторное снимает отметку. Наведение на отмеченную кнопку открывает
          форму, пока отзыв не отправлен.
        </DemoHint>
        <DemoActions align='center'>
          <Dislike data-test-id={TEST_IDS.trigger} onSubmit={onSubmit} reasons={REASONS} />
          <Dislike disclosure={false} data-test-id={MARK_ONLY_ID} />
          <Dislike defaultChecked data-test-id={HOVER_ID} />
          <Dislike defaultChecked submitted data-test-id={SUBMITTED_ID} />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
};

export default meta;
type Story = StoryObj<typeof Dislike>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  play: async ({ canvasElement, step }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const trigger = canvas.getByTestId(TEST_IDS.trigger);
    const markOnly = canvas.getByTestId(MARK_ONLY_ID);
    const hoverTrigger = canvas.getByTestId(HOVER_ID);
    const submittedTrigger = canvas.getByTestId(SUBMITTED_ID);

    await step('disclosure off: click toggles only the mark', async () => {
      await expect(markOnly).toHaveAttribute('aria-pressed', 'false');
      await expect(markOnly).not.toHaveAttribute('aria-expanded');
      await userEvent.click(markOnly);
      await expect(markOnly).toHaveAttribute('aria-pressed', 'true');
      await userEvent.click(markOnly);
      await expect(markOnly).toHaveAttribute('aria-pressed', 'false');
      await expect(screen.queryByTestId(TEST_IDS.form)).toBeNull();
    });

    await step('hover: opens the form without a tooltip', async () => {
      await userEvent.unhover(markOnly);
      await userEvent.hover(hoverTrigger);
      await waitFor(() => expect(screen.getByTestId(TEST_IDS.title)).toBeVisible());
      await expect(hoverTrigger).toHaveAttribute('aria-expanded', 'true');
      await expect(screen.queryByRole('tooltip')).toBeNull();
      await userEvent.click(hoverTrigger);
      await waitFor(() => expect(screen.queryByTestId(TEST_IDS.form)).toBeNull());
      await expect(hoverTrigger).toHaveAttribute('aria-pressed', 'false');
      await userEvent.unhover(hoverTrigger);
    });

    await step('submitted: hover shows the tooltip and does not open the form', async () => {
      await userEvent.hover(submittedTrigger);
      await expect(screen.queryByTestId(TEST_IDS.form)).toBeNull();
      await expect(await screen.findByRole('tooltip')).toBeVisible();
      await userEvent.unhover(submittedTrigger);
    });

    await step('click: marks the answer and opens the form', async () => {
      await userEvent.click(trigger);
      await waitFor(() => expect(screen.getByTestId(TEST_IDS.title)).toBeVisible());
      await expect(trigger).toHaveAttribute('aria-pressed', 'true');
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      await expect(screen.getByTestId(TEST_IDS.submit)).toBeDisabled();
    });

    await step('reason: selecting a chip enables Send and submits the id', async () => {
      const submit = screen.getByTestId(TEST_IDS.submit);
      const reason = within(screen.getByTestId(TEST_IDS.reasons)).getByRole('checkbox', {
        name: name => name.includes(REASON_LABEL),
      });
      const chip = reason.closest('label');
      if (!(chip instanceof HTMLLabelElement)) {
        throw new Error('reason chip has no label');
      }
      await expect(submit).toBeDisabled();
      await userEvent.click(chip);
      await expect(submit).toBeEnabled();
      await userEvent.click(chip);
      await expect(submit).toBeDisabled();
      await userEvent.click(chip);
      await expect(submit).toBeEnabled();
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByTestId(TEST_IDS.form)).toBeNull());
      await userEvent.hover(trigger);
      await waitFor(() => expect(screen.getByTestId(TEST_IDS.form)).toBeVisible());
      const reopened = within(screen.getByTestId(TEST_IDS.reasons)).getByRole('checkbox', {
        name: name => name.includes(REASON_LABEL),
      });
      await expect(reopened).toBeChecked();
      await userEvent.click(screen.getByTestId(TEST_IDS.submit));
      await expect(onSubmit).toHaveBeenCalledWith({ comment: '', reason: REASON_ID });
    });

    await step('comment: typing submits the text with the selected reason', async () => {
      const input = screen.getByTestId(FIELD_TEST_IDS.fieldTextAreaInput);
      await userEvent.click(input);
      // userEvent.type меняет DOM textarea, но не вызывает React onChange у autosize-поля в портале.
      fireEvent.change(input, { target: { value: 'x' } });
      const submit = screen.getByTestId(TEST_IDS.submit);
      await waitFor(() => expect(submit).toBeEnabled());
      await userEvent.click(submit);
      await expect(onSubmit).toHaveBeenLastCalledWith({ comment: 'x', reason: REASON_ID });
    });

    await step('checked click: removes the mark and closes the form', async () => {
      await userEvent.click(trigger);
      await waitFor(() => expect(screen.queryByTestId(TEST_IDS.form)).toBeNull());
      await expect(trigger).toHaveAttribute('aria-pressed', 'false');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });
  },
};
