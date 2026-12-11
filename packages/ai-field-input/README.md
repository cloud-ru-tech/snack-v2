# AiFieldInput

`@ds/ai-field-input` — Поле ввода сообщения для чата с агентом — текст с чипами скиллов и упоминаний, вложения и футер действий.

`AiFieldInput` — поле ввода сообщения в чате с агентом и в любом разговоре, которому нужны вложения и ряд действий. Поле принимает текст с чипами скиллов, команд и упоминаний, показывает приложенные файлы и собирает действия перед отправкой. Что произойдёт после отправки, решает потребитель.

## Когда использовать

- Ввод сообщения в чате с агентом.
- Ввод ответа в разговоре, где нужны вложения, вызов скиллов по `/` и упоминания по `@`.

### Когда не нужен

- Однострочный ввод без вложений и действий:
  - используйте `FieldText` из `@ds/fields`.
- Многострочный текст без чипов и футера:
  - используйте `FieldTextArea` из `@ds/fields`.

## Анатомия

Поле собрано сверху вниз из четырёх частей:

- кнопка прокрутки к последнему сообщению (`scrollButton`) — над полем, с точкой непрочитанного;
- слот баннера (`banner`) — `AiFieldBanner` или `AiFieldNotice`; пока открыт список по `/` или `@`, баннер скрыт, но держит своё место; на мобильной раскладке баннер берёт размер `m` из своего пресета адаптивности;
- рамка поля — ряд вложений (`attachments`, плитки `AiAttachment` из `@ds/ai-attachment`), текстовая область и футер. Клик в пустое место рамки — паддинг, промежуток над футером, пустое место футера — ставит фокус в поле, каретка остаётся там, где была. Кнопки и вложения обрабатывают клик сами, на выключенном поле фокус не ставится;
- строка под рамкой — дисклеймер (`disclaimer`), а в состоянии ошибки на его месте строка ошибки (`error`). Высота строки не зависит от того, что в ней показано: поле, прижатое к низу экрана, при появлении ошибки не сдвигается.

Футер состоит из двух слотов (`footerLeftActions`, `footerRightActions`) и кнопки отправки, которая стоит справа всегда. Кнопки футера экспортируются отдельно: `AiFieldInputPlusButton`, `AiFieldInputSettingsButton`, `AiFieldInputModelButton`, `AiFieldInputEffortButton`, `AiFieldInputContextButton`, `AiFieldInputVoiceButton`, `AiFieldInputSendButton`. У `AiFieldInputPlusButton`, `AiFieldInputSettingsButton`, `AiFieldInputModelButton` и `AiFieldInputEffortButton` есть встроенный выпадающий список:

- `items` — пункты `{ id, label, description?, drillDown? }`. На Mobile `drillDown` показывает шеврон у строки перехода. Открытие следующего списка задаётся через `onSelect`.
- `onSelect` — выбор пункта, получает `id`.

На Desktop отдельный список открывается над кнопкой, на Mobile — в шторке снизу. Пока список открыт, кнопка остаётся в состоянии Pressed. Поиск в отдельном списке моделей включается через `searchable` у `AiFieldInputModelButton`. На Mobile список с поиском раскрывается на весь экран. Кнопка без `items` сообщает о нажатии через `onClick`. У поля с `files` кнопка `AiFieldInputPlusButton` также открывает выбор файла.

### Мобильный выбор модели и усилий

На Mobile `AiFieldInputModelButton` показывает переданную через `icon` иконку Snack или логотип модели. `label` задаёт название текущей модели и служит доступным именем кнопки с иконкой по умолчанию. На Desktop и на Mobile без `icon` кнопка показывает `label`. Если у модели нет логотипа, приложение может передать в `icon` базовую `EvolutionFoundationModelsSVG`.

- **Модель и усилия.** `AiFieldInputModelButton` без `items` открывает общую шторку `AiFieldInputModelSheet` через `onClick`. Приложение управляет `open` и `onClose`, а в `aria-expanded` кнопки передаёт текущее состояние шторки. Шторка получает `models`, `efforts`, выбранные `modelId` и `effortId` и обработчики `onModelSelect` и `onEffortSelect`.
- **Только модель или только усилия.** `AiFieldInputModelButton` или `AiFieldInputEffortButton` получает `items` и `onSelect`. Кнопка открывает сразу свой список. После выбора пункта шторка закрывается.

На первом уровне общей шторки показаны модель и усилия с текущими значениями. Выбор строки открывает вложенный список. Текущий пункт отмечен, а выбор обновляет значение через обработчик и возвращает на первый уровень. В списке моделей по умолчанию показаны названия. Для логотипа или иконки в строке есть `icon` у элемента `models`. Общая шторка открывается без поиска. «Назад» закрепляется сверху с разделителем, если вложенный список не помещается по высоте.

### Значение

Содержимое поля — массив сегментов `AiFieldInputValue`:

- `text` — текст, `\n` — перенос строки;
- `skill` — чип скилла или команды. Параметры — обычный текст сообщения за чипом; пока за чипом в строке ничего нет, в нём видна подсказка `paramsPlaceholder` (её задаёт строка списка `skills`);
- `mention` — чип упоминания;
- `search` — знак `/` или `@` с набранным запросом, пока значение не выбрано.

Ввод `/` или `@` создаёт сегмент `search`, если для этого знака передан список (`skills` или `mentions`) и знак стоит в начале строки, после пробела или сразу за чипом; внутри слова (`e@mail`) поиск не открывается. Подсказку в поиске задаёт `searchPlaceholder` — отдельно для `/` (`skill`) и `@` (`mention`); не заданный ключ берёт текст из локали. Подсказка видна, пока запрос пуст и сразу за знаком нет текста.

Строки списка передаются пропсами:

- `skills` — команды и скиллы, открываются по `/`;
- `mentions` — ресурсы и сущности, открываются по `@`.

Поле само показывает список над полем и фильтрует строки по набранному тексту. Список стоит поверх содержимого выше поля и не меняет высоту компонента: баннер на это время скрыт, но держит место. Если совпадений нет — строка «Ничего не найдено». Выбор строки заменяет сегмент `search` на чип `skill` или `mention`, вызывает `onActionSelect` и возвращает баннер. Пока список открыт, кнопка прокрутки скрыта.

Строка `drillDown` с вложенными `items` открывает следующий уровень: первой стоит строка возврата («Назад» или `backLabel`), при переходе на уровень и обратно набранный запрос стирается, и фильтрация начинается заново. Список закрывают `Escape` и клик вне списка и текста поля, в том числе по кнопкам футера, — набранный текст остаётся в поле обычным текстом. Клик внутри текста список не закрывает.

Список можно открыть и без знака в тексте — например, пунктом «Добавить скилл» в меню кнопки добавления. Для этого компоненты в слотах поля берут хук `useAiFieldInputActions` и вызывают `openActionList('/')` (или `'@'` для упоминаний):

```tsx
function PlusButton() {
  const { openActionList } = useAiFieldInputActions();

  return (
    <AiFieldInputPlusButton
      items={[{ id: 'skills', label: 'Добавить скилл' }]}
      onSelect={id => id === 'skills' && openActionList(SEARCH_TRIGGER.Skill)}
    />
  );
}
```

В таком режиме поле не меняется, фокус встаёт на панель списка, и набранные буквы ничего не делают. Как и при поиске по `/`, строки сначала не выделены: стрелка вниз выделяет первую, стрелка вверх — последнюю, Enter выбирает первую. Выбранная строка встаёт чипом туда, где стоял курсор, или в конец текста, если поле ещё не фокусировали. После выбора или закрытия (`Escape`, клик вне списка) фокус возвращается в поле.

Баннер — обычный слот: крестик появляется, если передать `onClose` в `AiFieldBanner`; по нему потребитель убирает баннер из пропа `banner`.

### Файлы

Проп `files` включает приём файлов. Поле принимает файлы тремя способами:

- перетаскивание на любую часть поля — на месте рамки появляется зона сброса того же размера, вёрстка не сдвигается;
- `AiFieldInputPlusButton` без `items` — открывает выбор файла;
- вставка из буфера — файл не попадает в текст, обычный текст вставляется как раньше.

Поле только проверяет файлы и отдаёт их в `files.onFilesUpload`. Прочитать содержимое, загрузить на сервер или показать плитки в `attachments` — задача потребителя.

