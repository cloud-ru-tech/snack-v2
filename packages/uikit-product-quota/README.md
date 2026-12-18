# Quota

`@ds/uikit-product-quota` — Виджеты квот проекта — выпадающий QuotaWidget, аккордеон QuotaWidgetMini и карточка квоты QuotaWidgetCard с прогрессом и состояниями loading/error.

Пакет `@ds/uikit-product-quota` предоставляет три компонента для отображения квот проекта. Все три используют общую модель данных `QuotaItem` (`name`, `limit`, `usage`, `remains`, `unitDisplayName`) и общие состояния загрузки и ошибки.

- ****QuotaWidget**** — кнопка-триггер с выпадающим списком карточек квот, для шапки продуктовых страниц.
- ****QuotaWidgetMini**** — компактный аккордеон со списком квот, для сайдбаров и узких layout'ов.
- ****QuotaWidgetCard**** — карточка одной квоты с прогресс-баром, tooltip-расшифровкой и состояниями `loading` / `noData`.

Карточки внутри `QuotaWidget` и `QuotaWidgetMini` — те же `QuotaWidgetCard`; исчерпанные квоты (`remains <= 0`) поднимаются в начало списка и подсчитываются в counter триггера.

Отдельно доступен ****QuotaWidgetContent**** — содержимое `QuotaWidget` без кнопки-триггера и выпадающего списка, для случаев, когда раскрытие даёт контейнер снаружи.

## Установка

```bash
pnpm add @ds/uikit-product-quota
```

```ts
import { QuotaWidget, QuotaWidgetMini, QuotaWidgetCard } from '@ds/uikit-product-quota'
```

## Figma

Все три компонента живут на одной странице `Quota` файла Product UI Kit. Ссылки на конкретные узлы — на страницах компонентов.

## QuotaWidget

Кнопка-триггер с выпадающим списком карточек квот проекта — counter исчерпанных квот, ссылка на страницу квот и кнопка увеличения.

Кнопка «Квоты» с counter'ом исчерпанных квот, по клику открывающая **`Dropdown`** с шапкой проекта и сеткой карточек **`QuotaWidgetCard`**. Шапка содержит название проекта, ссылку на страницу квот (`quotasUrl`) и кнопку «Увеличить квоты» (при `canEditQuota`).

### Когда использовать

- Шапка продуктовой страницы или toolbar, где квоты — вторичная информация и раскрываются по требованию.
- Нужен индикатор исчерпанных квот без постоянного места под список.
- Узкий сайдбар, где список квот должен быть виден без портала:
  - используйте **`QuotaWidgetMini`**.
- Одна конкретная квота на странице ресурса:
  - используйте **`QuotaWidgetCard`**.

- ✅ Оборачивайте страницу в `PortalContextProvider` — контент рендерится в портал `Dropdown`.
- ❌ Рендерить виджет без portal-контекста — выпадающий список не появится.

- ✅ Переключайте `error` обратно после успешного `onRefresh` — кнопка повтора в состоянии ошибки.
- ❌ Оставлять `error` без рабочего `onRefresh` — пользователь не сможет восстановить список.

### Анатомия

#### Триггер

Кнопка «Квоты» со стрелкой по умолчанию использует `view='simple'` и `size='m'` на всех раскладках. Счётчик показывает число исчерпанных квот (`remains <= 0`). Внешний вид настраивается через `buttonProps` (`view`, `size`, `appearance`, `label`, `fullWidth`, `disabled`, `className`).

#### Шапка проекта

- `projectName` — название проекта.
- `quotasUrl` + `onQuotasUrlClick` — ссылка на страницу квот.
- `canEditQuota` + `onIncreaseQuotaClick` — кнопка «Увеличить квоты».

#### Список квот

Сетка карточек `QuotaWidgetCard`. Исчерпанные квоты поднимаются в начало (отключается `disableSorting`). Состояния:

- `loading` — skeleton-карточки.
- `error` — блок ошибки с кнопкой повтора (`onRefresh`).

#### Контент без триггера — `QuotaWidgetContent`

Шапка проекта и сетка карточек без кнопки-триггера и без `Dropdown`. Нужен, когда раскрытие даёт контейнер снаружи — например `sideBlock` формы, который на mobile уже открывает `BottomSheet`. Принимает те же данные и состояния, что `QuotaWidget`.

