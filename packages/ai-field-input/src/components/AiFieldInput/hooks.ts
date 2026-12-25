import { isFileDrag } from '@ds/dropzone';
import {
  ChangeEvent,
  DragEvent,
  DragEventHandler,
  MouseEvent,
  MouseEventHandler,
  RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { FIELD_FOCUS_IGNORE_SELECTOR } from '../../constants';
import { AiFieldInputFiles } from '../../types';
import { pickFiles } from '../../utils';

type FileDragHandlers = {
  onDragEnter?: DragEventHandler<HTMLElement>;
  onDragOver?: DragEventHandler<HTMLElement>;
  onDragLeave?: DragEventHandler<HTMLElement>;
  onDropCapture?: DragEventHandler<HTMLElement>;
};

type UseFileDragResult = {
  /** Над полем перетаскивают файл. */
  dragging: boolean;
  /** Обработчики для корня поля. Пусты, пока приём выключен. */
  handlers: FileDragHandlers;
};

const NO_HANDLERS: FileDragHandlers = {};

/**
 * Перетаскивание файлов над полем. Реагирует только на файлы: выделенный текст и чипы, которые тащат
 * внутри редактора, зону не показывают и сбрасываются как раньше.
 *
 * Вход и выход над вложенными элементами считаются, иначе зона мигала бы при переходе между ними.
 * Сброс ловится на фазе погружения и дальше не идёт: ни редактор, ни сама зона, ни внешняя зона
 * потребителя второй раз файл не получат.
 */
export function useFileDrag(enabled: boolean, onDrop: (files: File[]) => void): UseFileDragResult {
  const [dragging, setDragging] = useState(false);
  const depthRef = useRef(0);
  const onDropRef = useRef(onDrop);
  onDropRef.current = onDrop;

  // Приём выключили посреди перетаскивания: счётчик начнётся заново со следующего входа.
  useEffect(() => {
    if (enabled) return;
    depthRef.current = 0;
    setDragging(false);
  }, [enabled]);

  const handlers = useMemo<FileDragHandlers>(() => {
    if (!enabled) return NO_HANDLERS;

    return {
      onDragEnter: (event: DragEvent<HTMLElement>) => {
        if (!isFileDrag(event.dataTransfer)) return;
        event.preventDefault();
        depthRef.current += 1;
        setDragging(true);
      },
      onDragOver: (event: DragEvent<HTMLElement>) => {
        if (!isFileDrag(event.dataTransfer)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
      },
      onDragLeave: () => {
        depthRef.current = Math.max(0, depthRef.current - 1);
        if (depthRef.current === 0) setDragging(false);
      },
      onDropCapture: (event: DragEvent<HTMLElement>) => {
        if (!isFileDrag(event.dataTransfer)) return;
        event.preventDefault();
        event.stopPropagation();
        depthRef.current = 0;
        setDragging(false);
        onDropRef.current(Array.from(event.dataTransfer.files));
      },
    };
  }, [enabled]);

  return { dragging: enabled && dragging, handlers };
}

type UseFileUploadResult = {
  /** Скрытый `<input type="file">` для выбора файлов. */
  inputRef: RefObject<HTMLInputElement>;
  /** Общий путь приёма: перетаскивание, выбор файла, вставка из буфера. */
  acceptFiles(files: File[]): void;
  openFilePicker(): void;
  handleInputChange(event: ChangeEvent<HTMLInputElement>): void;
};

/**
 * Приём файлов полем. `active` — файлы сейчас принимаются: `files` задан, поле и `files` не выключены.
 * Колбэки стабильны и читают актуальные `files` и `active`.
 */
export function useFileUpload(files: AiFieldInputFiles | undefined, active: boolean): UseFileUploadResult {
  const inputRef = useRef<HTMLInputElement>(null);
  const filesRef = useRef(files);
  const activeRef = useRef(active);
  filesRef.current = files;
  activeRef.current = active;

  const acceptFiles = useCallback((list: File[]) => {
    const current = filesRef.current;
    if (!current || !activeRef.current || !list.length) return;

    const { accepted, rejected } = pickFiles(list, current);
    if (rejected.length) current.onFilesReject?.(rejected);
    if (accepted.length) current.onFilesUpload(accepted);
  }, []);

  const openFilePicker = useCallback(() => {
    const input = inputRef.current;
    if (!input || !activeRef.current) return;
    // Без сброса повторный выбор того же файла не вызывает `change`.
    input.value = '';
    input.click();
  }, []);

  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => acceptFiles(Array.from(event.target.files ?? [])),
    [acceptFiles],
  );

  return { inputRef, acceptFiles, openFilePicker, handleInputChange };
}

/**
 * Клик в пустое место рамки ставит фокус в поле. Клики по самому полю, кнопкам и вложениям проходят как раньше.
 *
 * `mousedown` гасится: фокус не уходит из поля и не мигает, каретка и выделение остаются на месте.
 * Меню и тултипы рамки рендерятся в портале, и их события всплывают сюда по дереву React: клики вне DOM рамки
 * пропускаются.
 */
export function useFieldFocus(enabled: boolean, focusField: () => void): MouseEventHandler<HTMLDivElement> {
  return useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const field = event.currentTarget;
      const target = event.target;
      if (!enabled || event.button !== 0 || !(target instanceof Element) || !field.contains(target)) return;

      const ignored = target.closest(FIELD_FOCUS_IGNORE_SELECTOR);
      if (ignored && field.contains(ignored)) return;

      event.preventDefault();
      focusField();
    },
    [enabled, focusField],
  );
}
