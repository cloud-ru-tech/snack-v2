# TabsSegmented

`@ds/site-tabs-segmented` — Сегментированные вкладки для сайта — ряд подписей в общей обводке или боковое меню, выбранная вкладка залита.

Вкладки сайта: подписи стоят вплотную в общей обводке, выбранная вкладка залита. Горизонтальный ряд переключает разделы над контентом, вертикальный — боковое меню рядом с контентом. Используются в секциях сайта (`@ds/site-section`) и отдельно.

## Когда использовать

- Переключение 2–7 разделов контента на странице сайта.
- Переключение периода или режима над списком или графиком.
- Боковое меню рядом с медиа или контентом, где у выбранного пункта нужно описание и ссылка:
  - `orientation='vertical'`.

Когда **не** нужен:

- Навигация внутри приложения консоли:
  - используйте `Tabs` из `@ds/tabs`.
- Выбор значения в форме:
  - используйте `SegmentControl` из `@ds/segment-control`.

## Анатомия

Каждая вкладка — кнопка с подписью. Поле `icon` добавляет иконку перед подписью в обеих ориентациях. Передайте JSX, компонент иконки, URL или объект `{ src, alt }`. Обводка общая: на стыке соседних вкладок и рядов линия одна. Выбранная вкладка залита, её обводка — цвета заливки.

В обеих ориентациях подпись `label` поддерживает строчное форматирование, например `<strong>` и `<em>`, и переносы `<br>`. Вкладка удаляет атрибуты HTML и сохраняет только текст ссылок. Для связи с панелью укажите `id` вкладки в `aria-labelledby` панели.

### Orientation (default `horizontal`)

- `horizontal` — ряд коротких подписей по ширине содержимого.
- `vertical` — боковое меню на всю ширину контейнера (в макете 280). Пункт может нести:
  - `description` — описание под подписью, видно у выбранной вкладки;
  - `link` — ссылку «Подробнее» под описанием, видна у выбранной вкладки. Без `href` рендерится кнопкой.

Содержимое выбранной вертикальной вкладки окрашено токенами противоположной схемы: на светлой странице — светлый текст на тёмной заливке.

Для типизации элементов горизонтального ряда используйте `TabsSegmentedItem`, для бокового меню с `orientation="vertical"` — `VerticalTabsSegmentedItem`. Поле `link` принимает `TabsSegmentedItemLink` с необязательными полями `label`, `href`, `onClick` и `data-test-id`.

### Боковое меню

orientation=vertical, иконка, описание и ссылка

```tsx
import { PlaceholderSVG } from '@ds/icons/interface/system';
import { TabsSegmented } from '@ds/site-tabs-segmented';

const ITEMS = [
  {
    value: 'infrastructure',
    label: 'Инфраструктура',
    icon: <PlaceholderSVG />,
    description: 'Виртуальные машины, сети и хранилища для запуска сервисов.',
    link: { href: '#infrastructure' },
  },
  {
    value: 'data',
    label: 'Данные',
    icon: <PlaceholderSVG />,
    description: 'Управляемые базы данных и аналитика.',
    link: { href: '#data' },
  },
  {
    value: 'ai',
    label: 'Искусственный интеллект',
    icon: <PlaceholderSVG />,
    description: 'Модели и инструменты для обучения и инференса.',
    link: { href: '#ai', label: 'Все сервисы AI' },
  },
];

export function SideMenu() {
  return <TabsSegmented items={ITEMS} orientation='vertical' />;
}
```

### Size (default `m`)

Horizontal:

- `s` — отступы 6 / 12, текст `thin/body/m`.
- `m` — отступы 8 / 16, текст `thin/body/l`.
- `l` — отступы 12 / 20, текст `thin/body/l`.

Vertical:

- `s` — отступы 6 / 12, иконка 16, подпись `thin/title/s`, описание `thin/body/s`, ссылка размера `s`.
- `m` — отступы 8 / 16, иконка 24, подпись `thin/title/m`, описание `thin/body/m`, ссылка размера `s`.
- `l` — отступы 10 / 16, иконка 24, подпись `thin/title/l`, описание `thin/body/m`, ссылка размера `m`.

### Размеры

s, m, l

```tsx
import { TabsSegmented } from '@ds/site-tabs-segmented';

const ITEMS = [
  { value: 'infrastructure', label: 'Инфраструктура' },
  { value: 'data', label: 'Данные' },
  { value: 'ai', label: 'AI' },
];

export function Sizes() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <TabsSegmented items={ITEMS} size='s' />
      <TabsSegmented items={ITEMS} size='m' />
      <TabsSegmented items={ITEMS} size='l' />
    </div>
  );
}
```