На mobile `QuotaWidget` выносит шапку и кнопку «Увеличить квоты» в pinned-слоты `title` и `footer` листа, чтобы они не скроллились вместе с карточками. За это отвечают два пропа:

- `hideMobileHeader` — не рендерить мобильную шапку внутри контента.
- `hideMobileIncreaseButton` — не рендерить мобильную кнопку расширения внутри контента.

Оба влияют только на mobile-раскладку. Включайте их, когда сами кладёте заголовок и кнопку в слоты своего контейнера, иначе элементы отрисуются дважды.

### Примеры использования

#### Базовый случай

Counter исчерпанных квот на триггере, сетка карточек в dropdown

```tsx
import { QuotaItem, QuotaWidget } from '@ds/uikit-product-quota';
import { useState } from 'react';

const QUOTAS: QuotaItem[] = [
  { name: 'vCPU', limit: 100, usage: 42, remains: 58, unitDisplayName: 'cores' },
  { name: 'RAM', limit: 256, usage: 230, remains: 26, unitDisplayName: 'GB' },
  { name: 'SSD', limit: 1000, usage: 1000, remains: 0, unitDisplayName: 'GB' },
  { name: 'Public IP', limit: 10, usage: 9, remains: 1, unitDisplayName: 'pcs' },
];

export function QuotaWidgetBasic() {
  const [loading, setLoading] = useState(false);

  const reload = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 800);
  };

  return (
    // В продукте виджет живёт у правого края страницы — dropdown прижат к правому краю триггера
    <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
      <QuotaWidget
        quotas={QUOTAS}
        projectName='ml-platform-production'
        quotasUrl='#'
        canEditQuota={false}
        loading={loading}
        error={false}
        onRefresh={reload}
      />
    </div>
  );
}
```

#### Ошибка загрузки и повтор

error показывает блок ошибки; onRefresh переключает в loading и восстанавливает список

```tsx
import { QuotaItem, QuotaWidget } from '@ds/uikit-product-quota';
import { useState } from 'react';

const QUOTAS: QuotaItem[] = [
  { name: 'vCPU', limit: 100, usage: 42, remains: 58, unitDisplayName: 'cores' },
  { name: 'RAM', limit: 256, usage: 230, remains: 26, unitDisplayName: 'GB' },
];

export function QuotaWidgetError() {
  const [error, setError] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setError(false);
    }, 800);
  };

  return (
    // В продукте виджет живёт у правого края страницы — dropdown прижат к правому краю триггера
    <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
      <QuotaWidget
        quotas={QUOTAS}
        projectName='ml-platform-production'
        quotasUrl='#'
        canEditQuota={false}
        loading={loading}
        error={error}
        onRefresh={handleRefresh}
      />
    </div>
  );
}
```

### Props

#### QuotaWidget

**QuotaWidgetProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `buttonProps` | `ButtonProps` | — | Свойства кнопки открытия виджета |
| `canEditQuota` | `boolean` | — | Флаг наличия прав на редактирование квот |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disableSorting` | `boolean` | — | Флаг отключения сортировки квот |
| `error` | `boolean` | — | Флаг ошибки при загрузке квот |
| `loading` | `boolean` | — | Флаг загрузки квот |
| `onIncreaseQuotaClick` | `(() => void)` | — | Колбек нажатия на кнопку увеличения квот |
| `onQuotasUrlClick` | `(() => void)` | — | Колбек клика по ссылке на страницу квот по проекту |
| `onRefresh` | `() => void` | — | Колбек на обновление списка квот при ошибке |
| `onWidgetOpen` | `(() => void)` | — | Колбек открытия виджета квот |
| `projectName` | `string` | — | Название проекта, по которому отображаются квоты |
| `quotas` | `QuotaItem` | — | Список квот для отображения |
| `quotasUrl` | `string` | — | Ссылка на страницу квот по проекту |
| `skeletonRowCount` | `number` | `4` | Количество строк-заглушек, пока идёт загрузка. <br/> Строка — это ряд сетки: в две колонки (desktop-дропдаун) она даёт две карточки, <br/> в одну (mobile, аккордеон `QuotaWidgetMini`) — одну. |

##### Related types

**QuotaItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isBinary` | `boolean \| undefined` | — | Бинарная квота: limit 1/0/-1 отображается как статус |
| `limit` | `number` | — | Лимит квоты |
| `name` | `string` | — | Название квоты |
| `remains` | `number` | — | Остаток квоты |
| `unitDisplayName` | `string` | — | Единица измерения квоты |
| `usage` | `number` | — | Потребление квоты |

