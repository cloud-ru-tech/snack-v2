# AiFieldRequest

`@ds/ai-field-request` — Панель запроса ответа человека вместо AI-поля ввода: заголовок, слот контента, раскрытие и кнопки действий.

`AiFieldRequest` — панель вместо AI-поля ввода, когда системе нужен ответ человека. Подходит для подтверждения действия и пошагового опроса.

Потребитель управляет показом панели, текущим шагом, ответами и отправкой. Компонент отображает содержимое и сообщает о действиях пользователя.

## Когда использовать

- Нужна панель подтверждения / опросника на месте AI-поля ввода.
- Потребитель передаёт в слот текст, форму или текущий шаг опросника.

### Когда не нужен

- Инлайн-баннер подсказки у поля — `@ds/ai-field-banner` / `@ds/ai-field-notice`.
- Модалка или drawer с произвольным футером — `@ds/modal` / `@ds/drawer`.

## Анатомия

### Title

`title` занимает до двух строк. Длинный заголовок обрезается по последнему целому слову.

- При подтверждении действия заголовок указывает действие и тип объекта, например «Удалить виртуальную машину?». Подробности передаются в `content`.
- В пошаговом опросе заголовок указывает тип запроса. Формулировка вопроса и варианты ответа передаются в `content`.

Перед заголовком можно передать декоративную `icon`. После заголовка `pager` показывает текущий шаг и вызывает `pager.onChange` при переходе. Обработчик `onClose` добавляет в шапку кнопку закрытия.

### Actions

`primaryAction` и `secondaryAction` — объекты кнопок: `label` (подпись) и `onClick` (клик). У `primaryAction` есть ещё `loading` — состояние отправки. Оба пропса обязательны, подписи задаёт потребитель.

### Appearance (default `primary`)

Цвет основной кнопки:

- `primary` — зелёная filled-кнопка.
- `destructive` — красная filled-кнопка (для удаления).

Вторичная кнопка всегда outline neutral. Подписи обеих кнопок задаёт потребитель.

### Content slot

`content` принимает любой ReactNode. По умолчанию высота свёрнутого слота ограничена `120 px` без отступов тела панели. Для строки предел округляется до целых строк. Свойство `maxHeight` задаёт другой предел.

Кнопка «Показать» появляется при переполнении. Для формы или опроса можно указать `showMore={true}`, чтобы показывать кнопку, или `showMore={false}`, чтобы скрывать её также в раскрытом состоянии. Строковый контент всегда использует автоматический замер.

Для пошагового опроса передайте `open={true}` и `showMore={false}`. Обновляйте `pager.currentItem` и `content` вместе по `pager.onChange`.

### Hint

`hint` задаёт дисклеймер под карточкой. Чтобы убрать подпись и зазор, пропустите `hint` или передайте `hint={false}`.

### Loading

`primaryAction.loading` — индикатор на основной кнопке, вторичная кнопка недоступна, повторный клик по основной отсекается; раскрытие описания остаётся доступным.

### Height

Корень не выше родителя (`max-height: 100%`). Заголовок и футер с кнопками остаются на месте; в раскрытом виде скроллится только слот контента.

## Установка

```bash
pnpm add @ds/ai-field-request
```

```ts
import { AiFieldRequest } from '@ds/ai-field-request';
```

## Примеры использования

### Default

Свёрнутое состояние: длинный текст обрезан по `maxHeight`, кнопка «Показать» появилась сама

```tsx
import { AiFieldRequest, APPEARANCE } from '@ds/ai-field-request';

const CONTENT =
  'Виртуальная машина будет остановлена и удалена вместе с дисками. Снимки и резервные копии останутся доступны в хранилище, восстановить машину из них можно в любой момент.';

export function Default() {
  return (
    <AiFieldRequest
      title='Удалить виртуальную машину?'
      content={CONTENT}
      hint='Подсказка под панелью'
      appearance={APPEARANCE.Primary}
      primaryAction={{ label: 'Подтвердить' }}
      secondaryAction={{ label: 'Отмена' }}
    />
  );
}
```

### Destructive

`appearance="destructive"` — красная основная кнопка

```tsx
import { AiFieldRequest, APPEARANCE } from '@ds/ai-field-request';

export function Destructive() {
  return (
    <AiFieldRequest
      title='Удалить виртуальную машину?'
      content='Диски будут удалены вместе с машиной. Операция необратима.'
      hint='Подсказка под панелью'
      appearance={APPEARANCE.Destructive}
      primaryAction={{ label: 'Удалить' }}
      secondaryAction={{ label: 'Отмена' }}
    />
  );
}
```

### Expanded

Раскрытое состояние: содержимое целиком, кнопка «Скрыть»

