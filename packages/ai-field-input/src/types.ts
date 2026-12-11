import { AcceptInput, FileRejection, UploadMode } from '@ds/dropzone';
import { FieldLength } from '@ds/field-decorator';
import { ValueOf, WithSupportProps } from '@ds/utils';
import { MouseEvent, ReactNode, Ref } from 'react';

import { ACTION_LIST_ITEM_TYPE, CONTEXT_PROGRESS, SEARCH_TRIGGER, SECURE_MODE, SEND_STATE } from './constants';

export type SendState = ValueOf<typeof SEND_STATE>;
export type ContextProgress = ValueOf<typeof CONTEXT_PROGRESS>;
export type ActionListItemType = ValueOf<typeof ACTION_LIST_ITEM_TYPE>;
export type SearchTrigger = ValueOf<typeof SEARCH_TRIGGER>;
export type SecureMode = ValueOf<typeof SECURE_MODE>;

export type AiFieldInputTextSegment = {
  type: 'text';
  /** Текст; `\n` — перенос строки. */
  text: string;
};

export type AiFieldInputSkillSegment = {
  type: 'skill';
  /** Идентификатор скилла или команды. */
  id: string;
  /** Название в чипе. */
  label: string;
  /**
   * Подсказка параметров сразу за чипом (ISM-5): видна, пока за чипом в строке ничего нет.
   * Параметры — обычный текст сообщения после чипа. Пустая строка — подсказка по умолчанию из локали.
   */
  paramsPlaceholder?: string;
  /** Иконка чипа. По умолчанию — заглушка. */
  icon?: ReactNode;
  /** Описание в подсказке при наведении. */
  tooltip?: ReactNode;
};

export type AiFieldInputMentionSegment = {
  type: 'mention';
  /** Идентификатор упоминаемой сущности. */
  id: string;
  /** Название в чипе. */
  label: string;
  /** Иконка чипа. По умолчанию — заглушка. */
  icon?: ReactNode;
  /** Описание в подсказке при наведении. */
  tooltip?: ReactNode;
};

/** Чип в состоянии Search: знак введён, значение ещё не выбрано (ISM-4.1). */
export type AiFieldInputSearchSegment = {
  type: 'search';
  /** Знак, открывший поиск: `/` — скиллы и команды, `@` — упоминания. */
  trigger: SearchTrigger;
  /** Текст, набранный после знака. */
  query: string;
};

export type AiFieldInputSegment =
  AiFieldInputTextSegment | AiFieldInputSkillSegment | AiFieldInputMentionSegment | AiFieldInputSearchSegment;

export type AiFieldInputValue = AiFieldInputSegment[];

export type AiFieldInputSearchPlaceholder = {
  /** Подсказка после `/` — поиск скиллов и команд. */
  skill?: string;
  /** Подсказка после `@` — поиск упоминаний. */
  mention?: string;
};

export type AiFieldInputSend = {
  /**
   * Состояние кнопки отправки. Не задано — выводится из содержимого: пусто `disabled`, иначе `active`.
   * Enter отправляет только в состоянии `active`.
   */
  state?: SendState;
};

export type AiFieldInputScrollButton = {
  /** Нажатие. Прокрутку выполняет потребитель. */
  onClick?(): void;
  /** Точка «внизу есть непрочитанное сообщение» (ISC-2). */
  indicator?: boolean;
};

/**
 * Приём файлов полем: перетаскивание на поле, кнопка «плюс» без пунктов меню, вставка из буфера.
 * Поле только проверяет файлы по `accept` и `maxSize` и отдаёт их в `onFilesUpload`: прочитать содержимое
 * или показать плитки в `attachments` — задача потребителя.
 */
export type AiFieldInputFiles = {
  /** Принятые файлы: перетаскивание, кнопка «плюс», вставка из буфера. Пустым списком не вызывается. */
  onFilesUpload(files: File[]): void;
  /** `single` — из нескольких файлов берётся только первый. По умолчанию `multiple`. */
  mode?: UploadMode;
  /** Разрешённые типы, как в `@ds/dropzone`: MIME-тип (`image/png`), шаблон (`image/*`) или расширение (`.pub`). */
  accept?: AcceptInput;
  /** Максимальный размер одного файла в байтах. */
  maxSize?: number;
  /** Отклонённые файлы с причиной: `maxSize` или `mime`. */
  onFilesReject?(rejections: FileRejection[]): void;
  /**
   * Временно не принимать файлы, например пока читается предыдущий: зоны сброса нет, «плюс» не открывает
   * выбор файла, вставленные из буфера файлы отбрасываются.
   */
  disabled?: boolean;
  /** Заголовок зоны сброса. По умолчанию из локали: «Отпустите, чтобы загрузить файл» или «…файлы» для `multiple`. */
  title?: string;
  /** Описание под заголовком зоны сброса, например допустимые форматы и размер. */
  description?: ReactNode;
};

