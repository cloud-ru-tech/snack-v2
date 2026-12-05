import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { BAR_HIDE_STRATEGY, Scroll, SIZE as SCROLL_SIZE } from '@ds/scroll';
import { useLayoutEffect } from '@ds/utils';
import { EditorContent, useEditor } from '@tiptap/react';
import { MutableRefObject, Ref, useEffect, useMemo, useRef } from 'react';

import { SEARCH_TRIGGER, TEST_IDS } from '../../constants';
import { EditorHandle, useAiFieldInputContext } from '../../context';
import { aiFieldInputLocale } from '../../locale';
import { AiFieldInputSearchPlaceholder, AiFieldInputValue, SearchTrigger } from '../../types';
import { docToSegments, isValueEmpty, segmentsToDoc, serializeSegments } from '../../utils';
import { assignRef } from '../shared';
import { EditorViewContext } from './context';
import {
  ChipExtension,
  clearActiveSearchQuery,
  dismissActiveSearch,
  DocumentNode,
  HistoryExtension,
  InputKeymap,
  MentionNode,
  ParagraphNode,
  SearchExtension,
  SearchMark,
  SkillNode,
  TextNode,
} from './extensions';
import styles from './styles.module.scss';
import {
  buildChipMeta,
  buildEditorAttributes,
  getSearchChipIndex,
  insertChipAtCaret,
  restoreCaretAfterReplace,
} from './utils';

export type EditorProps = {
  value: AiFieldInputValue;
  onChange(value: AiFieldInputValue): void;
  onSubmit(value: AiFieldInputValue): void;
  placeholder?: string;
  searchPlaceholder?: AiFieldInputSearchPlaceholder;
  searchTriggers: SearchTrigger[];
  disabled: boolean;
  /** Поле в состоянии ошибки: `aria-invalid`. */
  invalid: boolean;
  /** `id` строки ошибки для `aria-describedby`. */
  describedBy?: string;
  handleRef: MutableRefObject<EditorHandle | null>;
  /** Внешний ref на область редактора — `inputRef` из пропсов `AiFieldInput`. */
  inputRef?: Ref<HTMLElement>;
  /** Файлы из буфера при вставке. Задан — файл не вставляется в текст, а уходит сюда. */
  onPasteFiles?(files: File[]): void;
};

