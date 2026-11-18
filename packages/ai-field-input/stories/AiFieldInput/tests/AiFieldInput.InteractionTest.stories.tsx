import { AiAttachment, ATTACHMENT_STATE, ATTACHMENT_TYPE } from '@ds/ai-attachment';
import {
  AiFieldInput,
  AiFieldInputPlusButton,
  AiFieldInputProps,
  AiFieldInputValue,
  SECURE_MODE,
  SecureMode,
  SEND_STATE,
  SendState,
} from '@ds/ai-field-input';
import { Button } from '@ds/button';
import { TEST_IDS as LIST_TEST_IDS } from '@ds/list';
import { Meta, StoryObj } from '@storybook/react';
import { useRef, useState } from 'react';
import { expect, fireEvent, fn, mocked, userEvent, waitFor, within } from 'storybook/test';

import { DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { FooterLeftActions, useStoryTexts } from '../../fixtures';
import { PLUS_SELECTED_TEST_ID, SENT_COUNT_TEST_ID, TEST_IDS } from '../../testIds';

const TOGGLE_TEST_ID = 'ai-field-input-toggle-disabled';
const SECURE_TOGGLE_TEST_ID = 'ai-field-input-toggle-secure';
const SECURE_MULTILINE_TOGGLE_TEST_ID = 'ai-field-input-toggle-secure-multiline';
const SECURE_SINGLELINE_SWITCH_TEST_ID = 'ai-field-input-switch-secure-singleline';
const FREEZE_TOGGLE_TEST_ID = 'ai-field-input-toggle-freeze';
const FOCUS_TEST_ID = 'ai-field-input-focus';
const CLEAR_AND_LOCK_TEST_ID = 'ai-field-input-clear-and-lock';
const SEND_ACTIVE_TOGGLE_TEST_ID = 'ai-field-input-toggle-send-active';
const handlePlusSelect = fn();

type FocusDemoAttachment = {
  id: string;
  fileName: string;
  failed: boolean;
};

const FOCUS_DEMO_ATTACHMENTS: FocusDemoAttachment[] = [
  { id: 'report', fileName: 'report.pdf', failed: false },
  { id: 'notes', fileName: 'notes.txt', failed: true },
];

function lastCallValue<Rest extends unknown[]>(
  callback?: (value: AiFieldInputValue, ...rest: Rest) => void,
): AiFieldInputValue | undefined {
  return callback ? mocked(callback).mock.lastCall?.[0] : undefined;
}

function toggleSecureMode(mode: SecureMode) {
  return (prev: SecureMode) => (prev === SECURE_MODE.None ? mode : SECURE_MODE.None);
}

function isTextOnly(value?: AiFieldInputValue): boolean {
  return Boolean(value?.every(segment => segment.type === 'text'));
}

const meta: Meta<typeof AiFieldInput> = {
  title: 'AI/AiFieldInput/Tests/Interaction',
  component: AiFieldInput,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    onSend: fn(),
    onChange: fn(),
    'data-test-id': TEST_IDS.root,
  },
};

export default meta;
type Story = StoryObj<typeof AiFieldInput>;