Настройки `files`:

- `mode` — `multiple` (по умолчанию) или `single`: из нескольких файлов берётся первый.
- `accept` и `maxSize` — проверка типа и размера, как в `@ds/dropzone`. Отклонённые файлы с причиной уходят в `onFilesReject`.
- `disabled` — временно не принимать файлы, например пока читается предыдущий.
- `title` и `description` — тексты зоны сброса. Заголовок по умолчанию — из локали.

Зону показывает только перетаскивание файлов: выделенный текст и чипы внутри поля перетаскиваются как раньше. Сброс на поле до внешней зоны потребителя не доходит, поэтому файл не загрузится дважды. Без `files` поле перетаскивание не обрабатывает. На выключенном поле и при открытом списке по `/` или `@` файлы не принимаются.

Если у кнопки добавления есть меню, выбор файла открывается из пункта меню через `openFilePicker` из `useAiFieldInputActions`:

```tsx
function PlusButton() {
  const { openFilePicker } = useAiFieldInputActions();

  return (
    <AiFieldInputPlusButton
      items={[{ id: 'files', label: 'Прикрепить файл' }]}
      onSelect={id => id === 'files' && openFilePicker()}
    />
  );
}
```

### Клавиатура

- `Enter` — отправка (`onSend`), когда кнопка отправки в состоянии `active`; при открытом поиске — выбор первой строки списка.
- `Shift+Enter` — перенос строки.
- `↓` / `↑` при открытом поиске — переход в список.
- `Esc` при открытом поиске — закрытие списка, знак и запрос остаются текстом.
- `Backspace` сразу за чипом выделяет его (Pressed), повторный — удаляет. `Delete` сразу перед чипом — так же. Ввод при выделенном чипе снимает выделение и печатает за чипом.

### Состояния

- Default — рамка с нейтральной обводкой.
- Focus — акцентная обводка рамки.
- Disabled (`disabled`) — ввод недоступен, ряд вложений скрыт, кнопки футера выключены, кнопка контекста остаётся активной.
- Secure (`secure`, default `none`) — ввод пароля, API-ключа, токена или SSH-ключа. Вместо редактора — поле секрета:
  - `singleline` (`SECURE_MODE.Singleline`) — однострочное поле пароля: значение скрыто, не копируется и не вырезается, длинное значение обрезается по ширине, переносы строк удаляются.
  - `multiline` (`SECURE_MODE.Multiline`) — многострочное поле для SSH- и PEM-ключей: переносы сохраняются, `Shift+Enter` переносит строку, поле растёт до тех же 10 строк (5 на mobile), что и редактор. Скрытое значение заменено точками, не копируется, не вырезается и не перетаскивается. Скринридер, в отличие от однострочного поля, может зачитать значение.

  Кнопка «глаз» в начале левого футера показывает и снова скрывает значение, каретка остаётся в поле. После отправки значение снова скрыто. Чипов нет, «/» и «@» вводятся как обычный текст. При включении режима чипы убираются из значения, текст остаётся; при переходе на `singleline` убираются и переносы строк. При возврате к `none` значение очищается; в controlled-режиме редактор не показывает секрет, пока родитель не пришлёт новое значение.
- Error (`error`) — мягкая красная заливка рамки, в фокусе красная обводка, под рамкой на месте дисклеймера строка ошибки с текстом из `error`. Длинный текст переносится; `truncate.error` ограничивает число строк, обрезанный текст заканчивается многоточием, полный — в тултипе. Счётчик `current/max` справа в строке ошибки задаёт `length` — для ошибок, связанных с длиной значения. Ошибка не блокирует ввод и отправку: доступностью кнопки отправки управляет `send`. Снимается снаружи — когда значение исправлено или отправлено снова. На выключенном поле ошибка не показывается. В режиме `secure` текст ошибки не повторяет значение.

### Кнопка отправки (default — по содержимому)

- `disabled` — пустое поле.
- `active` — в поле есть содержимое.
- `loading` — сообщение отправляется.
- `stop` — агент генерирует ответ, нажатие останавливает генерацию.

Состояния `loading` и `stop` задаёт потребитель через `send.state`. Отправка и нажатие кнопки приходят в один колбэк `onSend(value, state)`:

- `active` — отправка: Enter или нажатие кнопки. Без `send.state` `value` не пустое. При явном `send.state: 'active'` отправляется и пустое значение, например одни вложения.
- `stop` — нажатие кнопки остановки генерации.
- `loading` — нажатие кнопки во время загрузки.

В состояниях `disabled`, `loading` и `stop` Enter не отправляет.

## Установка

```bash
pnpm add @ds/ai-field-input @ds/ai-attachment
```

`@ds/ai-attachment` нужен для плиток вложений, сам пакет поля от него не зависит.

```ts
import { AiFieldInput } from '@ds/ai-field-input'
```

## Примеры использования

### Базовое поле

Enter отправляет, Shift+Enter переносит строку

```tsx
import { AiFieldInput, AiFieldInputValue } from '@ds/ai-field-input';
import { useState } from 'react';

export function Basic() {
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [lastSent, setLastSent] = useState('');

  return (
    <AiFieldInput
      value={value}
      onChange={setValue}
      onSend={current => {
        setLastSent(current.map(segment => (segment.type === 'text' ? segment.text : '')).join(''));
        setValue([]);
      }}
      placeholder='Спросите что-нибудь'
      disclaimer={lastSent ? `Отправлено: ${lastSent}` : undefined}
    />
  );
}
```

### Скиллы и упоминания

«/» и «@» открывают список над полем, крестик закрывает баннер

```tsx
import { AiFieldBanner } from '@ds/ai-field-banner';
import { ACTION_LIST_ITEM_TYPE, AiFieldInput, AiFieldInputActionListItem, AiFieldInputValue } from '@ds/ai-field-input';
import { useState } from 'react';

const SKILLS: AiFieldInputActionListItem[] = [
  { id: 'summarize', label: 'summarize', caption: 'Краткое содержание', shortcut: '⌘ S' },
  { id: 'translate', label: 'translate', caption: 'Перевод текста' },
  {
    id: 'agents',
    label: 'Агенты',
    caption: '2',
    type: ACTION_LIST_ITEM_TYPE.DrillDown,
    backLabel: 'К списку команд',
    items: [
      { id: 'hermes', label: 'Гермес' },
      { id: 'analyst', label: 'Аналитик' },
    ],
  },
];

const MENTIONS: AiFieldInputActionListItem[] = [
  { id: 'team', label: 'команде', caption: 'Группа' },
  { id: 'docs', label: 'документация', caption: 'Пространство' },
];

export function SlashCommands() {
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <AiFieldInput
      value={value}
      onChange={setValue}
      onSend={() => setValue([])}
      placeholder='Введите / для скиллов или @ для упоминаний'
      skills={SKILLS}
      mentions={MENTIONS}
      banner={
        bannerVisible ? (
          <AiFieldBanner content='Агент работает в режиме чтения' onClose={() => setBannerVisible(false)} />
        ) : undefined
      }
    />
  );
}
```

### Вложения

Удаление и повтор загрузки; на desktop ряд листается стрелками

```tsx
import { AiAttachment, ATTACHMENT_STATE, ATTACHMENT_TYPE } from '@ds/ai-attachment';
import { AiFieldInput } from '@ds/ai-field-input';
import { useState } from 'react';

const INITIAL_FILES = ['report.pdf', 'budget.xlsx', 'notes.txt', 'design.fig', 'contract.docx', 'roadmap.pdf'];

export function Attachments() {
  const [files, setFiles] = useState(INITIAL_FILES);
  const [failed, setFailed] = useState('budget.xlsx');

  return (
    <AiFieldInput
      placeholder='Опишите, что сделать с файлами'
      attachments={
        files.length > 0
          ? files.map(file => (
              <AiAttachment
                key={file}
                type={ATTACHMENT_TYPE.File}
                state={file === failed ? ATTACHMENT_STATE.Error : ATTACHMENT_STATE.Default}
                fileName={file}
                tooltip={file === failed ? 'Не удалось загрузить' : file}
                onRemove={() => setFiles(prev => prev.filter(name => name !== file))}
                onRetry={() => setFailed('')}
              />
            ))
          : undefined
      }
    />
  );
}
```

