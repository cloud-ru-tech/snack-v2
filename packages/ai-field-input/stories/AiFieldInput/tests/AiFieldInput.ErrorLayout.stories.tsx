import { AiFieldInput, AiFieldInputProps } from '@ds/ai-field-input';
import { Button } from '@ds/button';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { FooterLeftActions, FooterRightActions, useStoryTexts } from '../../fixtures';
import styles from '../../styles.module.scss';
import { TEST_IDS } from '../../testIds';

const ERROR_TOGGLE_TEST_ID = 'ai-field-input-toggle-error';
const DISCLAIMER_TOGGLE_TEST_ID = 'ai-field-input-toggle-disclaimer';

const meta: Meta<typeof AiFieldInput> = {
  title: 'AI/AiFieldInput/Tests/ErrorLayout',
  component: AiFieldInput,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { 'data-test-id': TEST_IDS.root },
};

export default meta;
type Story = StoryObj<typeof AiFieldInput>;

function ErrorLayoutDemo(args: AiFieldInputProps) {
  const texts = useStoryTexts();
  const [showError, setShowError] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  const handleErrorToggle = () => setShowError(prev => !prev);
  const handleDisclaimerToggle = () => setShowDisclaimer(prev => !prev);

  return (
    <>
      <DemoActions align='center'>
        <Button label='Toggle error' data-test-id={ERROR_TOGGLE_TEST_ID} onClick={handleErrorToggle} />
        <Button label='Toggle disclaimer' data-test-id={DISCLAIMER_TOGGLE_TEST_ID} onClick={handleDisclaimerToggle} />
      </DemoActions>
      <div className={styles.chatFrame}>
        <AiFieldInput
          {...args}
          placeholder={texts.placeholder}
          defaultValue={texts.valueTextAndSkill}
          error={showError ? texts.errorLength : undefined}
          length={showError ? { current: 3002, max: 3000 } : undefined}
          disclaimer={showDisclaimer ? undefined : null}
          footerLeftActions={<FooterLeftActions />}
          footerRightActions={<FooterRightActions />}
        />
      </div>
    </>
  );
}

function measure(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  return {
    rootHeight: canvas.getByTestId(TEST_IDS.root).getBoundingClientRect().height,
    fieldTop: canvas.getByTestId(TEST_IDS.field).getBoundingClientRect().top,
  };
}

export const ErrorLayout: Story = {
  tags: ['test', 'dev'],
  render: args => (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>ErrorLayout</DemoTitle>
        <DemoHint>
          Поле прижато к низу контейнера. Ошибка встаёт на место дисклеймера: высота поля и его положение не меняются.
        </DemoHint>
        <ErrorLayoutDemo {...args} />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const initial = measure(canvasElement);

    await step('error replaces the disclaimer: the field does not move', async () => {
      await userEvent.click(canvas.getByTestId(ERROR_TOGGLE_TEST_ID));
      const errorHint = await canvas.findByTestId(TEST_IDS.error);

      await expect(errorHint).toBeVisible();
      await expect(canvas.getByTestId(TEST_IDS.disclaimer)).not.toBeVisible();
      expect(measure(canvasElement)).toEqual(initial);
    });

    await step('aria-describedby of the editor points to the error', async () => {
      const describedBy = canvas.getByTestId(TEST_IDS.editor).getAttribute('aria-describedby');
      const errorContainer = describedBy ? canvasElement.ownerDocument.getElementById(describedBy) : null;

      expect(errorContainer).not.toBeNull();
      expect(errorContainer?.contains(canvas.getByTestId(TEST_IDS.error))).toBe(true);
    });

    await step('error hidden: the disclaimer is back, the field does not move', async () => {
      await userEvent.click(canvas.getByTestId(ERROR_TOGGLE_TEST_ID));
      await waitFor(() => expect(canvas.queryByTestId(TEST_IDS.error)).toBeNull());

      await expect(canvas.getByTestId(TEST_IDS.disclaimer)).toBeVisible();
      await expect(canvas.getByTestId(TEST_IDS.editor)).not.toHaveAttribute('aria-describedby');
      expect(measure(canvasElement)).toEqual(initial);
    });

    await step('disclaimer=null: the empty row keeps its height with and without the error', async () => {
      await userEvent.click(canvas.getByTestId(DISCLAIMER_TOGGLE_TEST_ID));
      await waitFor(() => expect(canvas.getByTestId(TEST_IDS.disclaimer)).toBeEmptyDOMElement());
      expect(measure(canvasElement)).toEqual(initial);

      await userEvent.click(canvas.getByTestId(ERROR_TOGGLE_TEST_ID));
      await expect(await canvas.findByTestId(TEST_IDS.error)).toBeVisible();
      expect(measure(canvasElement)).toEqual(initial);

      await userEvent.click(canvas.getByTestId(ERROR_TOGGLE_TEST_ID));
      await waitFor(() => expect(canvas.queryByTestId(TEST_IDS.error)).toBeNull());
      expect(measure(canvasElement)).toEqual(initial);
    });
  },
};