#### QuotaWidgetContent

**QuotaWidgetContentProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `canEditQuota` | `boolean` | — | Флаг наличия прав на редактирование квот |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disableSorting` | `boolean` | — | Флаг отключения сортировки квот |
| `error` | `boolean` | — | Флаг ошибки при загрузке квот |
| `hideMobileHeader` | `boolean` | `false` | Не рендерить мобильную шапку (её выносят в pinned-`title` контейнера, напр. BottomSheet). <br/> На desktop не влияет. |
| `hideMobileIncreaseButton` | `boolean` | `false` | Не рендерить мобильную кнопку расширения (её выносят в pinned-`footer` контейнера). <br/> На desktop не влияет. |
| `loading` | `boolean` | — | Флаг загрузки квот |
| `onIncreaseQuotaClick` | `(() => void)` | — | Колбек нажатия на кнопку увеличения квот |
| `onQuotasUrlClick` | `(() => void)` | — | Колбек клика по ссылке на страницу квот по проекту |
| `onRefresh` | `() => void` | — | Колбек на обновление списка квот при ошибке |
| `onWidgetOpen` | `(() => void)` | — | Колбек открытия виджета квот |
| `projectName` | `string` | — | Название проекта, по которому отображаются квоты |
| `quotas` | `QuotaItem` | — | Список квот для отображения |
| `quotasUrl` | `string` | — | Ссылка на страницу квот по проекту |
| `skeletonRowCount` | `number` | `4` | Количество строк-заглушек, пока идёт загрузка. <br/> Строка — это ряд сетки: в две колонки (desktop-дропдаун) она даёт две карточки, <br/> в одну (mobile, аккордеон `QuotaWidgetMini`) — одну. |

##### Related types

**QuotaItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isBinary` | `boolean \| undefined` | — | Бинарная квота: limit 1/0/-1 отображается как статус |
| `limit` | `number` | — | Лимит квоты |
| `name` | `string` | — | Название квоты |
| `remains` | `number` | — | Остаток квоты |
| `unitDisplayName` | `string` | — | Единица измерения квоты |
| `usage` | `number` | — | Потребление квоты |

### Смотри также

- **QuotaWidgetMini** — тот же список в аккордеоне без портала.
- **QuotaWidgetCard** — карточка одной квоты.
- **Dropdown** — нижележащий портальный примитив.

## QuotaWidgetMini

Компактный аккордеон со списком квот проекта — counter исчерпанных квот в заголовке и кнопка увеличения квот.

Сворачиваемый блок на базе **`Accordion`**: заголовок «Квоты» с counter'ом исчерпанных квот и названием проекта в подзаголовке, внутри — вертикальный список карточек **`QuotaWidgetCard`** и кнопка «Увеличить квоты». Портал не используется — контент раскрывается в потоке документа.

### Когда использовать

- Сайдбары и узкие панели, где список квот должен раскрываться на месте, без overlay.
- Mobile / adaptive layout'ы — аккордеон не требует позиционирования портала.
- Шапка широкой страницы с раскрытием по клику:
  - используйте **`QuotaWidget`**.

- ✅ Используйте `defaultExpanded`, если квоты — ключевой контент экрана и должны быть видны сразу.
- ❌ Контролировать раскрытие снаружи — аккордеон uncontrolled, публичного controlled-API нет.

### Анатомия

#### Заголовок

`Accordion.CollapseBlockSecondary`: title «Квоты», после него `Counter appearance='critical'` с числом исчерпанных квот (скрыт при `loading` / `error`), в подзаголовке — `projectName` с truncate.

#### Содержимое

