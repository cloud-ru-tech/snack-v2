import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { useLayoutEffect } from '@ds/utils';
import { ChangeEvent, ClipboardEvent, DragEvent, KeyboardEvent, Ref, useCallback, useRef } from 'react';

import { TEST_IDS } from '../../constants';
import { AiFieldInputValue } from '../../types';
import { segmentsToText, textToSegments } from '../../utils';
import { assignRef } from '../shared';
import { useAutoHeight } from './hooks';
import styles from './styles.module.scss';

export type SecureFieldElement = HTMLInputElement | HTMLTextAreaElement;

export type SecureInputProps = {
  value: AiFieldInputValue;
  onChange(value: AiFieldInputValue): void;
  onSubmit(value: AiFieldInputValue): void;
  placeholder?: string;
  disabled: boolean;
  /** Поле в состоянии ошибки: `aria-invalid`. */
  invalid: boolean;
  /** `id` строки ошибки для `aria-describedby`. */
  describedBy?: string;
  /** Значение скрыто. */
  masked: boolean;
  /** Многострочное поле `<textarea>` вместо однострочного `<input>`. */
  multiline: boolean;
  /** Внешний ref на поле — `inputRef` из пропсов `AiFieldInput`. */
  inputRef?: Ref<HTMLElement>;
  /** Внутренний ref `AiFieldInput` на поле: через него ставится фокус по клику в рамку. */
  fieldRef?: Ref<SecureFieldElement>;
  /** Файлы из буфера при вставке. Задан — файл не вставляется текстом, а уходит сюда. */
  onPasteFiles?(files: File[]): void;
};

type InputSelection = {
  start: number | null;
  end: number | null;
};

/**
 * Поле режима `secure`.
 *
 * Однострочное — нативный `<input>`: с `type="password"` браузер сам скрывает значение, не даёт его
 * скопировать или вырезать, а скринридер не зачитывает. Переносы строк при вставке браузер удаляет.
 *
 * Многострочное — `<textarea>` для SSH- и PEM-ключей. Скрытие — `-webkit-text-security: disc`;
 * копирование, вырезание и перетаскивание скрытого значения гасятся вручную, `type="password"` здесь нет.
 */
export function SecureInput({
  value,
  onChange,
  onSubmit,
  placeholder,
  disabled,
  invalid,
  describedBy,
  masked,
  multiline,
  inputRef,
  fieldRef,
  onPasteFiles,
}: SecureInputProps) {
  const { layoutType } = useAdaptiveLayout();
  const elementRef = useRef<SecureFieldElement | null>(null);
  const selectionRef = useRef<InputSelection>({ start: null, end: null });
  const text = segmentsToText(value);

  const setElement = useCallback(
    (element: SecureFieldElement | null) => {
      elementRef.current = element;
      assignRef(inputRef, element);
      assignRef(fieldRef, element);
    },
    [inputRef, fieldRef],
  );

  // Поле не controlled: React 18 копирует controlled-`value` в атрибут, и секрет оказался бы в разметке.
  // Значение пишется только в DOM-свойство. Смена `multiline` монтирует другой элемент — пишем и в него.
  useLayoutEffect(() => {
    const element = elementRef.current;
    if (element && element.value !== text) element.value = text;
  }, [text, multiline]);

  // Смена `type` может сбросить каретку: возвращаем её на место, если поле в фокусе.
  useLayoutEffect(() => {
    const element = elementRef.current;
    const { start, end } = selectionRef.current;
    if (!element || document.activeElement !== element || start === null || end === null) return;
    element.setSelectionRange(start, end);
  }, [masked]);

  useAutoHeight(elementRef, multiline, text);

  const rememberSelection = useCallback(() => {
    const element = elementRef.current;
    if (element) selectionRef.current = { start: element.selectionStart, end: element.selectionEnd };
  }, []);

  const handleChange = useCallback(
    (event: ChangeEvent<SecureFieldElement>) => {
      rememberSelection();
      onChange(textToSegments(event.target.value));
    },
    [onChange, rememberSelection],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<SecureFieldElement>) => {
      if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
      event.preventDefault();
      onSubmit(textToSegments(event.currentTarget.value));
    },
    [onSubmit],
  );

  // Скрытое значение не уходит из поля: `<textarea>`, в отличие от `type="password"`, сам этого не запрещает.
  const handleCopyOrDrag = useCallback(
    (event: ClipboardEvent<SecureFieldElement> | DragEvent<SecureFieldElement>) => {
      if (masked) event.preventDefault();
    },
    [masked],
  );

  const handlePaste = useCallback(
    (event: ClipboardEvent<SecureFieldElement>) => {
      const files = Array.from(event.clipboardData?.files ?? []);
      if (!onPasteFiles || !files.length) return;
      event.preventDefault();
      onPasteFiles(files);
    },
    [onPasteFiles],
  );

  const commonProps = {
    className: styles.input,
    placeholder,
    disabled,
    'aria-invalid': invalid || undefined,
    'aria-describedby': describedBy,
    autoComplete: 'off',
    autoCorrect: 'off',
    autoCapitalize: 'off',
    spellCheck: false,
    'data-test-id': TEST_IDS.secureInput,
    onChange: handleChange,
    onKeyDown: handleKeyDown,
    onSelect: rememberSelection,
    onPaste: handlePaste,
  };

  if (multiline) {
    return (
      <textarea
        {...commonProps}
        ref={setElement}
        rows={1}
        data-multiline
        data-masked={masked || undefined}
        data-mobile={isMobileLayout(layoutType) || undefined}
        onCopy={handleCopyOrDrag}
        onCut={handleCopyOrDrag}
        onDragStart={handleCopyOrDrag}
      />
    );
  }

  return <input {...commonProps} ref={setElement} type={masked ? 'password' : 'text'} />;
}