export type AiFieldInputOwnProps = {
  /** Содержимое поля (controlled). */
  value?: AiFieldInputValue;
  /** Начальное содержимое (uncontrolled). */
  defaultValue?: AiFieldInputValue;
  /** Изменение содержимого. */
  onChange?(value: AiFieldInputValue): void;
  /**
   * Отправка или нажатие кнопки отправки. `state` — состояние кнопки в момент действия:
   *
   * - `active` — отправка: Enter без Shift, когда поиск по `/` или `@` не активен, или нажатие кнопки.
   *   `value` не пустое, если `send.state` не задан. При явном `send.state: 'active'` `onSend` вызывается
   *   и с пустым значением, например для отправки одних вложений.
   * - `stop` — нажатие кнопки «Остановить генерацию».
   * - `loading` — нажатие кнопки во время загрузки.
   *
   * В состояниях `disabled`, `loading` и `stop` Enter не вызывает `onSend`.
   */
  onSend?(value: AiFieldInputValue, state: SendState): void;
  /** Подсказка в пустом поле. */
  placeholder?: string;
  /** Подсказки в поиске после `/` и `@`. Не заданный ключ — текст из локали («Введите название» / «Type a name»). */
  searchPlaceholder?: AiFieldInputSearchPlaceholder;
  /** Выключенное поле: ввод недоступен, кнопки футера выключены, ряд вложений скрыт. */
  disabled?: boolean;
  /**
   * Ввод чувствительных данных: пароля, API-ключа, токена, SSH-ключа.
   *
   * - `none` — обычный редактор.
   * - `singleline` — однострочное поле `type="password"`: значение скрыто, не копируется и не вырезается,
   *   переносы строк удаляются.
   * - `multiline` — многострочное поле для SSH- и PEM-ключей: переносы сохраняются, Shift+Enter переносит
   *   строку, поле растёт как редактор. Пока значение скрыто, оно заменено точками, не копируется,
   *   не вырезается и не перетаскивается. Скринридер, в отличие от `singleline`, может зачитать значение.
   *
   * В режимах `singleline` и `multiline` в футере слева — кнопка «глаз», которая показывает и снова скрывает
   * значение; после отправки значение снова скрыто. Чипов, проверки орфографии, автозамены и списков по `/`
   * и `@` нет: эти знаки вводятся как обычный текст. При включении режима из значения убираются чипы,
   * остаётся текст; при переходе на `singleline` убираются и переносы строк. При возврате к `none` значение
   * очищается: пока родитель не пришлёт новое значение, редактор секрет не показывает.
   */
  secure?: SecureMode;
  /**
   * Текст ошибки. Непустой — поле в состоянии ошибки: красная заливка рамки, в фокусе красная обводка,
   * под рамкой вместо дисклеймера строка ошибки той же высоты: поле при появлении ошибки не сдвигается.
   * Длинный текст переносится на следующие строки, ограничить их число — `truncate.error`.
   * Ввод и отправку не блокирует: доступностью отправки управляет `send`.
   * На выключенном поле (`disabled`) ошибка не показывается. В режиме `secure` текст не должен повторять значение.
   */
  error?: string;
  /**
   * Счётчик `current/max` справа в строке ошибки, например `3002/3000`. Показывается только вместе с `error`,
   * когда ошибка связана с длиной значения.
   */
  length?: FieldLength;
  /** Ограничение числа строк текста под полем. */
  truncate?: {
    /**
     * Максимальное число строк текста ошибки. Не задано — текст переносится целиком.
     * Обрезанный текст заканчивается многоточием, полный текст — в тултипе.
     */
    error?: number;
  };
  /** Слот над полем: `AiFieldBanner` или `AiFieldNotice`. Пока открыт список по `/` или `@`, на месте баннера стоит список. */
  banner?: ReactNode;
  /** Строки списка по `/`: команды и скиллы. Не заданы — список по `/` не открывается. */
  skills?: AiFieldInputActionListProps['items'];
  /** Строки списка по `@`: ресурсы и сущности. Не заданы — список по `@` не открывается. */
  mentions?: AiFieldInputActionListProps['items'];
  /** Выбор строки списка по `/` или `@`: строка уже стоит в поле чипом. */
  onActionSelect?(item: AiFieldInputActionListItem, trigger: SearchTrigger): void;
  /** Плитки вложений (`AiAttachment` из `@ds/ai-attachment`). Ряд не рендерится, если слот пуст. */
  attachments?: ReactNode;
  /** Шаг сдвига ряда вложений стрелкой, px. По умолчанию — одна плитка с зазором (92). */
  attachmentsScrollStep?: number;
  /**
   * Приём файлов. Не задан — поле файлы не принимает и ведёт себя как раньше.
   *
   * Задан — файл, перетащенный на поле, показывает зону сброса размером с рамку поля; `AiFieldInputPlusButton`
   * без `items` открывает выбор файла; файл из буфера при вставке не попадает в текст. Перетаскивание текста
   * и чипов внутри поля зону не показывает. На выключенном поле (`disabled`) и при открытом списке по `/` или `@`
   * файлы не принимаются.
   */
  files?: AiFieldInputFiles;
  /** Слот левых действий футера. */
  footerLeftActions?: ReactNode;
  /** Слот дополнительных правых действий футера (перед кнопкой отправки). */
  footerRightActions?: ReactNode;
  /** Кнопка отправки: состояние. Нажатие и отправка — `onSend`. */
  send?: AiFieldInputSend;
  /** Кнопка прокрутки к последнему сообщению над полем. Не задана — кнопки нет. */
  scrollButton?: AiFieldInputScrollButton;
  /**
   * Текст под полем. По умолчанию — дисклеймер из локали; `null` скрывает текст, строка сохраняет высоту.
   * Пока показана ошибка (`error`), на месте дисклеймера стоит она.
   */
  disclaimer?: ReactNode;
  /**
   * Ref на элемент, в который вводится текст: область редактора (`contenteditable`), а в режиме `secure` —
   * `<input>` или `<textarea>`. При переключении `secure` ref переходит на новый элемент.
   * Фокус снаружи — `inputRef.current?.focus()`: каретка возвращается туда, где была,
   * а при первом фокусе с клавиатуры или из кода встаёт в конец текста.
   */
  inputRef?: Ref<HTMLElement>;
  /** Доп. класс корня. */
  className?: string;
};