### Appearance (default `default`)

- `default` — по теме страницы: на светлом фоне выбранная вкладка тёмная, на тёмном — светлая.
- `onAccent` — для тёмного акцентного фона: ряд всегда в тёмной теме, выбранная вкладка залита акцентным цветом бренда.

### Wrap (default `false`)

Только для `horizontal`.

- `false` — ряд в одну строку, при нехватке ширины прокручивается по горизонтали.
- `true` — вкладки переносятся на новые строки.

### Клавиатура

- `Tab` — фокус на выбранную вкладку; в порядке Tab весь ряд — одна остановка.
- `←` / `→` у `horizontal`, `↑` / `↓` у `vertical` — фокус на соседнюю вкладку по кругу, недоступные пропускаются.
- `Home` / `End` — фокус на первую / последнюю доступную вкладку.
- `Enter` / `Space` — выбрать вкладку в фокусе.
- Ссылка выбранной вертикальной вкладки — отдельная остановка Tab после вкладки; стрелки на ней не переключают вкладки.

Имя ряда для экранных дикторов задаётся атрибутом `aria-label` или `aria-labelledby` — он передаётся на элемент `tablist`.

## Установка

```bash
pnpm add @ds/site-tabs-segmented
```

```ts
import { TabsSegmented } from '@ds/site-tabs-segmented'
```

## Примеры использования

### Controlled

value и onChange, недоступная вкладка

```tsx
import { TabsSegmented } from '@ds/site-tabs-segmented';
import { useState } from 'react';

const ITEMS = [
  { value: 'month', label: 'Месяц' },
  { value: 'quarter', label: 'Квартал' },
  { value: 'year', label: 'Год' },
  { value: 'archive', label: 'Архив', disabled: true },
];

export function Controlled() {
  const [period, setPeriod] = useState('quarter');

  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <TabsSegmented items={ITEMS} value={period} onChange={setPeriod} />
      <span>Период: {period}</span>
    </div>
  );
}
```

### Перенос на новые строки

wrap

```tsx
import { TabsSegmented } from '@ds/site-tabs-segmented';

const ITEMS = [
  'Инфраструктура',
  'Данные',
  'Искусственный интеллект',
  'Безопасность',
  'Сеть',
  'Хранилища',
  'Аналитика',
  'Разработка',
  'Мониторинг',
  'Поддержка',
].map(label => ({ value: label, label }));

export function Wrap() {
  return <TabsSegmented items={ITEMS} wrap />;
}
```

Без `value` компонент хранит выбор сам, изначально выбрана вкладка из `defaultValue` или первая.

## Props

**TabsSegmentedProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"default"` \| `"onAccent"` | `default` | Оформление. |
| `className` | `string` | — | CSS-класс корня. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultValue` | `string` | — | Значение вкладки, выбранной изначально (uncontrolled). По умолчанию — первая вкладка. |
| `items` | `TabsSegmentedItem` | — | Горизонтальный ряд принимает `TabsSegmentedItem[]`, вертикальный — `VerticalTabsSegmentedItem[]`. |
| `onChange` | `((value: string) => void)` | — | Колбэк выбора вкладки. |
| `orientation` | `"horizontal"` \| `"vertical"` | `horizontal` | Направление вкладок. |
| `size` | `"l"` \| `"m"` \| `"s"` | `m` | Размер. |
| `value` | `string` | — | Значение выбранной вкладки (controlled). |
| `wrap` | `boolean` | `false` | Переносить горизонтальные вкладки на новую строку. Без переноса ряд прокручивается по горизонтали. |

#### Related types

- `Appearance` = `"default"` \| `"onAccent"`

- `Size` = `"l"` \| `"m"` \| `"s"`

**TabsSegmentedItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | CSS-класс вкладки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — | Вкладка недоступна для выбора. |
| `icon` | `IconImage` \| `IconSource` | — | Иконка перед подписью. Принимает JSX, компонент иконки, URL или объект с src и alt. |
| `id` | `string \| undefined` | — | Идентификатор кнопки для связи с панелью через `aria-labelledby`. |
| `label` | `string` | — | Подпись вкладки. Поддерживает строчное форматирование HTML и переносы `<br>`. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement>) => void) \| undefined` | — | Колбэк клика по вкладке. |
| `value` | `string` | — | Значение вкладки. |
