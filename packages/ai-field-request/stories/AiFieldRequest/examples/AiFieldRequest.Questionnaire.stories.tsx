import { AiFieldRequest, AiFieldRequestProps } from '@ds/ai-field-request';
import { TEST_IDS as PAGER_TEST_IDS } from '@ds/ai-pager';
import { FieldTextArea } from '@ds/fields';
import { EditSVG } from '@ds/icons/interface/product';
import { PlaceholderSVG } from '@ds/icons/interface/system';
import { Checkbox, Radio } from '@ds/toggles';
import { Meta, StoryObj } from '@storybook/react';
import { useId, useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { CONTENT_TEXT, QUESTION_PAGER_ACTIONS } from '../fixtures';
import styles from '../stories.module.scss';
import { TEST_IDS } from '../testIds';

const INITIAL_ITEM = 2;
const QUESTION_TYPES = ['single', 'multiple', 'text'] as const;
const ITEMS_COUNT = QUESTION_TYPES.length;
const OPTIONS = ['option-1', 'option-2', 'option-3'] as const;
const OPTION_LABEL = 'Content text';

type QuestionnaireDemoProps = Pick<
  AiFieldRequestProps,
  'primaryAction' | 'secondaryAction' | 'showMore' | 'onOpenChange'
> & {
  showDisclaimer: boolean;
  onPrimaryAction?(): void;
  onSecondaryAction?(): void;
  onQuestionChange?(item: number): void;
  onClose?(): void;
};
type QuestionnaireArgs = Omit<AiFieldRequestProps, 'onClose'> & QuestionnaireDemoProps;

function QuestionnaireDemo({
  primaryAction,
  secondaryAction,
  showMore,
  showDisclaimer,
  onPrimaryAction,
  onSecondaryAction,
  onQuestionChange,
  onClose,
  onOpenChange,
}: QuestionnaireDemoProps) {
  const [currentItem, setCurrentItem] = useState(INITIAL_ITEM);
  const [open, setOpen] = useState(true);
  const [closed, setClosed] = useState(false);
  const [multiple, setMultiple] = useState<Partial<Record<string, boolean>>>({});
  const [single, setSingle] = useState<Partial<Record<number, string>>>({});
  const [answer, setAnswer] = useState('');
  const groupId = useId();
  const questionType = QUESTION_TYPES[currentItem - 1];
  const isMultiple = questionType === 'multiple';
  const hasTextAnswer = questionType === 'text';
  const choices = hasTextAnswer ? OPTIONS.slice(0, 2) : OPTIONS;
  const Toggle = isMultiple ? Checkbox : Radio;

  if (closed) {
    return null;
  }

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  const handleQuestionChange = (nextItem: number) => {
    setCurrentItem(nextItem);
    onQuestionChange?.(nextItem);
  };

  const handleClose = () => {
    setClosed(true);
    onClose?.();
  };

  const handleOptionChange = (option: string, checked: boolean) => {
    if (isMultiple) {
      setMultiple(previous => ({ ...previous, [option]: checked }));
    } else if (checked) {
      setSingle(previous => ({ ...previous, [currentItem]: option }));
    }
  };

  return (
    <AiFieldRequest
      open={open}
      showMore={showMore}
      onOpenChange={handleOpenChange}
      className={styles.root}
      title='Action [object type]'
      icon={<PlaceholderSVG />}
      pager={{
        ...QUESTION_PAGER_ACTIONS,
        currentItem,
        itemsCount: ITEMS_COUNT,
        onChange: handleQuestionChange,
      }}
      onClose={handleClose}
      hint={showDisclaimer ? <span className={styles.questionnaireHint}>Disclaimer</span> : undefined}
      primaryAction={{ ...primaryAction, onClick: () => onPrimaryAction?.() }}
      secondaryAction={{ ...secondaryAction, onClick: () => onSecondaryAction?.() }}
      content={
        <div className={styles.questionnaire} role='group' aria-labelledby={groupId}>
          <div id={groupId}>{CONTENT_TEXT}</div>
          {choices.map(option => (
            <label className={styles.questionOption} key={option}>
              <span className={styles.questionControl}>
                <Toggle
                  size='xs'
                  name={`${groupId}-${currentItem}`}
                  value={option}
                  checked={isMultiple ? Boolean(multiple[option]) : single[currentItem] === option}
                  onChange={checked => handleOptionChange(option, checked)}
                  data-test-id={isMultiple ? TEST_IDS.questionnaireCheckbox : TEST_IDS.questionnaireRadio}
                />
              </span>
              <span className={styles.questionText}>{OPTION_LABEL}</span>
            </label>
          ))}
          {hasTextAnswer && (
            <div className={styles.questionOption}>
              <span className={styles.questionControl} aria-hidden>
                <EditSVG className={styles.questionIcon} />
              </span>
              <div className={styles.questionTextAnswer}>
                <label className={styles.questionText} htmlFor={`${groupId}-answer`}>
                  {OPTION_LABEL}
                </label>
                <FieldTextArea
                  id={`${groupId}-answer`}
                  size='m'
                  placeholder='Пример значения'
                  minRows={1}
                  value={answer}
                  onChange={setAnswer}
                  showClearButton={false}
                  showCopyButton={false}
                  data-test-id={TEST_IDS.questionnaireAnswer}
                />
              </div>
            </div>
          )}
        </div>
      }
    />
  );
}

const meta: Meta<QuestionnaireArgs> = {
  title: 'Ai/AiFieldRequest/Examples/Questionnaire',
  component: AiFieldRequest,
  parameters: { layout: 'fullscreen', controls: { include: ['showMore', 'showDisclaimer'] } },
  args: {
    title: 'Action [object type]',
    showMore: false,
    showDisclaimer: true,
    primaryAction: { label: 'Label text' },
    secondaryAction: { label: 'Label text' },
    onPrimaryAction: fn(),
    onSecondaryAction: fn(),
    onQuestionChange: fn(),
    onClose: fn(),
    onOpenChange: fn(),
  },
  argTypes: {
    showMore: { control: 'boolean' },
    showDisclaimer: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<QuestionnaireArgs>;

export const Questionnaire: Story = {
  tags: ['dev', 'test'],
  render: args => (
    <DemoPage className={styles.questionnairePage}>
      <DemoPanel className={styles.questionnairePanel} width='wide'>
        <QuestionnaireDemo {...args} />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const document = within(canvasElement.ownerDocument.body);
    const root = await canvas.findByTestId(TEST_IDS.root);
    const pagerLabel = canvas.getByTestId(PAGER_TEST_IDS.label);
    const previous = canvas.getByTestId(PAGER_TEST_IDS.previous);
    const next = canvas.getByTestId(PAGER_TEST_IDS.next);

    await expect(root).toHaveAttribute('data-open', 'true');
    if (args.showMore === false) {
      await expect(canvas.queryByTestId(TEST_IDS.expand)).not.toBeInTheDocument();
    } else {
      await expect(canvas.getByTestId(TEST_IDS.expand)).toBeVisible();
    }
    await expect(canvas.getByTestId(TEST_IDS.close)).toBeVisible();
    await expect(pagerLabel).toHaveTextContent(/^2 .+ 3$/);
    await expect(canvas.getAllByTestId(TEST_IDS.questionnaireCheckbox)).toHaveLength(3);

    await step('Shows the question navigation tooltips', async () => {
      await userEvent.hover(previous);
      await expect(await document.findByTestId(PAGER_TEST_IDS.previousTooltip)).toHaveTextContent('Предыдущий вопрос');
      await userEvent.unhover(previous);

      await userEvent.hover(next);
      await expect(await document.findByTestId(PAGER_TEST_IDS.nextTooltip)).toHaveTextContent('Следующий вопрос');
      await userEvent.unhover(next);
    });

    await userEvent.click(previous);
    await expect(pagerLabel).toHaveTextContent(/^1 .+ 3$/);
    await expect(previous).toBeDisabled();
    await expect(canvas.getAllByTestId(TEST_IDS.questionnaireRadio)).toHaveLength(3);

    await userEvent.click(next);
    await userEvent.click(next);
    await expect(pagerLabel).toHaveTextContent(/^3 .+ 3$/);
    await expect(next).toBeDisabled();
    await expect(canvas.getByTestId(TEST_IDS.questionnaireAnswer)).toBeVisible();

    await userEvent.click(previous);
    await expect(pagerLabel).toHaveTextContent(/^2 .+ 3$/);
    previous.blur();
  },
};