- Вертикальный список `QuotaWidgetCard`; исчерпанные квоты поднимаются в начало (`disableSorting` отключает).
- `loading` — skeleton-карточки; `error` — блок ошибки с кнопкой повтора (`onRefresh`).
- Кнопка «Увеличить квоты» (`canEditQuota`, `onIncreaseQuotaClick`).

### Примеры использования

#### Раскрыт по умолчанию

defaultExpanded + counter исчерпанной квоты в заголовке

```tsx
import { QuotaItem, QuotaWidgetMini } from '@ds/uikit-product-quota';
import { useState } from 'react';

const QUOTAS: QuotaItem[] = [
  { name: 'SSD', limit: 1000, usage: 1000, remains: 0, unitDisplayName: 'GB' },
  { name: 'RAM', limit: 256, usage: 230, remains: 26, unitDisplayName: 'GB' },
  { name: 'vCPU', limit: 100, usage: 42, remains: 58, unitDisplayName: 'cores' },
];

export function QuotaWidgetMiniExpanded() {
  const [loading, setLoading] = useState(false);

  const reload = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 800);
  };

  return (
    <QuotaWidgetMini
      quotas={QUOTAS}
      projectName='ml-platform-production'
      canEditQuota={false}
      defaultExpanded
      loading={loading}
      error={false}
      onRefresh={reload}
    />
  );
}
```

### Props

**QuotaWidgetMiniProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `canEditQuota` | `boolean` | — | Флаг наличия прав на редактирование квот |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultExpanded` | `boolean` | — | Флаг раскрытия аккордиона по умолчанию |
| `disableSorting` | `boolean` | — | Флаг отключения сортировки квот |
| `error` | `boolean` | — | Флаг ошибки при загрузке квот |
| `loading` | `boolean` | — | Флаг загрузки квот |
| `onIncreaseQuotaClick` | `(() => void)` | — | Колбек нажатия на кнопку увеличения квот |
| `onRefresh` | `() => void` | — | Колбек на обновление списка квот при ошибке |
| `onWidgetOpen` | `(() => void)` | — | Колбек открытия виджета квот |
| `projectName` | `string` | — | Название проекта, по которому отображаются квоты |
| `quotas` | `QuotaItem` | — | Список квот для отображения |
| `skeletonRowCount` | `number` | `4` | Количество строк-заглушек, пока идёт загрузка. <br/> Строка — это ряд сетки: в две колонки (desktop-дропдаун) она даёт две карточки, <br/> в одну (mobile, аккордеон `QuotaWidgetMini`) — одну. |

##### Related types

**QuotaItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isBinary` | `boolean \| undefined` | — | Бинарная квота: limit 1/0/-1 отображается как статус |
| `limit` | `number` | — | Лимит квоты |
| `name` | `string` | — | Название квоты |
| `remains` | `number` | — | Остаток квоты |
| `unitDisplayName` | `string` | — | Единица измерения квоты |
| `usage` | `number` | — | Потребление квоты |

### Смотри также

- **QuotaWidget** — выпадающий вариант для шапки страницы.
- **QuotaWidgetCard** — карточка одной квоты.
- **Accordion** — нижележащий примитив раскрытия.

## QuotaWidgetCard

Карточка одной квоты — прогресс-бар потребления с цветовыми порогами, tooltip-расшифровка и состояния loading/noData.

Карточка одной квоты `QuotaItem`: название, остаток в единицах измерения, **`ProgressBar`** потребления и **`Tooltip`** с расшифровкой «лимит / потреблено / остаток». Используется внутри **`QuotaWidget`** и **`QuotaWidgetMini`**, но доступна и отдельно.

### Когда использовать

- Страница ресурса или дашборд, где нужно показать одну конкретную квоту.
- Собственная раскладка квот, не покрываемая `QuotaWidget` / `QuotaWidgetMini`.
- Список квот проекта целиком:
  - используйте **`QuotaWidget`** или **`QuotaWidgetMini`**.

- ✅ Оборачивайте карточку в `PortalContextProvider` — tooltip рендерится в портал.
- ❌ Передавать `noData` без `onRefresh` — состояние ошибки останется без кнопки восстановления.

### Анатомия

#### Прогресс потребления

Цвет `ProgressBar` зависит от процента потребления (`usage / limit`):