```tsx
import { AiFieldRequest, APPEARANCE } from '@ds/ai-field-request';
import { useState } from 'react';

const CONTENT =
  'Виртуальная машина будет остановлена и удалена вместе с дисками. Снимки и резервные копии останутся доступны в хранилище, восстановить машину из них можно в любой момент. Сетевые интерфейсы и публичные адреса освободятся сразу после удаления.';

export function Expanded() {
  const [open, setOpen] = useState(true);

  return (
    <AiFieldRequest
      title='Удалить виртуальную машину?'
      content={CONTENT}
      hint='Подсказка под панелью'
      appearance={APPEARANCE.Primary}
      open={open}
      onOpenChange={setOpen}
      primaryAction={{ label: 'Подтвердить' }}
      secondaryAction={{ label: 'Отмена' }}
    />
  );
}
```

### Loading

`primaryAction.loading` — индикатор на основной кнопке, вторичная кнопка недоступна

```tsx
import { AiFieldRequest, APPEARANCE } from '@ds/ai-field-request';

export function Loading() {
  return (
    <AiFieldRequest
      title='Удалить виртуальную машину?'
      content='Диски будут удалены вместе с машиной.'
      hint='Подсказка под панелью'
      appearance={APPEARANCE.Primary}
      primaryAction={{ label: 'Подтвердить', loading: true }}
      secondaryAction={{ label: 'Отмена' }}
    />
  );
}
```

## Props

**AiFieldRequestProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"destructive"` \| `"primary"` | `primary` | Цвет основной кнопки: `primary` или `destructive`. По умолчанию `primary`. |
| `className` | `string` | — | Доп. класс корня. |
| `content` | `ReactNode` | — | Слот тела панели (текст, форма, опросник). |
| `data-test-id` | `string` | `ai-field-request` | Идентификатор для поиска элемента в автотестах. |
| `hint` | `ReactNode` | — | Подпись под карточкой. Не рендерится, если не задана. |
| `icon` | `ReactNode` | — | Декоративная иконка перед заголовком. |
| `maxHeight` | `number` | `120` | Максимальная высота свёрнутого слота без внешних отступов в px. По умолчанию `120`. <br/> Слот принимает любой ReactNode, поэтому предел задаётся высотой, а не числом строк. <br/> Для строкового `content` высота округляется вниз до целого числа строк, чтобы не резать глифы; <br/> для любого другого содержимого это обычный предел по высоте. |
| `onClose` | `((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)` | — | Нажатие кнопки закрытия. Кнопка появляется, когда передан обработчик. |
| `onOpenChange` | `((open: boolean) => void)` | — | Колбэк смены раскрытия. |
| `open` | `boolean` | — | Controlled — раскрыто содержимое. Без `open` компонент uncontrolled, стартует свёрнутым. |
| `pager` | `AiFieldRequestPager` | — | Навигация между вопросами. Номер и содержимое текущего вопроса обновляет потребитель. |
| `primaryAction` | `AiFieldRequestAction` \| `AiFieldRequestPrimaryAction` | — | Основная кнопка действий: подпись, клик и состояние отправки. Обязательный пропс. |
| `secondaryAction` | `AiFieldRequestAction` | — | Вторичная кнопка действий: подпись и клик. Обязательный пропс. |
| `showMore` | `boolean` | — | Видимость кнопки раскрытия для нетекстового содержимого. <br/> Без значения видимость определяется автоматически. Строковый контент всегда использует автозамер. |
| `title` | `ReactNode` | — | Заголовок панели. Максимум две строки с обрезкой. Обязательный пропс. |

#### Related types

**AiFieldRequestAction**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Подпись кнопки. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement>) => void) \| undefined` | — | Клик по кнопке. |

**AiFieldRequestPager**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `currentItem` | `number` | — | Текущий элемент, начиная с 1. Значение хранит и обновляет потребитель. |
| `itemsCount` | `number` | — | Количество элементов. Целое число не меньше 1. |
| `nextAction` | `AiPagerAction` | — | Настройки кнопки перехода вперёд. |
| `onChange` | `(currentItem: number) => void` | — | Вызывается с номером соседнего элемента при нажатии доступной стрелки. |
| `previousAction` | `AiPagerAction` | — | Настройки кнопки перехода назад. |

**AiFieldRequestPrimaryAction**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Подпись кнопки. |
| `loading` | `boolean \| undefined` | — | Состояние отправки: индикатор на основной кнопке, вторичная кнопка недоступна. <br/> Раскрытие содержимого остаётся доступным. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement>) => void) \| undefined` | — | Клик по кнопке. |

- `Appearance` = `"destructive"` \| `"primary"`