function Controlled(args: AiFieldInputProps) {
  const { valueTextAndSkill, skills } = useStoryTexts();
  const [value, setValue] = useState<AiFieldInputValue>(valueTextAndSkill);
  const [disabled, setDisabled] = useState(false);
  const [secure, setSecure] = useState<SecureMode>(SECURE_MODE.None);
  // Родитель, который не применяет `onChange`: так ведёт себя controlled-логика с асинхронным обновлением.
  const [frozen, setFrozen] = useState(false);
  const fieldRef = useRef<HTMLElement>(null);

  return (
    <>
      <AiFieldInput
        {...args}
        inputRef={fieldRef}
        value={value}
        skills={skills}
        disabled={disabled}
        secure={secure}
        onChange={next => {
          if (!frozen) setValue(next);
          args.onChange?.(next);
        }}
        footerLeftActions={<FooterLeftActions onPlusSelect={handlePlusSelect} modelSearchable />}
      />
      <Button
        label='Toggle secure'
        data-test-id={SECURE_TOGGLE_TEST_ID}
        onClick={() => setSecure(toggleSecureMode(SECURE_MODE.Singleline))}
      />
      <Button
        label='Toggle secure multiline'
        data-test-id={SECURE_MULTILINE_TOGGLE_TEST_ID}
        onClick={() => setSecure(toggleSecureMode(SECURE_MODE.Multiline))}
      />
      <Button
        label='Switch to secure singleline'
        data-test-id={SECURE_SINGLELINE_SWITCH_TEST_ID}
        onClick={() => setSecure(SECURE_MODE.Singleline)}
      />
      <Button label='Toggle disabled' data-test-id={TOGGLE_TEST_ID} onClick={() => setDisabled(prev => !prev)} />
      <Button label='Focus field' data-test-id={FOCUS_TEST_ID} onClick={() => fieldRef.current?.focus()} />
      {/* Отправка в продукте: поле очищают и выключают на время ответа в одном рендере. */}
      <Button
        label='Clear and lock'
        data-test-id={CLEAR_AND_LOCK_TEST_ID}
        onClick={() => {
          setValue([]);
          setDisabled(true);
        }}
      />
      <Button
        label='Toggle frozen value'
        data-test-id={FREEZE_TOGGLE_TEST_ID}
        onClick={() => setFrozen(prev => !prev)}
      />
    </>
  );
}

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: args => (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>Interaction</DemoTitle>
        <DemoHint>
          Enter отправляет, Shift+Enter переносит строку, крестик удаляет чип, «/» вставляет скилл с подсказкой
          параметров, Backspace удаляет чип в два нажатия, кнопки футера открывают списки, secure заменяет редактор
          полем пароля, многострочный secure сохраняет переносы и не отдаёт скрытое значение в буфер, при переходе на
          однострочный переносы убираются, а Enter и кнопка отправляют одно значение, через inputRef ставится фокус,
          очистка вместе с выключением не возвращает текст, disabled выключает футер.
        </DemoHint>
        <Controlled {...args} />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const editor = await canvas.findByTestId(TEST_IDS.editor);

    await step('render: chips from value', async () => {
      await expect(canvas.getAllByTestId(TEST_IDS.chip)).toHaveLength(2);
      await expect(canvas.getByTestId(TEST_IDS.send)).toHaveAttribute('data-state', SEND_STATE.Active);
    });

    await step('keyboard: Shift+Enter inserts a line break', async () => {
      await userEvent.click(editor);
      await userEvent.keyboard('{Shift>}{Enter}{/Shift}вторая строка');
      await waitFor(() => expect(args.onChange).toHaveBeenCalled());
      expect(args.onSend).not.toHaveBeenCalled();
    });

    await step('keyboard: Enter sends the value', async () => {
      await userEvent.keyboard('{Enter}');
      expect(args.onSend).toHaveBeenCalledTimes(1);
      expect(args.onSend).toHaveBeenLastCalledWith(expect.any(Array), SEND_STATE.Active);
    });

    await step('chip: remove button deletes the chip', async () => {
      const [firstRemove] = canvas.getAllByTestId(TEST_IDS.chipRemove);
      await userEvent.pointer({ keys: '[MouseLeft>]', target: firstRemove });
      await waitFor(() => expect(canvas.getAllByTestId(TEST_IDS.chip)).toHaveLength(1));
    });

    await step('menu: Plus opens the list and reports the selected item', async () => {
      handlePlusSelect.mockClear();
      const plus = canvas.getByTestId(TEST_IDS.plus);

      await userEvent.click(plus);
      await expect(plus).toHaveAttribute('data-pressed', 'true');

      const [firstItem] = await within(document.body).findAllByTestId(TEST_IDS.menuItem);
      await userEvent.click(firstItem);

      expect(handlePlusSelect).toHaveBeenCalledWith('files');
      await waitFor(() => expect(plus).not.toHaveAttribute('data-pressed'));
    });

    await step('menu: Model search filters the list, selection updates the label', async () => {
      const model = canvas.getByTestId(TEST_IDS.model);
      const body = within(document.body);

      await userEvent.click(model);
      const searchItem = await body.findByTestId(LIST_TEST_IDS.searchItem);
      // У поля поиска Droplist нет своего data-test-id, а клик по обёртке не переводит фокус в input.
      const searchInput = searchItem.querySelector('input');
      if (!searchInput) throw new Error('Droplist search input not found');
      await userEvent.type(searchInput, 'Lite');
      await waitFor(() => expect(body.getAllByTestId(TEST_IDS.menuItem)).toHaveLength(2));

      await userEvent.click(body.getAllByTestId(TEST_IDS.menuItem)[1]);
      await waitFor(() => expect(model).toHaveTextContent('GigaChat Lite'));
    });

    await step('keyboard: Enter opens the Effort list, Escape closes it', async () => {
      const effort = canvas.getByTestId(TEST_IDS.effort);

      effort.focus();
      await userEvent.keyboard('{Enter}');
      await expect(await within(document.body).findByTestId(TEST_IDS.menu)).toBeVisible();

      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(within(document.body).queryByTestId(TEST_IDS.menu)).toBeNull());
      await expect(effort).not.toHaveAttribute('data-pressed');
    });

    await step('skill: params hint after the chip disappears on typing', async () => {
      // Каретка в конец поля: без этого клик ставит её в произвольную точку текста.
      editor.focus();
      const selection = editor.ownerDocument.getSelection();
      selection?.selectAllChildren(editor);
      selection?.collapseToEnd();

      await userEvent.keyboard(' /tr');
      await expect(await canvas.findByTestId(TEST_IDS.actionList)).toBeVisible();
      await userEvent.keyboard('{Enter}');

      await expect(await canvas.findByTestId(TEST_IDS.chipHint)).toBeVisible();
      await userEvent.keyboard('en');
      await waitFor(() => expect(canvas.queryByTestId(TEST_IDS.chipHint)).toBeNull());

      await userEvent.keyboard('{Backspace}{Backspace}');
      await expect(await canvas.findByTestId(TEST_IDS.chipHint)).toBeVisible();
    });

    await step('keyboard: Backspace selects the chip first, then deletes it', async () => {
      const chipsBefore = canvas.getAllByTestId(TEST_IDS.chip).length;

      await userEvent.keyboard('{Backspace}');
      await waitFor(() => expect(canvas.getAllByTestId(TEST_IDS.chip).at(-1)).toHaveAttribute('data-pressed', 'true'));
      await expect(canvas.getAllByTestId(TEST_IDS.chip)).toHaveLength(chipsBefore);

      await userEvent.keyboard('{Backspace}');
      await waitFor(() => expect(canvas.getAllByTestId(TEST_IDS.chip)).toHaveLength(chipsBefore - 1));
    });

    await step('search: slash before a word opens the list without the search hint', async () => {
      await userEvent.keyboard(' word{ArrowLeft}{ArrowLeft}{ArrowLeft}{ArrowLeft}/');
      await expect(await canvas.findByTestId(TEST_IDS.actionList)).toBeVisible();
      await expect(canvas.queryByTestId(TEST_IDS.searchHint)).toBeNull();

      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(canvas.queryByTestId(TEST_IDS.actionList)).toBeNull());
    });

    await step('search: slash glued to a word does not open the list', async () => {
      // После Escape каретка стоит за «/»: четыре шага вправо — в конец слова. End в contenteditable тестовая среда не поддерживает.
      await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}{ArrowRight} x/');
      await expect(canvas.queryByTestId(TEST_IDS.actionList)).toBeNull();
    });

    await step('secure: entering drops chips from the value', async () => {
      expect(canvas.queryAllByTestId(TEST_IDS.chip).length).toBeGreaterThan(0);

      await userEvent.click(canvas.getByTestId(SECURE_TOGGLE_TEST_ID));
      await canvas.findByTestId(TEST_IDS.secureInput);
      await waitFor(() => expect(isTextOnly(lastCallValue(args.onChange))).toBe(true));

      await userEvent.click(canvas.getByTestId(TEST_IDS.send));
      expect(isTextOnly(lastCallValue(args.onSend))).toBe(true);
    });

    await step('secure: password input, eye keeps the caret, submit and exit hide the value', async () => {
      const input = await canvas.findByTestId(TEST_IDS.secureInput);
      await expect(canvas.queryByTestId(TEST_IDS.editor)).toBeNull();
      await expect(input).toHaveAttribute('type', 'password');

      await userEvent.clear(input);
      await userEvent.type(input, 'sk/@1');
      await expect(canvas.queryByTestId(TEST_IDS.actionList)).toBeNull();

      const eye = canvas.getByTestId(TEST_IDS.secureToggle);
      await userEvent.click(eye);
      await expect(input).toHaveAttribute('type', 'text');
      await expect(eye).toHaveAttribute('aria-pressed', 'true');
      await expect(input).toHaveFocus();

      await userEvent.keyboard('{Shift>}{Enter}{/Shift}');
      await expect(input).toHaveValue('sk/@1');

      await userEvent.keyboard('{Enter}');
      await expect(args.onSend).toHaveBeenLastCalledWith([{ type: 'text', text: 'sk/@1' }], SEND_STATE.Active);
      await expect(input).toHaveAttribute('type', 'password');
      await expect(eye).toHaveAttribute('aria-pressed', 'false');

      // Родитель не применяет очистку: секрет всё равно не попадает в редактор.
      await userEvent.click(canvas.getByTestId(FREEZE_TOGGLE_TEST_ID));
      await userEvent.click(canvas.getByTestId(SECURE_TOGGLE_TEST_ID));
      await waitFor(() => expect(args.onChange).toHaveBeenLastCalledWith([]));
      const plainEditor = await canvas.findByTestId(TEST_IDS.editor);
      await expect(plainEditor).toBeVisible();
      await expect(plainEditor).not.toHaveTextContent('sk/@1');
      await expect(canvas.queryByTestId(TEST_IDS.secureToggle)).toBeNull();
      await userEvent.click(canvas.getByTestId(FREEZE_TOGGLE_TEST_ID));
    });

    await step('secure multiline: textarea keeps line breaks, the hidden value is not copied', async () => {
      await userEvent.click(canvas.getByTestId(SECURE_MULTILINE_TOGGLE_TEST_ID));
      const textarea = await canvas.findByTestId(TEST_IDS.secureInput);
      await expect(textarea.tagName).toBe('TEXTAREA');

      // Родитель в прошлом шаге не применил очистку: в поле вернулось его значение.
      await userEvent.clear(textarea);
      await userEvent.type(textarea, 'key-line-1{Shift>}{Enter}{/Shift}key-line-2');
      await expect(textarea).toHaveValue('key-line-1\nkey-line-2');
      // Значение живёт только в DOM-свойстве, в разметку секрет не попадает.
      await expect(textarea.outerHTML).not.toContain('key-line');

      // `fireEvent` возвращает `false`, если обработчик отменил событие.
      await expect(fireEvent.copy(textarea)).toBe(false);
      await expect(fireEvent.cut(textarea)).toBe(false);
      await userEvent.click(canvas.getByTestId(TEST_IDS.secureToggle));
      await expect(fireEvent.copy(textarea)).toBe(true);
      await expect(textarea).toHaveFocus();

      await userEvent.keyboard('{Enter}');
      await expect(args.onSend).toHaveBeenLastCalledWith(
        [{ type: 'text', text: 'key-line-1\nkey-line-2' }],
        SEND_STATE.Active,
      );
      await expect(canvas.getByTestId(TEST_IDS.secureToggle)).toHaveAttribute('aria-pressed', 'false');
      await expect(fireEvent.copy(textarea)).toBe(false);
    });

    await step(
      'secure multiline → singleline: line breaks are dropped, Enter and the button send the same value',
      async () => {
        const singleLineValue = [{ type: 'text', text: 'key-line-1key-line-2' }];

        await userEvent.click(canvas.getByTestId(SECURE_SINGLELINE_SWITCH_TEST_ID));
        const input = await canvas.findByTestId(TEST_IDS.secureInput);
        await expect(input.tagName).toBe('INPUT');
        await waitFor(() => expect(args.onChange).toHaveBeenLastCalledWith(singleLineValue));

        await userEvent.click(input);
        await userEvent.keyboard('{Enter}');
        await expect(args.onSend).toHaveBeenLastCalledWith(singleLineValue, SEND_STATE.Active);

        await userEvent.click(canvas.getByTestId(TEST_IDS.send));
        await expect(args.onSend).toHaveBeenLastCalledWith(singleLineValue, SEND_STATE.Active);
      },
    );

    await step('inputRef: focus() reaches the secure field and the editor', async () => {
      await userEvent.click(canvas.getByTestId(FOCUS_TEST_ID));
      await waitFor(() => expect(canvas.getByTestId(TEST_IDS.secureInput)).toHaveFocus());

      await userEvent.click(canvas.getByTestId(SECURE_MULTILINE_TOGGLE_TEST_ID));
      const plainEditor = await canvas.findByTestId(TEST_IDS.editor);
      await userEvent.click(canvas.getByTestId(FOCUS_TEST_ID));
      await waitFor(() => expect(plainEditor).toHaveFocus());
    });

    await step('submit: clearing and disabling in one render does not bring the text back', async () => {
      await userEvent.keyboard('отправленный текст');
      await waitFor(() => expect(canvas.getByTestId(TEST_IDS.editor)).toHaveTextContent('отправленный текст'));
      if (args.onChange) mocked(args.onChange).mockClear();

      await userEvent.click(canvas.getByTestId(CLEAR_AND_LOCK_TEST_ID));
      // Новый контент редактор ставит в микротаске: ждём кадр, чтобы поймать возможный возврат текста.
      await new Promise(resolve => requestAnimationFrame(resolve));

      await expect(canvas.getByTestId(TEST_IDS.editor)).not.toHaveTextContent('отправленный текст');
      await expect(args.onChange).not.toHaveBeenCalled();

      await userEvent.click(canvas.getByTestId(TOGGLE_TEST_ID));
    });

    await step('disabled: footer buttons follow the field', async () => {
      await userEvent.click(canvas.getByTestId(TOGGLE_TEST_ID));
      await expect(canvas.getByTestId(TEST_IDS.plus)).toBeDisabled();
      await expect(canvas.getByTestId(TEST_IDS.send)).toBeDisabled();
    });
  },
};