- `< 70%` — зелёный.
- `70–90%` — жёлтый.
- `>= 90%` — красный; при `remains <= 0` квота считается исчерпанной.

#### Бинарная квота

При `isBinary: true` карточка показывает текстовый статус. Значение `limit` определяет статус.

- `1` — «Можно использовать».
- `0` — «Нельзя использовать».
- `-1` — «Не установлено».

При наведении на карточку «Нельзя использовать» появляется подсказка об обращении к администратору.

#### Состояния

- `loading` — skeleton вместо значений.
- `noData` — `InfoBlock` с текстом ошибки и кнопкой «Обновить» (`onRefresh`).

### Примеры использования

#### Уровни потребления

Зелёный, жёлтый, красный пороги и исчерпанная квота

```tsx
import { QuotaWidgetCard } from '@ds/uikit-product-quota';

export function QuotaCardLevels() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <QuotaWidgetCard quota={{ name: 'Network', limit: 100, usage: 30, remains: 70, unitDisplayName: 'GB' }} />
      <QuotaWidgetCard quota={{ name: 'RAM', limit: 100, usage: 75, remains: 25, unitDisplayName: 'GB' }} />
      <QuotaWidgetCard quota={{ name: 'vCPU', limit: 100, usage: 95, remains: 5, unitDisplayName: 'cores' }} />
      <QuotaWidgetCard quota={{ name: 'SSD', limit: 100, usage: 100, remains: 0, unitDisplayName: 'GB' }} />
    </div>
  );
}
```

#### Статусы бинарной квоты

```tsx
import { QuotaItem, QuotaWidgetCard } from '@ds/uikit-product-quota';

const binaryQuotas: QuotaItem[] = [
  { name: 'Network', isBinary: true, limit: 1, usage: 0, remains: 1, unitDisplayName: '' },
  { name: 'Public IP', isBinary: true, limit: 0, usage: 0, remains: 0, unitDisplayName: '' },
  { name: 'S3 Storage', isBinary: true, limit: -1, usage: 0, remains: -1, unitDisplayName: '' },
];

export function QuotaCardBinaryStatuses() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {binaryQuotas.map(quota => (
        <QuotaWidgetCard key={quota.name} quota={quota} />
      ))}
    </div>
  );
}
```

#### Loading

```tsx
import { QuotaWidgetCard } from '@ds/uikit-product-quota';

export function QuotaCardLoading() {
  return (
    <QuotaWidgetCard loading quota={{ name: 'Network', limit: 100, usage: 30, remains: 70, unitDisplayName: 'GB' }} />
  );
}
```

#### Нет данных и повтор

noData показывает InfoBlock; onRefresh возвращает карточку к данным

```tsx
import { QuotaWidgetCard } from '@ds/uikit-product-quota';
import { useState } from 'react';

const QUOTA = { name: 'Network', limit: 100, usage: 30, remains: 70, unitDisplayName: 'GB' };

export function QuotaCardNoData() {
  const [noData, setNoData] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleRefresh = () => {
    setLoading(true);
    setNoData(false);
    setTimeout(() => setLoading(false), 800);
  };

  return <QuotaWidgetCard quota={QUOTA} noData={noData} loading={loading} onRefresh={handleRefresh} />;
}
```

### Props

**QuotaWidgetCardProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `loading` | `boolean` | `false` | Состояние загрузки (Figma: loading=true) |
| `noData` | `boolean` | `false` | Состояние «не удалось загрузить данные» (Figma: noData=true) |
| `onRefresh` | `(() => void)` | — | Колбек кнопки «Обновить» в состоянии noData |
| `quota` | `QuotaItem` | — | Отображаемая квота |

##### Related types

**QuotaItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isBinary` | `boolean \| undefined` | — | Бинарная квота: limit 1/0/-1 отображается как статус |
| `limit` | `number` | — | Лимит квоты |
| `name` | `string` | — | Название квоты |
| `remains` | `number` | — | Остаток квоты |
| `unitDisplayName` | `string` | — | Единица измерения квоты |
| `usage` | `number` | — | Потребление квоты |

### Смотри также

- **QuotaWidget** — выпадающий список карточек.
- **QuotaWidgetMini** — аккордеон с карточками.
- **ProgressBar** — нижележащий индикатор потребления.