### Футер

Отдельные списки модели и усилий, переключение отправки в остановку

```tsx
import {
  AiFieldInput,
  AiFieldInputContextButton,
  AiFieldInputEffortButton,
  AiFieldInputModelButton,
  AiFieldInputPlusButton,
  AiFieldInputSettingsButton,
  AiFieldInputVoiceButton,
  SEND_STATE,
  SendState,
} from '@ds/ai-field-input';
import { useState } from 'react';

const PLUS_ITEMS = [
  { id: 'files', label: 'Файлы', description: 'Загрузить с устройства' },
  { id: 'skills', label: 'Скиллы', description: 'Добавить скилл в запрос' },
  { id: 'connectors', label: 'Коннекторы', description: 'Внешние источники данных' },
];

const SETTINGS_ITEMS = [
  { id: 'chat', label: 'Настройки чата', description: 'Название, папка и доступ' },
  { id: 'memory', label: 'Память', description: 'Что агент помнит о вас' },
];

const MODELS = [
  { id: 'gigachat-2-max', label: 'GigaChat 2 Max' },
  { id: 'gigachat-2-pro', label: 'GigaChat 2 Pro' },
  { id: 'gigachat-2-lite', label: 'GigaChat 2 Lite' },
];

const EFFORTS = [
  { id: 'low', label: 'Низкий' },
  { id: 'medium', label: 'Средний' },
  { id: 'high', label: 'Высокий' },
];

export function FooterActions() {
  const [state, setState] = useState<SendState | undefined>(undefined);
  const [model, setModel] = useState(MODELS[0]);
  const [effort, setEffort] = useState(EFFORTS[2]);

  const handleModelSelect = (id: string) => setModel(MODELS.find(item => item.id === id) ?? MODELS[0]);
  const handleEffortSelect = (id: string) => setEffort(EFFORTS.find(item => item.id === id) ?? EFFORTS[2]);

  return (
    <AiFieldInput
      defaultValue={[{ type: 'text', text: 'Сгенерируй план релиза' }]}
      footerLeftActions={
        <>
          <AiFieldInputPlusButton
            items={PLUS_ITEMS}
            tooltip={{ content: 'Файлы, скиллы и коннекторы', shortcut: '⌘ /' }}
          />
          <AiFieldInputSettingsButton items={SETTINGS_ITEMS} tooltip={{ content: 'Настройки' }} />
          <AiFieldInputModelButton
            label={model.label}
            items={MODELS}
            tooltip={{ content: 'Выбор модели' }}
            onSelect={handleModelSelect}
          />
          <AiFieldInputEffortButton
            label={effort.label}
            items={EFFORTS}
            tooltip={{ content: 'Уровень усилий' }}
            onSelect={handleEffortSelect}
          />
        </>
      }
      footerRightActions={
        <>
          <AiFieldInputContextButton value={82} tooltip={{ content: 'Лимит: 82%' }} />
          <AiFieldInputVoiceButton tooltip={{ content: 'Голосовой ввод' }} />
        </>
      }
      send={{ state }}
      onSend={(_, current) => setState(current === SEND_STATE.Stop ? undefined : SEND_STATE.Stop)}
    />
  );
}
```

### Выключенное поле

Ввод и кнопки футера недоступны

```tsx
import { AiFieldInput } from '@ds/ai-field-input';

export function Disabled() {
  return <AiFieldInput disabled placeholder='Отправка сообщений недоступна' />;
}
```

### Ввод секрета

Текст скрыт точками, «глаз» в футере показывает его

```tsx
import { AiFieldInput, AiFieldInputValue, SECURE_MODE } from '@ds/ai-field-input';
import { useState } from 'react';

export function Secure() {
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [saved, setSaved] = useState(false);

  return (
    <AiFieldInput
      secure={SECURE_MODE.Singleline}
      value={value}
      onChange={setValue}
      onSend={() => {
        setSaved(true);
        setValue([]);
      }}
      placeholder='Вставьте API-ключ'
      disclaimer={saved ? 'Ключ отправлен' : undefined}
    />
  );
}
```

### Ввод SSH-ключа

Многострочный secure: переносы сохраняются, Shift+Enter переносит строку

```tsx
import { AiFieldInput, AiFieldInputValue, SECURE_MODE } from '@ds/ai-field-input';
import { useState } from 'react';

export function SecureMultiline() {
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [saved, setSaved] = useState(false);

  return (
    <AiFieldInput
      secure={SECURE_MODE.Multiline}
      value={value}
      onChange={setValue}
      onSend={() => {
        setSaved(true);
        setValue([]);
      }}
      placeholder='Вставьте приватный SSH-ключ'
      disclaimer={saved ? 'Ключ отправлен' : undefined}
    />
  );
}
```

### SSH-ключ из файла

Один файл перетаскиванием или кнопкой «плюс»: поле отдаёт его, пример читает текст и ставит в значение

```tsx
import { AiFieldInput, AiFieldInputPlusButton, AiFieldInputValue, SECURE_MODE } from '@ds/ai-field-input';
import { UPLOAD_MODE } from '@ds/dropzone';
import { useState } from 'react';

export function SshKeyFile() {
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [reading, setReading] = useState(false);

  const handleFilesUpload = ([file]: File[]) => {
    setReading(true);
    file
      .text()
      .then(text => setValue([{ type: 'text', text: text.trim() }]))
      .finally(() => setReading(false));
  };

  return (
    <AiFieldInput
      secure={SECURE_MODE.Multiline}
      value={value}
      onChange={setValue}
      onSend={() => setValue([])}
      placeholder='Вставьте приватный SSH-ключ или перетащите файл ключа'
      files={{
        mode: UPLOAD_MODE.Single,
        maxSize: 16 * 1024,
        disabled: reading,
        title: 'Отпустите, чтобы загрузить ключ',
        description: 'Приватная часть SSH-ключа (без .pub)',
        onFilesUpload: handleFilesUpload,
      }}
      footerLeftActions={<AiFieldInputPlusButton tooltip={{ content: 'Прикрепить файл' }} />}
    />
  );
}
```

### Файлы в чате

Несколько файлов плитками; файлы не того типа или больше 5 МБ — в баннере

```tsx
import { AiAttachment, ATTACHMENT_TYPE } from '@ds/ai-attachment';
import { AiFieldBanner, VARIANT } from '@ds/ai-field-banner';
import { AiFieldInput, AiFieldInputPlusButton } from '@ds/ai-field-input';
import { FileRejection } from '@ds/dropzone';
import { useState } from 'react';

type Attachment = { id: string; file: File };

export function ChatFiles() {
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);

  const handleFilesUpload = (files: File[]) =>
    setAttachments(prev => [...prev, ...files.map(file => ({ id: crypto.randomUUID(), file }))]);
  const handleFilesReject = (rejections: FileRejection[]) => setRejected(rejections.map(({ file }) => file.name));

  return (
    <AiFieldInput
      placeholder='Опишите проблему и приложите файлы'
      banner={
        rejected.length > 0 ? (
          <AiFieldBanner
            variant={VARIANT.Warning}
            content={`Не прикреплены: ${rejected.join(', ')}`}
            onClose={() => setRejected([])}
          />
        ) : undefined
      }
      attachments={attachments.map(({ id, file }) => (
        <AiAttachment
          key={id}
          type={ATTACHMENT_TYPE.File}
          fileName={file.name}
          tooltip={file.name}
          onRemove={() => setAttachments(prev => prev.filter(item => item.id !== id))}
        />
      ))}
      files={{
        accept: ['application/pdf', 'text/plain', 'image/*'],
        maxSize: 5 * 1024 * 1024,
        description: 'PDF, TXT и изображения до 5 МБ',
        onFilesUpload: handleFilesUpload,
        onFilesReject: handleFilesReject,
      }}
      footerLeftActions={<AiFieldInputPlusButton />}
      onSend={() => setAttachments([])}
    />
  );
}
```

### Фокус снаружи

inputRef указывает на поле ввода: редактор или поле секрета

```tsx
import { AiFieldInput } from '@ds/ai-field-input';
import { APPEARANCE, Button, VIEW } from '@ds/button';
import { useRef } from 'react';

export function ExternalFocus() {
  const fieldRef = useRef<HTMLElement>(null);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div>
        <Button
          label='Ответить'
          view={VIEW.Outline}
          appearance={APPEARANCE.Neutral}
          onClick={() => fieldRef.current?.focus()}
        />
      </div>
      <AiFieldInput inputRef={fieldRef} placeholder='Спросите что-нибудь' />
    </div>
  );
}
```