function SendEmptyDemo(args: AiFieldInputProps) {
  const [sendActive, setSendActive] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <>
      <AiFieldInput {...args} disabled={disabled} send={sendActive ? { state: SEND_STATE.Active } : undefined} />
      <Button
        label='Toggle send active'
        data-test-id={SEND_ACTIVE_TOGGLE_TEST_ID}
        onClick={() => setSendActive(prev => !prev)}
      />
      <Button label='Toggle disabled' data-test-id={TOGGLE_TEST_ID} onClick={() => setDisabled(prev => !prev)} />
    </>
  );
}

export const SendEmpty: Story = {
  tags: ['test', 'dev'],
  render: args => (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>Send empty</DemoTitle>
        <DemoHint>
          Без `send.state` пустое поле не отправляется. Явный `send.state: active` отправляет и пустое значение — так
          отправляют одни вложения. Выключенное поле не отправляет ничего.
        </DemoHint>
        <SendEmptyDemo {...args} />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const editor = await canvas.findByTestId(TEST_IDS.editor);
    const sendButton = canvas.getByTestId(TEST_IDS.send);

    await step('auto state: empty value is not sent by Enter or the button', async () => {
      await expect(sendButton).toHaveAttribute('data-state', SEND_STATE.Disabled);
      await userEvent.click(editor);
      await userEvent.keyboard('{Enter}');
      // Выключенная кнопка не принимает указатель: клик проверяем событием напрямую.
      fireEvent.click(sendButton);
      expect(args.onSend).not.toHaveBeenCalled();
    });

    await step('explicit active: empty value is sent by the button and by Enter', async () => {
      await userEvent.click(canvas.getByTestId(SEND_ACTIVE_TOGGLE_TEST_ID));
      await expect(sendButton).toHaveAttribute('data-state', SEND_STATE.Active);

      await userEvent.click(sendButton);
      expect(args.onSend).toHaveBeenCalledTimes(1);
      expect(args.onSend).toHaveBeenLastCalledWith([], SEND_STATE.Active);

      await userEvent.click(editor);
      await userEvent.keyboard('{Enter}');
      expect(args.onSend).toHaveBeenCalledTimes(2);
      expect(args.onSend).toHaveBeenLastCalledWith([], SEND_STATE.Active);
    });

    await step('disabled field: explicit active does not send', async () => {
      if (args.onSend) mocked(args.onSend).mockClear();
      await userEvent.click(canvas.getByTestId(TOGGLE_TEST_ID));
      await expect(sendButton).toHaveAttribute('data-state', SEND_STATE.Disabled);

      fireEvent.click(sendButton);
      await userEvent.keyboard('{Enter}');
      expect(args.onSend).not.toHaveBeenCalled();
    });
  },
};