export type AiFieldInputProps = WithSupportProps<AiFieldInputOwnProps>;

/** Действия поля для компонентов в его слотах. */
export type AiFieldInputActions = {
  /**
   * Открывает список по `/` (`skills`) или `@` (`mentions`) без знака в тексте. Фокус уходит в список,
   * выбранная строка встаёт чипом туда, где был курсор; после выбора или закрытия фокус возвращается в поле.
   */
  openActionList(trigger: SearchTrigger): void;
  /**
   * Открывает выбор файлов, например из пункта «Прикрепить файл» в меню кнопки добавления. Выбранные файлы
   * уходят в `files.onFilesUpload`. Без `files`, на выключенном поле и при `files.disabled` ничего не делает.
   */
  openFilePicker(): void;
};

export type AiFieldInputFooterButtonTooltip = {
  /** Текст подсказки. */
  content: ReactNode;
  /** Сочетание клавиш справа от текста. */
  shortcut?: string;
};

export type AiFieldInputFooterButtonBaseProps = {
  /** Выключенная кнопка. Внутри выключенного поля выключается автоматически. */
  disabled?: boolean;
  /** Подсказка при наведении. */
  tooltip?: AiFieldInputFooterButtonTooltip;
  /** Нажатие. */
  onClick?(event: MouseEvent<HTMLButtonElement>): void;
  /** Ref на кнопку. */
  innerRef?: Ref<HTMLButtonElement>;
  /** Доп. класс корня. */
  className?: string;
};

export type AiFieldInputFooterMenuItem = {
  /** Уникальный идентификатор пункта. */
  id: string;
  /** Название пункта. */
  label: string;
  /** Описание под названием. */
  description?: string;
  /** Только mobile: показывает шеврон у пункта, который открывает вложенный список. */
  drillDown?: boolean;
};

export type AiFieldInputFooterMenuProps = {
  /**
   * Пункты выпадающего списка: на desktop — над кнопкой, на mobile — в шторке снизу.
   * Без пунктов кнопка только сообщает о нажатии через `onClick`.
   */
  items?: AiFieldInputFooterMenuItem[];
  /** Выбор пункта выпадающего списка. */
  onSelect?(id: string): void;
};

export type AiFieldInputPlusButtonProps = WithSupportProps<
  AiFieldInputFooterButtonBaseProps & AiFieldInputFooterMenuProps
>;
export type AiFieldInputSettingsButtonProps = WithSupportProps<
  AiFieldInputFooterButtonBaseProps & AiFieldInputFooterMenuProps
>;
export type AiFieldInputVoiceButtonProps = WithSupportProps<AiFieldInputFooterButtonBaseProps>;