### Ошибка

Превышен лимит длины: строка ошибки со счётчиком, отправка выключена продуктом

```tsx
import { AiFieldInput, AiFieldInputValue } from '@ds/ai-field-input';
import { useState } from 'react';

const MAX_LENGTH = 40;

function getLength(value: AiFieldInputValue) {
  return value.reduce((sum, segment) => sum + ('text' in segment ? segment.text.length : 0), 0);
}

export function ErrorState() {
  const [value, setValue] = useState<AiFieldInputValue>([
    { type: 'text', text: 'Сообщение длиннее допустимого лимита символов' },
  ]);
  const length = getLength(value);
  const tooLong = length > MAX_LENGTH;

  return (
    <AiFieldInput
      value={value}
      onChange={setValue}
      onSend={() => setValue([])}
      error={tooLong ? 'Сообщение слишком длинное' : undefined}
      length={{ current: length, max: MAX_LENGTH }}
      send={tooLong ? { state: 'disabled' } : undefined}
    />
  );
}
```

## Props

### AiFieldInput

**AiFieldInputProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `attachments` | `ReactNode` | — | Плитки вложений (`AiAttachment` из `@ds/ai-attachment`). Ряд не рендерится, если слот пуст. |
| `attachmentsScrollStep` | `number` | `92` | Шаг сдвига ряда вложений стрелкой, px. По умолчанию — одна плитка с зазором (92). |
| `banner` | `ReactNode` | — | Слот над полем: `AiFieldBanner` или `AiFieldNotice`. Пока открыт список по `/` или `@`, на месте баннера стоит список. |
| `className` | `string` | — | Доп. класс корня. |
| `data-test-id` | `string` | `ai-field-input` | Идентификатор для поиска элемента в автотестах. |
| `defaultValue` | `AiFieldInputValue` | — | Начальное содержимое (uncontrolled). |
| `disabled` | `boolean` | `false` | Выключенное поле: ввод недоступен, кнопки футера выключены, ряд вложений скрыт. |
| `disclaimer` | `ReactNode` | — | Текст под полем. По умолчанию — дисклеймер из локали; `null` скрывает текст, строка сохраняет высоту. <br/> Пока показана ошибка (`error`), на месте дисклеймера стоит она. |
| `error` | `string` | — | Текст ошибки. Непустой — поле в состоянии ошибки: красная заливка рамки, в фокусе красная обводка, <br/> под рамкой вместо дисклеймера строка ошибки той же высоты: поле при появлении ошибки не сдвигается. <br/> Длинный текст переносится на следующие строки, ограничить их число — `truncate.error`. <br/> Ввод и отправку не блокирует: доступностью отправки управляет `send`. <br/> На выключенном поле (`disabled`) ошибка не показывается. В режиме `secure` текст не должен повторять значение. |
| `files` | `AiFieldInputFiles` | — | Приём файлов. Не задан — поле файлы не принимает и ведёт себя как раньше. <br/> Задан — файл, перетащенный на поле, показывает зону сброса размером с рамку поля; `AiFieldInputPlusButton` <br/> без `items` открывает выбор файла; файл из буфера при вставке не попадает в текст. Перетаскивание текста <br/> и чипов внутри поля зону не показывает. На выключенном поле (`disabled`) и при открытом списке по `/` или `@` <br/> файлы не принимаются. |
| `footerLeftActions` | `ReactNode` | — | Слот левых действий футера. |
| `footerRightActions` | `ReactNode` | — | Слот дополнительных правых действий футера (перед кнопкой отправки). |
| `inputRef` | `Ref<HTMLElement>` | — | Ref на элемент, в который вводится текст: область редактора (`contenteditable`), а в режиме `secure` — <br/> `<input>` или `<textarea>`. При переключении `secure` ref переходит на новый элемент. <br/> Фокус снаружи — `inputRef.current?.focus()`: каретка возвращается туда, где была, <br/> а при первом фокусе с клавиатуры или из кода встаёт в конец текста. |
| `length` | `FieldLength` | — | Счётчик `current/max` справа в строке ошибки, например `3002/3000`. Показывается только вместе с `error`, <br/> когда ошибка связана с длиной значения. |
| `mentions` | `AiFieldInputActionListGroup` \| `AiFieldInputActionListItem` | — | Строки списка по `@`: ресурсы и сущности. Не заданы — список по `@` не открывается. |
| `onActionSelect` | `((item: AiFieldInputActionListItem, trigger: SearchTrigger) => void)` | — | Выбор строки списка по `/` или `@`: строка уже стоит в поле чипом. |
| `onChange` | `((value: AiFieldInputValue) => void)` | — | Изменение содержимого. |
| `onSend` | `((value: AiFieldInputValue, state: SendState) => void)` | — | Отправка или нажатие кнопки отправки. `state` — состояние кнопки в момент действия: <br/> - `active` — отправка: Enter без Shift, когда поиск по `/` или `@` не активен, или нажатие кнопки. <br/> `value` не пустое, если `send.state` не задан. При явном `send.state: 'active'` `onSend` вызывается <br/> и с пустым значением, например для отправки одних вложений. <br/> - `stop` — нажатие кнопки «Остановить генерацию». <br/> - `loading` — нажатие кнопки во время загрузки. <br/> В состояниях `disabled`, `loading` и `stop` Enter не вызывает `onSend`. |
| `placeholder` | `string` | — | Подсказка в пустом поле. |
| `scrollButton` | `AiFieldInputScrollButton` | — | Кнопка прокрутки к последнему сообщению над полем. Не задана — кнопки нет. |
| `searchPlaceholder` | `AiFieldInputSearchPlaceholder` | — | Подсказки в поиске после `/` и `@`. Не заданный ключ — текст из локали («Введите название» / «Type a name»). |
| `secure` | `"multiline"` \| `"none"` \| `"singleline"` | `none` | Ввод чувствительных данных: пароля, API-ключа, токена, SSH-ключа. <br/> - `none` — обычный редактор. <br/> - `singleline` — однострочное поле `type="password"`: значение скрыто, не копируется и не вырезается, <br/> переносы строк удаляются. <br/> - `multiline` — многострочное поле для SSH- и PEM-ключей: переносы сохраняются, Shift+Enter переносит <br/> строку, поле растёт как редактор. Пока значение скрыто, оно заменено точками, не копируется, <br/> не вырезается и не перетаскивается. Скринридер, в отличие от `singleline`, может зачитать значение. <br/> В режимах `singleline` и `multiline` в футере слева — кнопка «глаз», которая показывает и снова скрывает <br/> значение; после отправки значение снова скрыто. Чипов, проверки орфографии, автозамены и списков по `/` <br/> и `@` нет: эти знаки вводятся как обычный текст. При включении режима из значения убираются чипы, <br/> остаётся текст; при переходе на `singleline` убираются и переносы строк. При возврате к `none` значение <br/> очищается: пока родитель не пришлёт новое значение, редактор секрет не показывает. |
| `send` | `AiFieldInputSend` | — | Кнопка отправки: состояние. Нажатие и отправка — `onSend`. |
| `skills` | `AiFieldInputActionListGroup` \| `AiFieldInputActionListItem` | — | Строки списка по `/`: команды и скиллы. Не заданы — список по `/` не открывается. |
| `truncate` | `{ error?: number; }` | — | Ограничение числа строк текста под полем. |
| `value` | `AiFieldInputValue` | — | Содержимое поля (controlled). |

#### Related types

- `ActionListItemType` = `"back"` \| `"default"` \| `"drillDown"`

**AiFieldInputActionListGroup**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `divider` | `boolean \| undefined` | — | Разделитель над группой. |
| `id` | `string` | — | Уникальный идентификатор группы. |
| `items` | `AiFieldInputActionListItem` | — | Строки группы. |
| `label` | `string \| undefined` | — | Заголовок группы. |

**AiFieldInputActionListItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `backLabel` | `string \| undefined` | — | Подпись строки возврата на следующем уровне. По умолчанию «Назад» из локали. |
| `caption` | `string \| undefined` | — | Описание справа от имени. |
| `icon` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Иконка слева. |
| `id` | `string` | — | Уникальный идентификатор строки. |
| `items` | `AiFieldInputActionListGroup` \| `AiFieldInputActionListItem` | — | Строки следующего уровня у строки `drillDown`. Список поля ввода (`skills`, `mentions`) открывает их <br/> по выбору строки и ставит первой строку возврата. |
| `label` | `string` | — | Имя строки. |
| `onClick` | `(() => void) \| undefined` | — | Выбор строки кликом или Enter. |
| `paramsPlaceholder` | `string \| undefined` | — | Только для скиллов (`skills`): подсказка параметров, которая встаёт сразу за выбранным чипом, <br/> пока за ним ничего не набрано (ISM-5). Не задана — подсказки нет. <br/> Пустая строка — подсказка по умолчанию из локали. |
| `shortcut` | `string \| undefined` | — | Сочетание клавиш в теге справа (строка `default`). |
| `tooltip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Подсказка при наведении. |
| `type` | `"back"` \| `"default"` \| `"drillDown"` | — | Вид строки: выбор, переход на следующий уровень или возврат. По умолчанию `default`. |

**AiFieldInputFiles**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `accept` | `AcceptInput` | — | Разрешённые типы, как в `@ds/dropzone`: MIME-тип (`image/png`), шаблон (`image/*`) или расширение (`.pub`). |
| `description` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Описание под заголовком зоны сброса, например допустимые форматы и размер. |
| `disabled` | `boolean \| undefined` | — | Временно не принимать файлы, например пока читается предыдущий: зоны сброса нет, «плюс» не открывает <br/> выбор файла, вставленные из буфера файлы отбрасываются. |
| `maxSize` | `number \| undefined` | — | Максимальный размер одного файла в байтах. |
| `mode` | `"multiple"` \| `"single"` | — | `single` — из нескольких файлов берётся только первый. По умолчанию `multiple`. |
| `onFilesReject` | `((rejections: FileRejection[]) => void) \| undefined` | — | Отклонённые файлы с причиной: `maxSize` или `mime`. |
| `onFilesUpload` | `(files: File[]) => void` | — | Принятые файлы: перетаскивание, кнопка «плюс», вставка из буфера. Пустым списком не вызывается. |
| `title` | `string \| undefined` | — | Заголовок зоны сброса. По умолчанию из локали: «Отпустите, чтобы загрузить файл» или «…файлы» для `multiple`. |

**AiFieldInputScrollButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `indicator` | `boolean \| undefined` | — | Точка «внизу есть непрочитанное сообщение» (ISC-2). |
| `onClick` | `(() => void) \| undefined` | — | Нажатие. Прокрутку выполняет потребитель. |

**AiFieldInputSearchPlaceholder**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `mention` | `string \| undefined` | — | Подсказка после `@` — поиск упоминаний. |
| `skill` | `string \| undefined` | — | Подсказка после `/` — поиск скиллов и команд. |

**AiFieldInputSend**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `state` | `"active"` \| `"disabled"` \| `"loading"` \| `"stop"` | — | Состояние кнопки отправки. Не задано — выводится из содержимого: пусто `disabled`, иначе `active`. <br/> Enter отправляет только в состоянии `active`. |

- `AiFieldInputValue` = `AiFieldInputSegment[]`

- `SecureMode` = `"multiline"` \| `"none"` \| `"singleline"`

- `SendState` = `"active"` \| `"disabled"` \| `"loading"` \| `"stop"`

### AiFieldInputActionList

**AiFieldInputActionListProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — | Доп. класс корня. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `items` | `AiFieldInputActionListGroup` \| `AiFieldInputActionListItem` | — | Строки и группы строк. |
| `onClose` | `(() => void)` | — | Нажатие Escape. |
| `padding` | `boolean` | — | Отступ 8 со всех сторон; без него — только сверху и снизу. По умолчанию `false`. |

#### Related types

- `ActionListItemType` = `"back"` \| `"default"` \| `"drillDown"`

**AiFieldInputActionListGroup**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `divider` | `boolean \| undefined` | — | Разделитель над группой. |
| `id` | `string` | — | Уникальный идентификатор группы. |
| `items` | `AiFieldInputActionListItem` | — | Строки группы. |
| `label` | `string \| undefined` | — | Заголовок группы. |

**AiFieldInputActionListItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `backLabel` | `string \| undefined` | — | Подпись строки возврата на следующем уровне. По умолчанию «Назад» из локали. |
| `caption` | `string \| undefined` | — | Описание справа от имени. |
| `icon` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Иконка слева. |
| `id` | `string` | — | Уникальный идентификатор строки. |
| `items` | `AiFieldInputActionListGroup` \| `AiFieldInputActionListItem` | — | Строки следующего уровня у строки `drillDown`. Список поля ввода (`skills`, `mentions`) открывает их <br/> по выбору строки и ставит первой строку возврата. |
| `label` | `string` | — | Имя строки. |
| `onClick` | `(() => void) \| undefined` | — | Выбор строки кликом или Enter. |
| `paramsPlaceholder` | `string \| undefined` | — | Только для скиллов (`skills`): подсказка параметров, которая встаёт сразу за выбранным чипом, <br/> пока за ним ничего не набрано (ISM-5). Не задана — подсказки нет. <br/> Пустая строка — подсказка по умолчанию из локали. |
| `shortcut` | `string \| undefined` | — | Сочетание клавиш в теге справа (строка `default`). |
| `tooltip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Подсказка при наведении. |
| `type` | `"back"` \| `"default"` \| `"drillDown"` | — | Вид строки: выбор, переход на следующий уровень или возврат. По умолчанию `default`. |

### AiFieldInputModelSheet

**AiFieldInputModelSheetProps**

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `data-test-id` | `string` | `ai-field-input__model-sheet` | yes | Идентификатор для поиска элемента в автотестах. |
| `effortId` | `string` | — | no | Идентификатор текущего уровня усилий. |
| `efforts` | `Omit<AiFieldInputModelSheetOption, "icon">[]` | `[]` | no | Доступные усилия для текущей модели. Без вариантов строка «Усилия» недоступна. |
| `modelId` | `string` | — | no | Идентификатор текущей модели. |
| `models` | `AiFieldInputModelSheetOption[]` | — | yes | Доступные модели. |
| `onClose` | `() => void` | — | yes | Запрос на закрытие шторки. |
| `onEffortSelect` | `(id: string) => void` | — | no | Выбор уровня усилий. |
| `onModelSelect` | `(id: string) => void` | — | yes | Выбор модели. |
| `open` | `boolean` | — | yes | Открыта ли мобильная шторка. |

#### AiFieldInputModelSheetOption

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `icon` | `ReactNode` | no | Логотип или иконка в левом слоте строки модели. |
| `id` | `string` | yes | Уникальный идентификатор пункта. |
| `label` | `string` | yes | Название пункта. |

Плитки вложений — `AiAttachment` из `@ds/ai-attachment`.

## Адаптивность

Раскладка берётся из `AdaptiveProvider` (`@ds/adaptive`), пропа раскладки нет.

Ряд футера и его кнопки используют размеры темы `webDesktop` на обеих раскладках. При плотности `compact` высота ряда составляет 32 px. Плотность и цветовая тема наследуются от поля.

| Часть | Desktop | Mobile |
|-------|---------|--------|
| Ряд вложений | стрелки при переполнении, полоса скрыта | свайп, полоса видна при листании |
| Крестик плитки | `xs` с подложкой, при наведении или фокусе | `s` с подложкой, виден всегда |
| Подсказка плитки | при наведении | нет |
| Высота текста | до 10 строк, дальше прокрутка | до 5 строк, дальше прокрутка |
| Отдельные списки кнопок футера | выпадающий список над кнопкой | шторка снизу по высоте списка или на весь экран при включённом `searchable` |
| `/` и `@` в тексте | открывают список над полем | печатаются как обычный текст |
| `openActionList` из пункта меню кнопки | список над полем | список заменяет пункты в той же шторке; первая строка — возврат «Назад» |
| `openActionList` из своей кнопки | список над полем | список в отдельной шторке |

Размер баннера в слоте выбирает потребитель.

На mobile скиллы и упоминания добавляются только через `openActionList`, например из пунктов меню кнопки добавления. Строки с переходом открывают следующий уровень в той же шторке, первой строкой уровня стоит возврат («Назад» или `backLabel`). Высота шторки подстраивается под список. Выбор строки закрывает шторку, ставит чип и курсор за ним.

## AiFieldInputContextButton

```tsx
import {
  AiFieldInput,
  AiFieldInputContextButton,
  AiFieldInputEffortButton,
  AiFieldInputModelButton,
  AiFieldInputPlusButton,
  AiFieldInputSettingsButton,
  AiFieldInputVoiceButton,
  SEND_STATE,
  SendState,
} from '@ds/ai-field-input';
import { useState } from 'react';

const PLUS_ITEMS = [
  { id: 'files', label: 'Файлы', description: 'Загрузить с устройства' },
  { id: 'skills', label: 'Скиллы', description: 'Добавить скилл в запрос' },
  { id: 'connectors', label: 'Коннекторы', description: 'Внешние источники данных' },
];

const SETTINGS_ITEMS = [
  { id: 'chat', label: 'Настройки чата', description: 'Название, папка и доступ' },
  { id: 'memory', label: 'Память', description: 'Что агент помнит о вас' },
];

const MODELS = [
  { id: 'gigachat-2-max', label: 'GigaChat 2 Max' },
  { id: 'gigachat-2-pro', label: 'GigaChat 2 Pro' },
  { id: 'gigachat-2-lite', label: 'GigaChat 2 Lite' },
];

const EFFORTS = [
  { id: 'low', label: 'Низкий' },
  { id: 'medium', label: 'Средний' },
  { id: 'high', label: 'Высокий' },
];

export function FooterActions() {
  const [state, setState] = useState<SendState | undefined>(undefined);
  const [model, setModel] = useState(MODELS[0]);
  const [effort, setEffort] = useState(EFFORTS[2]);

  const handleModelSelect = (id: string) => setModel(MODELS.find(item => item.id === id) ?? MODELS[0]);
  const handleEffortSelect = (id: string) => setEffort(EFFORTS.find(item => item.id === id) ?? EFFORTS[2]);

  return (
    <AiFieldInput
      defaultValue={[{ type: 'text', text: 'Сгенерируй план релиза' }]}
      footerLeftActions={
        <>
          <AiFieldInputPlusButton
            items={PLUS_ITEMS}
            tooltip={{ content: 'Файлы, скиллы и коннекторы', shortcut: '⌘ /' }}
          />
          <AiFieldInputSettingsButton items={SETTINGS_ITEMS} tooltip={{ content: 'Настройки' }} />
          <AiFieldInputModelButton
            label={model.label}
            items={MODELS}
            tooltip={{ content: 'Выбор модели' }}
            onSelect={handleModelSelect}
          />
          <AiFieldInputEffortButton
            label={effort.label}
            items={EFFORTS}
            tooltip={{ content: 'Уровень усилий' }}
            onSelect={handleEffortSelect}
          />
        </>
      }
      footerRightActions={
        <>
          <AiFieldInputContextButton value={82} tooltip={{ content: 'Лимит: 82%' }} />
          <AiFieldInputVoiceButton tooltip={{ content: 'Голосовой ввод' }} />
        </>
      }
      send={{ state }}
      onSend={(_, current) => setState(current === SEND_STATE.Stop ? undefined : SEND_STATE.Stop)}
    />
  );
}
```

### Props `AiFieldInputContextButtonProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — | Доп. класс корня. |
| `data-test-id` | `string` | `ai-field-input__context` | Идентификатор для поиска элемента в автотестах. |
| `innerRef` | `Ref<HTMLButtonElement>` | — | Ref на кнопку. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)` | — | Нажатие. |
| `progress` | `"green"` \| `"orange"` \| `"red"` | — | Цвет дуги. Не задан — по порогам: до 70 green, до 90 orange, выше red. |
| `tooltip` | `AiFieldInputFooterButtonTooltip` | — | Подсказка при наведении. |
| `value` | `number` | — | Доля заполнения контекста, 0–100. Задаёт угол дуги. |

#### Related types

**AiFieldInputFooterButtonTooltip**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Текст подсказки. |
| `shortcut` | `string \| undefined` | — | Сочетание клавиш справа от текста. |

- `ContextProgress` = `"green"` \| `"orange"` \| `"red"`

## AiFieldInputEffortButton

```tsx
import {
  AiFieldInput,
  AiFieldInputContextButton,
  AiFieldInputEffortButton,
  AiFieldInputModelButton,
  AiFieldInputPlusButton,
  AiFieldInputSettingsButton,
  AiFieldInputVoiceButton,
  SEND_STATE,
  SendState,
} from '@ds/ai-field-input';
import { useState } from 'react';

const PLUS_ITEMS = [
  { id: 'files', label: 'Файлы', description: 'Загрузить с устройства' },
  { id: 'skills', label: 'Скиллы', description: 'Добавить скилл в запрос' },
  { id: 'connectors', label: 'Коннекторы', description: 'Внешние источники данных' },
];

const SETTINGS_ITEMS = [
  { id: 'chat', label: 'Настройки чата', description: 'Название, папка и доступ' },
  { id: 'memory', label: 'Память', description: 'Что агент помнит о вас' },
];

const MODELS = [
  { id: 'gigachat-2-max', label: 'GigaChat 2 Max' },
  { id: 'gigachat-2-pro', label: 'GigaChat 2 Pro' },
  { id: 'gigachat-2-lite', label: 'GigaChat 2 Lite' },
];

const EFFORTS = [
  { id: 'low', label: 'Низкий' },
  { id: 'medium', label: 'Средний' },
  { id: 'high', label: 'Высокий' },
];

export function FooterActions() {
  const [state, setState] = useState<SendState | undefined>(undefined);
  const [model, setModel] = useState(MODELS[0]);
  const [effort, setEffort] = useState(EFFORTS[2]);

  const handleModelSelect = (id: string) => setModel(MODELS.find(item => item.id === id) ?? MODELS[0]);
  const handleEffortSelect = (id: string) => setEffort(EFFORTS.find(item => item.id === id) ?? EFFORTS[2]);

  return (
    <AiFieldInput
      defaultValue={[{ type: 'text', text: 'Сгенерируй план релиза' }]}
      footerLeftActions={
        <>
          <AiFieldInputPlusButton
            items={PLUS_ITEMS}
            tooltip={{ content: 'Файлы, скиллы и коннекторы', shortcut: '⌘ /' }}
          />
          <AiFieldInputSettingsButton items={SETTINGS_ITEMS} tooltip={{ content: 'Настройки' }} />
          <AiFieldInputModelButton
            label={model.label}
            items={MODELS}
            tooltip={{ content: 'Выбор модели' }}
            onSelect={handleModelSelect}
          />
          <AiFieldInputEffortButton
            label={effort.label}
            items={EFFORTS}
            tooltip={{ content: 'Уровень усилий' }}
            onSelect={handleEffortSelect}
          />
        </>
      }
      footerRightActions={
        <>
          <AiFieldInputContextButton value={82} tooltip={{ content: 'Лимит: 82%' }} />
          <AiFieldInputVoiceButton tooltip={{ content: 'Голосовой ввод' }} />
        </>
      }
      send={{ state }}
      onSend={(_, current) => setState(current === SEND_STATE.Stop ? undefined : SEND_STATE.Stop)}
    />
  );
}
```

### Props `AiFieldInputEffortButtonProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — | Доп. класс корня. |
| `data-test-id` | `string` | `ai-field-input__effort` | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean` | — | Выключенная кнопка. Внутри выключенного поля выключается автоматически. |
| `innerRef` | `Ref<HTMLButtonElement>` | — | Ref на кнопку. |
| `items` | `AiFieldInputFooterMenuItem` | — | Пункты выпадающего списка: на desktop — над кнопкой, на mobile — в шторке снизу. <br/> Без пунктов кнопка только сообщает о нажатии через `onClick`. |
| `label` | `string` | — | Текущий уровень усилий. Длиннее 100px обрезается многоточием. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)` | — | Нажатие. |
| `onSelect` | `((id: string) => void)` | — | Выбор пункта выпадающего списка. |
| `tooltip` | `AiFieldInputFooterButtonTooltip` | — | Подсказка при наведении. |

#### Related types

**AiFieldInputFooterButtonTooltip**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Текст подсказки. |
| `shortcut` | `string \| undefined` | — | Сочетание клавиш справа от текста. |

**AiFieldInputFooterMenuItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `description` | `string \| undefined` | — | Описание под названием. |
| `drillDown` | `boolean \| undefined` | — | Только mobile: показывает шеврон у пункта, который открывает вложенный список. |
| `id` | `string` | — | Уникальный идентификатор пункта. |
| `label` | `string` | — | Название пункта. |

## AiFieldInputModelButton

```tsx
import {
  AiFieldInput,
  AiFieldInputContextButton,
  AiFieldInputEffortButton,
  AiFieldInputModelButton,
  AiFieldInputPlusButton,
  AiFieldInputSettingsButton,
  AiFieldInputVoiceButton,
  SEND_STATE,
  SendState,
} from '@ds/ai-field-input';
import { useState } from 'react';

const PLUS_ITEMS = [
  { id: 'files', label: 'Файлы', description: 'Загрузить с устройства' },
  { id: 'skills', label: 'Скиллы', description: 'Добавить скилл в запрос' },
  { id: 'connectors', label: 'Коннекторы', description: 'Внешние источники данных' },
];

const SETTINGS_ITEMS = [
  { id: 'chat', label: 'Настройки чата', description: 'Название, папка и доступ' },
  { id: 'memory', label: 'Память', description: 'Что агент помнит о вас' },
];

const MODELS = [
  { id: 'gigachat-2-max', label: 'GigaChat 2 Max' },
  { id: 'gigachat-2-pro', label: 'GigaChat 2 Pro' },
  { id: 'gigachat-2-lite', label: 'GigaChat 2 Lite' },
];

const EFFORTS = [
  { id: 'low', label: 'Низкий' },
  { id: 'medium', label: 'Средний' },
  { id: 'high', label: 'Высокий' },
];

export function FooterActions() {
  const [state, setState] = useState<SendState | undefined>(undefined);
  const [model, setModel] = useState(MODELS[0]);
  const [effort, setEffort] = useState(EFFORTS[2]);

  const handleModelSelect = (id: string) => setModel(MODELS.find(item => item.id === id) ?? MODELS[0]);
  const handleEffortSelect = (id: string) => setEffort(EFFORTS.find(item => item.id === id) ?? EFFORTS[2]);

  return (
    <AiFieldInput
      defaultValue={[{ type: 'text', text: 'Сгенерируй план релиза' }]}
      footerLeftActions={
        <>
          <AiFieldInputPlusButton
            items={PLUS_ITEMS}
            tooltip={{ content: 'Файлы, скиллы и коннекторы', shortcut: '⌘ /' }}
          />
          <AiFieldInputSettingsButton items={SETTINGS_ITEMS} tooltip={{ content: 'Настройки' }} />
          <AiFieldInputModelButton
            label={model.label}
            items={MODELS}
            tooltip={{ content: 'Выбор модели' }}
            onSelect={handleModelSelect}
          />
          <AiFieldInputEffortButton
            label={effort.label}
            items={EFFORTS}
            tooltip={{ content: 'Уровень усилий' }}
            onSelect={handleEffortSelect}
          />
        </>
      }
      footerRightActions={
        <>
          <AiFieldInputContextButton value={82} tooltip={{ content: 'Лимит: 82%' }} />
          <AiFieldInputVoiceButton tooltip={{ content: 'Голосовой ввод' }} />
        </>
      }
      send={{ state }}
      onSend={(_, current) => setState(current === SEND_STATE.Stop ? undefined : SEND_STATE.Stop)}
    />
  );
}
```

### Props `AiFieldInputModelButtonProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — | Доп. класс корня. |
| `data-test-id` | `string` | `ai-field-input__model` | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean` | — | Выключенная кнопка. Внутри выключенного поля выключается автоматически. |
| `icon` | `ReactNode` | — | Только mobile: иконка Snack или логотип модели для варианта iconOnly. Без графики показывается название. |
| `innerRef` | `Ref<HTMLButtonElement>` | — | Ref на кнопку. |
| `items` | `AiFieldInputFooterMenuItem` | — | Пункты выпадающего списка: на desktop — над кнопкой, на mobile — в шторке снизу. <br/> Без пунктов кнопка только сообщает о нажатии через `onClick`. |
| `label` | `string` | — | Имя текущей модели. Длиннее 180px обрезается многоточием. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)` | — | Нажатие. |
| `onSelect` | `((id: string) => void)` | — | Выбор пункта выпадающего списка. |
| `searchable` | `boolean` | `false` | Поиск по названию в списке моделей. На mobile с поиском шторка раскрывается на весь экран, <br/> без него — по высоте списка. По умолчанию `false`. |
| `tooltip` | `AiFieldInputFooterButtonTooltip` | — | Подсказка при наведении. |

#### Related types

**AiFieldInputFooterButtonTooltip**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Текст подсказки. |
| `shortcut` | `string \| undefined` | — | Сочетание клавиш справа от текста. |

**AiFieldInputFooterMenuItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `description` | `string \| undefined` | — | Описание под названием. |
| `drillDown` | `boolean \| undefined` | — | Только mobile: показывает шеврон у пункта, который открывает вложенный список. |
| `id` | `string` | — | Уникальный идентификатор пункта. |
| `label` | `string` | — | Название пункта. |

## AiFieldInputPlusButton

```tsx
import { AiAttachment, ATTACHMENT_TYPE } from '@ds/ai-attachment';
import { AiFieldBanner, VARIANT } from '@ds/ai-field-banner';
import { AiFieldInput, AiFieldInputPlusButton } from '@ds/ai-field-input';
import { FileRejection } from '@ds/dropzone';
import { useState } from 'react';

type Attachment = { id: string; file: File };

export function ChatFiles() {
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);

  const handleFilesUpload = (files: File[]) =>
    setAttachments(prev => [...prev, ...files.map(file => ({ id: crypto.randomUUID(), file }))]);
  const handleFilesReject = (rejections: FileRejection[]) => setRejected(rejections.map(({ file }) => file.name));

  return (
    <AiFieldInput
      placeholder='Опишите проблему и приложите файлы'
      banner={
        rejected.length > 0 ? (
          <AiFieldBanner
            variant={VARIANT.Warning}
            content={`Не прикреплены: ${rejected.join(', ')}`}
            onClose={() => setRejected([])}
          />
        ) : undefined
      }
      attachments={attachments.map(({ id, file }) => (
        <AiAttachment
          key={id}
          type={ATTACHMENT_TYPE.File}
          fileName={file.name}
          tooltip={file.name}
          onRemove={() => setAttachments(prev => prev.filter(item => item.id !== id))}
        />
      ))}
      files={{
        accept: ['application/pdf', 'text/plain', 'image/*'],
        maxSize: 5 * 1024 * 1024,
        description: 'PDF, TXT и изображения до 5 МБ',
        onFilesUpload: handleFilesUpload,
        onFilesReject: handleFilesReject,
      }}
      footerLeftActions={<AiFieldInputPlusButton />}
      onSend={() => setAttachments([])}
    />
  );
}
```

### Props `AiFieldInputPlusButtonProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — | Доп. класс корня. |
| `data-test-id` | `string` | `ai-field-input__plus` | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean` | — | Выключенная кнопка. Внутри выключенного поля выключается автоматически. |
| `innerRef` | `Ref<HTMLButtonElement>` | — | Ref на кнопку. |
| `items` | `AiFieldInputFooterMenuItem` | — | Пункты выпадающего списка: на desktop — над кнопкой, на mobile — в шторке снизу. <br/> Без пунктов кнопка только сообщает о нажатии через `onClick`. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)` | — | Нажатие. |
| `onSelect` | `((id: string) => void)` | — | Выбор пункта выпадающего списка. |
| `tooltip` | `AiFieldInputFooterButtonTooltip` | — | Подсказка при наведении. |

#### Related types

**AiFieldInputFooterButtonTooltip**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Текст подсказки. |
| `shortcut` | `string \| undefined` | — | Сочетание клавиш справа от текста. |

**AiFieldInputFooterMenuItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `description` | `string \| undefined` | — | Описание под названием. |
| `drillDown` | `boolean \| undefined` | — | Только mobile: показывает шеврон у пункта, который открывает вложенный список. |
| `id` | `string` | — | Уникальный идентификатор пункта. |
| `label` | `string` | — | Название пункта. |

## AiFieldInputSettingsButton

```tsx
import {
  AiFieldInput,
  AiFieldInputContextButton,
  AiFieldInputEffortButton,
  AiFieldInputModelButton,
  AiFieldInputPlusButton,
  AiFieldInputSettingsButton,
  AiFieldInputVoiceButton,
  SEND_STATE,
  SendState,
} from '@ds/ai-field-input';
import { useState } from 'react';

const PLUS_ITEMS = [
  { id: 'files', label: 'Файлы', description: 'Загрузить с устройства' },
  { id: 'skills', label: 'Скиллы', description: 'Добавить скилл в запрос' },
  { id: 'connectors', label: 'Коннекторы', description: 'Внешние источники данных' },
];

const SETTINGS_ITEMS = [
  { id: 'chat', label: 'Настройки чата', description: 'Название, папка и доступ' },
  { id: 'memory', label: 'Память', description: 'Что агент помнит о вас' },
];

const MODELS = [
  { id: 'gigachat-2-max', label: 'GigaChat 2 Max' },
  { id: 'gigachat-2-pro', label: 'GigaChat 2 Pro' },
  { id: 'gigachat-2-lite', label: 'GigaChat 2 Lite' },
];

const EFFORTS = [
  { id: 'low', label: 'Низкий' },
  { id: 'medium', label: 'Средний' },
  { id: 'high', label: 'Высокий' },
];

export function FooterActions() {
  const [state, setState] = useState<SendState | undefined>(undefined);
  const [model, setModel] = useState(MODELS[0]);
  const [effort, setEffort] = useState(EFFORTS[2]);

  const handleModelSelect = (id: string) => setModel(MODELS.find(item => item.id === id) ?? MODELS[0]);
  const handleEffortSelect = (id: string) => setEffort(EFFORTS.find(item => item.id === id) ?? EFFORTS[2]);

  return (
    <AiFieldInput
      defaultValue={[{ type: 'text', text: 'Сгенерируй план релиза' }]}
      footerLeftActions={
        <>
          <AiFieldInputPlusButton
            items={PLUS_ITEMS}
            tooltip={{ content: 'Файлы, скиллы и коннекторы', shortcut: '⌘ /' }}
          />
          <AiFieldInputSettingsButton items={SETTINGS_ITEMS} tooltip={{ content: 'Настройки' }} />
          <AiFieldInputModelButton
            label={model.label}
            items={MODELS}
            tooltip={{ content: 'Выбор модели' }}
            onSelect={handleModelSelect}
          />
          <AiFieldInputEffortButton
            label={effort.label}
            items={EFFORTS}
            tooltip={{ content: 'Уровень усилий' }}
            onSelect={handleEffortSelect}
          />
        </>
      }
      footerRightActions={
        <>
          <AiFieldInputContextButton value={82} tooltip={{ content: 'Лимит: 82%' }} />
          <AiFieldInputVoiceButton tooltip={{ content: 'Голосовой ввод' }} />
        </>
      }
      send={{ state }}
      onSend={(_, current) => setState(current === SEND_STATE.Stop ? undefined : SEND_STATE.Stop)}
    />
  );
}
```

### Props `AiFieldInputSettingsButtonProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — | Доп. класс корня. |
| `data-test-id` | `string` | `ai-field-input__settings` | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean` | — | Выключенная кнопка. Внутри выключенного поля выключается автоматически. |
| `innerRef` | `Ref<HTMLButtonElement>` | — | Ref на кнопку. |
| `items` | `AiFieldInputFooterMenuItem` | — | Пункты выпадающего списка: на desktop — над кнопкой, на mobile — в шторке снизу. <br/> Без пунктов кнопка только сообщает о нажатии через `onClick`. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)` | — | Нажатие. |
| `onSelect` | `((id: string) => void)` | — | Выбор пункта выпадающего списка. |
| `tooltip` | `AiFieldInputFooterButtonTooltip` | — | Подсказка при наведении. |

#### Related types

**AiFieldInputFooterButtonTooltip**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Текст подсказки. |
| `shortcut` | `string \| undefined` | — | Сочетание клавиш справа от текста. |

**AiFieldInputFooterMenuItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `description` | `string \| undefined` | — | Описание под названием. |
| `drillDown` | `boolean \| undefined` | — | Только mobile: показывает шеврон у пункта, который открывает вложенный список. |
| `id` | `string` | — | Уникальный идентификатор пункта. |
| `label` | `string` | — | Название пункта. |

## AiFieldInputVoiceButton

```tsx
import {
  AiFieldInput,
  AiFieldInputContextButton,
  AiFieldInputEffortButton,
  AiFieldInputModelButton,
  AiFieldInputPlusButton,
  AiFieldInputSettingsButton,
  AiFieldInputVoiceButton,
  SEND_STATE,
  SendState,
} from '@ds/ai-field-input';
import { useState } from 'react';

const PLUS_ITEMS = [
  { id: 'files', label: 'Файлы', description: 'Загрузить с устройства' },
  { id: 'skills', label: 'Скиллы', description: 'Добавить скилл в запрос' },
  { id: 'connectors', label: 'Коннекторы', description: 'Внешние источники данных' },
];

const SETTINGS_ITEMS = [
  { id: 'chat', label: 'Настройки чата', description: 'Название, папка и доступ' },
  { id: 'memory', label: 'Память', description: 'Что агент помнит о вас' },
];

const MODELS = [
  { id: 'gigachat-2-max', label: 'GigaChat 2 Max' },
  { id: 'gigachat-2-pro', label: 'GigaChat 2 Pro' },
  { id: 'gigachat-2-lite', label: 'GigaChat 2 Lite' },
];

const EFFORTS = [
  { id: 'low', label: 'Низкий' },
  { id: 'medium', label: 'Средний' },
  { id: 'high', label: 'Высокий' },
];

export function FooterActions() {
  const [state, setState] = useState<SendState | undefined>(undefined);
  const [model, setModel] = useState(MODELS[0]);
  const [effort, setEffort] = useState(EFFORTS[2]);

  const handleModelSelect = (id: string) => setModel(MODELS.find(item => item.id === id) ?? MODELS[0]);
  const handleEffortSelect = (id: string) => setEffort(EFFORTS.find(item => item.id === id) ?? EFFORTS[2]);

  return (
    <AiFieldInput
      defaultValue={[{ type: 'text', text: 'Сгенерируй план релиза' }]}
      footerLeftActions={
        <>
          <AiFieldInputPlusButton
            items={PLUS_ITEMS}
            tooltip={{ content: 'Файлы, скиллы и коннекторы', shortcut: '⌘ /' }}
          />
          <AiFieldInputSettingsButton items={SETTINGS_ITEMS} tooltip={{ content: 'Настройки' }} />
          <AiFieldInputModelButton
            label={model.label}
            items={MODELS}
            tooltip={{ content: 'Выбор модели' }}
            onSelect={handleModelSelect}
          />
          <AiFieldInputEffortButton
            label={effort.label}
            items={EFFORTS}
            tooltip={{ content: 'Уровень усилий' }}
            onSelect={handleEffortSelect}
          />
        </>
      }
      footerRightActions={
        <>
          <AiFieldInputContextButton value={82} tooltip={{ content: 'Лимит: 82%' }} />
          <AiFieldInputVoiceButton tooltip={{ content: 'Голосовой ввод' }} />
        </>
      }
      send={{ state }}
      onSend={(_, current) => setState(current === SEND_STATE.Stop ? undefined : SEND_STATE.Stop)}
    />
  );
}
```

### Props `AiFieldInputVoiceButtonProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — | Доп. класс корня. |
| `data-test-id` | `string` | `ai-field-input__voice` | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean` | — | Выключенная кнопка. Внутри выключенного поля выключается автоматически. |
| `innerRef` | `Ref<HTMLButtonElement>` | — | Ref на кнопку. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)` | — | Нажатие. |
| `tooltip` | `AiFieldInputFooterButtonTooltip` | — | Подсказка при наведении. |

#### Related types

**AiFieldInputFooterButtonTooltip**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Текст подсказки. |
| `shortcut` | `string \| undefined` | — | Сочетание клавиш справа от текста. |