function FieldFocusDemo(args: AiFieldInputProps) {
  const { menus, tooltips } = useStoryTexts();
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [attachments, setAttachments] = useState(FOCUS_DEMO_ATTACHMENTS);
  const [sentCount, setSentCount] = useState(0);
  const [plusSelected, setPlusSelected] = useState('');

  const handleSend = (next: AiFieldInputValue, state: SendState) => {
    args.onSend?.(next, state);
    setValue([]);
    setSentCount(count => count + 1);
  };

  const removeAttachment = (id: string) => setAttachments(prev => prev.filter(item => item.id !== id));
  const retryAttachment = (id: string) =>
    setAttachments(prev => prev.map(item => (item.id === id ? { ...item, failed: false } : item)));

  return (
    <>
      <AiFieldInput
        {...args}
        value={value}
        onChange={setValue}
        onSend={handleSend}
        attachments={attachments.map(item => (
          <AiAttachment
            key={item.id}
            type={ATTACHMENT_TYPE.File}
            fileName={item.fileName}
            state={item.failed ? ATTACHMENT_STATE.Error : ATTACHMENT_STATE.Default}
            onRemove={() => removeAttachment(item.id)}
            onRetry={() => retryAttachment(item.id)}
          />
        ))}
        footerLeftActions={
          <AiFieldInputPlusButton items={menus.plus} tooltip={{ content: tooltips.plus }} onSelect={setPlusSelected} />
        }
      />
      <span data-test-id={SENT_COUNT_TEST_ID}>{sentCount}</span>
      <span data-test-id={PLUS_SELECTED_TEST_ID}>{plusSelected}</span>
    </>
  );
}

/** Для Playwright: `__test__/AiFieldInput/interaction.spec.ts`, режим и выключение задаются аргументами. */
export const FieldFocus: Story = {
  tags: ['test', 'dev'],
  args: {
    secure: SECURE_MODE.None,
    disabled: false,
  },
  render: args => (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>Field focus</DemoTitle>
        <DemoHint>
          Клик в пустое место рамки — паддинг, промежуток над футером, пустое место футера — ставит фокус в поле и не
          сбрасывает каретку. Кнопки футера, вложения и их кнопки работают как раньше, на выключенном поле фокус не
          ставится.
        </DemoHint>
        <FieldFocusDemo {...args} />
      </DemoPanel>
    </DemoPage>
  ),
};