export type AiFieldInputModelButtonProps = WithSupportProps<
  AiFieldInputFooterButtonBaseProps &
    AiFieldInputFooterMenuProps & {
      /** Имя текущей модели. Длиннее 180px обрезается многоточием. */
      label: string;
      /** Только mobile: иконка Snack или логотип модели для варианта iconOnly. Без графики показывается название. */
      icon?: ReactNode;
      /**
       * Поиск по названию в списке моделей. На mobile с поиском шторка раскрывается на весь экран,
       * без него — по высоте списка. По умолчанию `false`.
       */
      searchable?: boolean;
    }
>;

export type AiFieldInputModelSheetOption = Pick<AiFieldInputFooterMenuItem, 'id' | 'label'> & {
  /** Логотип или иконка в левом слоте строки модели. */
  icon?: ReactNode;
};

export type AiFieldInputModelSheetProps = WithSupportProps<{
  /** Открыта ли мобильная шторка. */
  open: boolean;
  /** Запрос на закрытие шторки. */
  onClose(): void;
  /** Доступные модели. */
  models: AiFieldInputModelSheetOption[];
  /** Идентификатор текущей модели. */
  modelId?: string;
  /** Выбор модели. */
  onModelSelect(id: string): void;
  /** Доступные усилия для текущей модели. Без вариантов строка «Усилия» недоступна. */
  efforts?: Omit<AiFieldInputModelSheetOption, 'icon'>[];
  /** Идентификатор текущего уровня усилий. */
  effortId?: string;
  /** Выбор уровня усилий. */
  onEffortSelect?(id: string): void;
}>;

export type AiFieldInputEffortButtonProps = WithSupportProps<
  AiFieldInputFooterButtonBaseProps &
    AiFieldInputFooterMenuProps & {
      /** Текущий уровень усилий. Длиннее 100px обрезается многоточием. */
      label: string;
    }
>;

export type AiFieldInputContextButtonProps = WithSupportProps<
  Omit<AiFieldInputFooterButtonBaseProps, 'disabled'> & {
    /** Доля заполнения контекста, 0–100. Задаёт угол дуги. */
    value: number;
    /** Цвет дуги. Не задан — по порогам: до 70 green, до 90 orange, выше red. */
    progress?: ContextProgress;
  }
>;

export type AiFieldInputSendButtonProps = WithSupportProps<
  Omit<AiFieldInputFooterButtonBaseProps, 'tooltip' | 'disabled'> & {
    /** Состояние кнопки отправки. */
    state: SendState;
  }
>;

export type AiFieldInputActionListItem = {
  /** Уникальный идентификатор строки. */
  id: string;
  /** Вид строки: выбор, переход на следующий уровень или возврат. По умолчанию `default`. */
  type?: ActionListItemType;
  /** Имя строки. */
  label: string;
  /** Описание справа от имени. */
  caption?: string;
  /** Сочетание клавиш в теге справа (строка `default`). */
  shortcut?: string;
  /** Иконка слева. */
  icon?: ReactNode;
  /** Подсказка при наведении. */
  tooltip?: ReactNode;
  /**
   * Только для скиллов (`skills`): подсказка параметров, которая встаёт сразу за выбранным чипом,
   * пока за ним ничего не набрано (ISM-5). Не задана — подсказки нет.
   * Пустая строка — подсказка по умолчанию из локали.
   */
  paramsPlaceholder?: string;
  /** Выбор строки кликом или Enter. */
  onClick?(): void;
  /**
   * Строки следующего уровня у строки `drillDown`. Список поля ввода (`skills`, `mentions`) открывает их
   * по выбору строки и ставит первой строку возврата.
   */
  items?: Array<AiFieldInputActionListItem | AiFieldInputActionListGroup>;
  /** Подпись строки возврата на следующем уровне. По умолчанию «Назад» из локали. */
  backLabel?: string;
};

export type AiFieldInputActionListGroup = {
  /** Уникальный идентификатор группы. */
  id: string;
  /** Заголовок группы. */
  label?: string;
  /** Разделитель над группой. */
  divider?: boolean;
  /** Строки группы. */
  items: AiFieldInputActionListItem[];
};

export type AiFieldInputActionListProps = WithSupportProps<{
  /** Строки и группы строк. */
  items: Array<AiFieldInputActionListItem | AiFieldInputActionListGroup>;
  /** Отступ 8 со всех сторон; без него — только сверху и снизу. По умолчанию `false`. */
  padding?: boolean;
  /** Нажатие Escape. */
  onClose?(): void;
  /** Доп. класс корня. */
  className?: string;
}>;