export function Editor({
  value,
  onChange,
  onSubmit,
  placeholder,
  searchPlaceholder,
  searchTriggers,
  disabled,
  invalid,
  describedBy,
  handleRef,
  inputRef,
  onPasteFiles,
}: EditorProps) {
  const { t } = aiFieldInputLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();
  const { getActionList } = useAiFieldInputContext();

  const valueRef = useRef(value);
  const lastEmittedRef = useRef(serializeSegments(value));
  const onChangeRef = useRef(onChange);
  const onSubmitRef = useRef(onSubmit);
  const getActionListRef = useRef(getActionList);
  const getSearchPlaceholderRef = useRef<(trigger: SearchTrigger) => string>(() => '');
  const searchTriggersRef = useRef(searchTriggers);
  const wasFocusedRef = useRef(false);
  const pointerDownRef = useRef(false);
  const getParamsPlaceholderRef = useRef<() => string>(() => '');

  onChangeRef.current = onChange;
  onSubmitRef.current = onSubmit;
  getActionListRef.current = getActionList;
  searchTriggersRef.current = searchTriggers;
  getSearchPlaceholderRef.current = trigger =>
    (trigger === SEARCH_TRIGGER.Skill ? searchPlaceholder?.skill : searchPlaceholder?.mention) ??
    t('searchPlaceholder');
  getParamsPlaceholderRef.current = () => t('skillParamsPlaceholder');

  const onPasteFilesRef = useRef(onPasteFiles);
  onPasteFilesRef.current = onPasteFiles;
  // Один обработчик на всё время жизни редактора: `setOptions` ниже заменяет `editorProps` целиком.
  const handlePasteRef = useRef((_view: unknown, event: ClipboardEvent) => {
    const handler = onPasteFilesRef.current;
    const files = Array.from(event.clipboardData?.files ?? []);
    if (!handler || !files.length) return false;
    event.preventDefault();
    handler(files);
    return true;
  });

  const editor = useEditor({
    immediatelyRender: false,
    editable: !disabled,
    content: segmentsToDoc(value),
    extensions: [
      DocumentNode,
      ParagraphNode,
      TextNode,
      SkillNode,
      MentionNode,
      SearchMark,
      ChipExtension.configure({ getParamsPlaceholder: () => getParamsPlaceholderRef.current() }),
      HistoryExtension,
      SearchExtension.configure({
        getPlaceholder: trigger => getSearchPlaceholderRef.current(trigger),
        isTriggerEnabled: trigger => searchTriggersRef.current.includes(trigger),
      }),
      InputKeymap.configure({
        getActionList: () => getActionListRef.current?.() ?? null,
        onSubmit: () => onSubmitRef.current(valueRef.current),
      }),
    ],
    editorProps: {
      attributes: buildEditorAttributes({ className: styles.content, placeholder, invalid, describedBy }),
      handlePaste: handlePasteRef.current,
    },
    onFocus: ({ editor: instance }) => {
      // Первый фокус не мышью (Tab, `inputRef.current.focus()`) ставит каретку в конец: иначе она в начале текста.
      // Клик оставляет каретку там, куда кликнули.
      const moveToEnd = !wasFocusedRef.current && !pointerDownRef.current;
      wasFocusedRef.current = true;
      pointerDownRef.current = false;
      if (moveToEnd) {
        // Вне обработчика события: TipTap ещё диспатчит транзакцию фокуса.
        queueMicrotask(() => {
          if (!instance.isDestroyed) instance.commands.focus('end');
        });
      }
    },
    onUpdate: ({ editor: instance }) => {
      const next = docToSegments(instance.getJSON());
      lastEmittedRef.current = serializeSegments(next);
      valueRef.current = next;
      onChangeRef.current(next);
    },
  });

  useEffect(() => {
    if (!editor) return;

    const serialized = serializeSegments(value);
    if (serialized === lastEmittedRef.current) {
      valueRef.current = value;
      return;
    }

    const searchIndex = getSearchChipIndex(valueRef.current);
    lastEmittedRef.current = serialized;
    valueRef.current = value;

    // Вне коммита React: чипы TipTap рисует через flushSync, а внутри эффекта он запрещён.
    queueMicrotask(() => {
      if (editor.isDestroyed || valueRef.current !== value) return;

      editor.commands.setContent(segmentsToDoc(value), { emitUpdate: false });

      if (searchIndex >= 0 && getSearchChipIndex(value) < 0) {
        restoreCaretAfterReplace(editor, searchIndex);
      }
    });
  }, [editor, value]);

  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    editor.setOptions({
      editorProps: {
        attributes: buildEditorAttributes({ className: styles.content, placeholder, invalid, describedBy }),
        handlePaste: handlePasteRef.current,
      },
    });
  }, [editor, placeholder, invalid, describedBy]);

  useEffect(() => {
    // Без `update`: поле очищают и выключают в одном рендере, а новый контент встаёт только в микротаске.
    // `update` отсюда отдал бы в `onChange` ещё старый текст.
    editor?.setEditable(!disabled, false);
  }, [editor, disabled]);

  useEffect(() => {
    if (!editor) return;

    handleRef.current = {
      focus: () => editor.commands.focus(),
      insertText: text => editor.commands.insertContent(text),
      dismissSearch: () => dismissActiveSearch(editor.view),
      clearSearchQuery: () => clearActiveSearchQuery(editor.view),
      contains: node => editor.view.dom.contains(node),
      insertChip: chip => insertChipAtCaret(editor, chip, !wasFocusedRef.current),
    };

    return () => {
      handleRef.current = null;
    };
  }, [editor, handleRef]);

  // Layout-эффект: при входе в `secure` очистка проходит до того, как поле секрета привяжет свой ref,
  // и не затирает его.
  useLayoutEffect(() => {
    if (!editor) return;
    const dom = editor.view.dom;
    const handlePointerDown = () => {
      pointerDownRef.current = true;
    };

    assignRef(inputRef, dom);
    dom.addEventListener('pointerdown', handlePointerDown);

    return () => {
      dom.removeEventListener('pointerdown', handlePointerDown);
      assignRef(inputRef, null);
    };
  }, [editor, inputRef]);

  const viewContext = useMemo(
    () => ({
      chips: buildChipMeta(value),
      removeLabel: t('removeChip'),
    }),
    [value, t],
  );

  return (
    <EditorViewContext.Provider value={viewContext}>
      <div
        className={styles.root}
        data-disabled={disabled || undefined}
        data-mobile={isMobileLayout(layoutType) || undefined}
      >
        {placeholder && isValueEmpty(value) && (
          <span className={styles.placeholder} aria-hidden>
            {placeholder}
          </span>
        )}
        <Scroll
          data-test-id={TEST_IDS.editorScroll}
          className={styles.scroll}
          size={SCROLL_SIZE.S}
          barHideStrategy={BAR_HIDE_STRATEGY.Never}
        >
          <EditorContent editor={editor} />
        </Scroll>
      </div>
    </EditorViewContext.Provider>
  );
}
