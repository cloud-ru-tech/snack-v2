import { Dislike, DislikeProps, FORM_STATE, FormState } from '@ds/ai-feedback';
import { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef, useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import { expect, screen, userEvent, waitFor } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { REASONS } from './reasons';
import { TEST_IDS } from './testIds';

const SUBMIT_PREVIEW_DELAY = 600;

/** Фаза отправки перекрывает обычное состояние. Готовность по причине и комментарию считает форма. */
function resolvePreviewState(phase: FormState): FormState {
  if (phase === FORM_STATE.Loading || phase === FORM_STATE.Error) {
    return phase;
  }

  return FORM_STATE.Default;
}

function PlaygroundForm(args: DislikeProps) {
  const [phase, setPhase] = useState<FormState>(FORM_STATE.Default);
  const argComment = args.comment;
  const argDefaultComment = args.defaultComment ?? '';
  const [comment, setComment] = useState(argComment ?? argDefaultComment);
  const pendingComment = useRef<string | null>(null);
  // Значение из панели приходит следующим сообщением. Локальное состояние красит кнопку в том же кадре.
  const [open, setOpen] = useState(args.open ?? false);
  const [checked, setChecked] = useState(args.checked ?? false);
  const pendingOpen = useRef<boolean | null>(null);
  const pendingChecked = useRef<boolean | null>(null);
  const state = resolvePreviewState(phase);

  useEffect(() => {
    if (phase !== FORM_STATE.Loading) {
      return;
    }

    const timeoutId = setTimeout(() => setPhase(FORM_STATE.Error), SUBMIT_PREVIEW_DELAY);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [phase]);

  useEffect(() => {
    if (pendingOpen.current !== null) {
      if (args.open === pendingOpen.current) {
        pendingOpen.current = null;
      }
      return;
    }

    setOpen(args.open ?? false);
  }, [args.open]);

  useEffect(() => {
    if (pendingChecked.current !== null) {
      if (args.checked === pendingChecked.current) {
        pendingChecked.current = null;
      }
      return;
    }

    setChecked(args.checked ?? false);
  }, [args.checked]);

  useEffect(() => {
    if (pendingComment.current !== null) {
      if (argComment === pendingComment.current) {
        pendingComment.current = null;
      }
      return;
    }

    setComment(argComment ?? argDefaultComment);
  }, [argComment, argDefaultComment]);

  const handleSubmit = () => {
    setPhase(FORM_STATE.Loading);
  };

  const handleOpenChange = (next: boolean) => {
    pendingOpen.current = next;
    setOpen(next);
    args.onOpenChange?.(next);
    if (!next && phase !== FORM_STATE.Loading) {
      setPhase(FORM_STATE.Default);
    }
  };

  const handleCheckedChange = (next: boolean) => {
    pendingChecked.current = next;
    setChecked(next);
    args.onCheckedChange?.(next);
  };

  const handleCommentChange = (next: string) => {
    pendingComment.current = next;
    setComment(next);
    args.onCommentChange?.(next);
  };

  return (
    <Dislike
      {...args}
      open={open}
      checked={checked}
      state={args.state ?? state}
      comment={comment}
      onCommentChange={handleCommentChange}
      onSubmit={handleSubmit}
      onOpenChange={handleOpenChange}
      onCheckedChange={handleCheckedChange}
    />
  );
}

const meta: Meta<typeof Dislike> = {
  title: 'AI/AiFeedback',
  component: Dislike,
  parameters: { layout: 'fullscreen' },
  args: {
    disclosure: true,
    open: false,
    showComment: true,
    reasons: REASONS,
    'data-test-id': TEST_IDS.trigger,
  },
  argTypes: {
    state: { control: 'radio', options: Object.values(FORM_STATE) },
    onCheckedChange: { table: { disable: true } },
    onOpenChange: { table: { disable: true } },
    onSubmit: { table: { disable: true } },
    onSupport: { table: { disable: true } },
    onCommentChange: { table: { disable: true } },
    onReasonChange: { table: { disable: true } },
    reason: { table: { disable: true } },
    reasons: {
      control: 'select',
      options: ['preset'],
      mapping: { preset: REASONS },
    },
    onClick: { table: { disable: true } },
    onMouseEnter: { table: { disable: true } },
    // `open` и `checked` заданы в рендере и меняются по нажатию, поэтому начальные значения до кнопки не доходят.
    defaultOpen: { table: { disable: true } },
    defaultChecked: { table: { disable: true } },
  },
  render: function Render(args: DislikeProps) {
    const [, updateArgs] = useArgs<DislikeProps>();
    const handleOpenChange = (next: boolean) => updateArgs({ open: next });
    const handleCheckedChange = (next: boolean) => updateArgs({ checked: next });
    const handleCommentChange = (next: string) => updateArgs({ comment: next });

    return (
      <DemoPage>
        <DemoPanel>
          <DemoTitle>Playground</DemoTitle>
          <DemoHint>
            Нажатие отмечает ответ и открывает форму. На десктопе форма в поповере, на мобильной раскладке — в нижнем
            листе.
          </DemoHint>
          <DemoActions align='center'>
            <PlaygroundForm
              {...args}
              onOpenChange={handleOpenChange}
              onCheckedChange={handleCheckedChange}
              onCommentChange={handleCommentChange}
            />
          </DemoActions>
        </DemoPanel>
      </DemoPage>
    );
  },
};

export default meta;
type Story = StoryObj<typeof Dislike>;

export const Playground: Story = {
  args: {
    showSupport: true,
  },

  tags: ['dev', 'test'],

  play: async () => {
    const trigger = screen.getByTestId(TEST_IDS.trigger);
    await expect(trigger).toBeVisible();
    // URL args / e2e могут уже открыть форму или выставить checked.
    // Клик по отмеченной кнопке снимает отметку и закрывает форму.
    if (trigger.getAttribute('aria-expanded') === 'true') {
      await expect(screen.getByTestId(TEST_IDS.title)).toBeVisible();
      return;
    }
    if (trigger.getAttribute('aria-pressed') === 'true') {
      return;
    }
    await userEvent.click(trigger);
    await waitFor(() => expect(screen.getByTestId(TEST_IDS.title)).toBeVisible());
    await expect(trigger).toHaveAttribute('aria-pressed', 'true');
  },
};
