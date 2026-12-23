# Toolbar

`@ds/toolbar` — Панель инструментов списков и таблиц — поиск, фильтры, массовые действия, меню «Ещё».

`Toolbar` — композитная панель над таблицей или списком: поиск, обновление, фильтры, переключатель вида данных, массовые действия и overflow-меню «⋯». Панель адаптивна: на mobile меню «⋯» и массовые действия открываются в `BottomSheet`. Раскладку компонент берёт из `AdaptiveProvider` — отдельного пропа `layoutType` нет.

## Когда использовать

- Над таблицей или списком с поиском, фильтрами и действиями над выбранными строками.
- Когда нужно сохранять состояние фильтров и поиска в URL или `localStorage` (`persist`).

Когда **не** нужен:

- Для одиночного поля поиска без остальных слотов — **`Search`** или **`SearchPrivate`**.
- Для переключения вкладок раздела — **`Tabs`**.
- Для произвольного меню действий без контекста списка — **`Dropdown`**.

### Рекомендации

- ✅ Один `Toolbar` на экран над данными.
- ❌ Дублировать поиск и фильтры в header и в теле страницы.
- ✅ Controlled `search` через `value` + `onChange`.
- ❌ No-op `onChange` — строка поиска не реагирует на ввод.
- ✅ Один `<AdaptiveProvider>` в корне приложения — mobile-перестроение включается само.
- ❌ Ручное ветвление desktop/mobile-вёрстки тулбара в обход контекста раскладки.
- ✅ Уникальный `persist.id` на каждый инстанс.
- ❌ Один `id` на несколько тулбаров — состояние фильтров смешается.

## Анатомия

Слоты сверху вниз:

- **Строка панели** — `onRefresh`, `search`, `after`, `dataView`, кнопка фильтров, `moreActions`.
- **Строка фильтров** — `ChipChoiceRow` / `MobileChipChoiceRow` при `filterRow`.
- **Bulk-панель** — чекбокс, счётчик выбранных, tonal-кнопки; не влезшие действия — в «⋯».

### Outline (default `false`)

- `true` — внешний бордер через отдельный слой `border` на контейнере.
- `false` — панель без внешнего бордера.

## Установка

```bash
pnpm add @ds/toolbar
```

```ts
import { Toolbar } from '@ds/toolbar';
```

## Примеры использования

{/* client:only — Droplist/BottomSheet из @ds/* не резолвятся при SSR (ESM dir-import) */}

### Базовый desktop

Поиск, обновление и меню «⋯»

```tsx
import { Toolbar } from '@ds/toolbar';
import { useState } from 'react';

export function Basic() {
  const [search, setSearch] = useState('');

  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      <Toolbar
        search={{ value: search, onChange: setSearch, placeholder: 'Поиск' }}
        onRefresh={() => setSearch('')}
        moreActions={[
          { content: { label: 'Экспорт' }, onClick: () => undefined },
          { content: { label: 'Настройки' }, onClick: () => undefined },
        ]}
      />
    </div>
  );
}
```

### Фильтры

Кнопка фильтров и строка ChipChoiceRow

```tsx
import { Toolbar } from '@ds/toolbar';
import { useState } from 'react';

export function WithFilters() {
  const [search, setSearch] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [filterValue, setFilterValue] = useState<Record<string, unknown>>({});

  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      <Toolbar
        search={{ value: search, onChange: setSearch, placeholder: 'Поиск' }}
        onRefresh={() => setSearch('')}
        filterRow={{
          open: filtersOpen,
          onOpenChange: setFiltersOpen,
          value: filterValue,
          onChange: setFilterValue,
          filters: [
            {
              id: 'status',
              type: 'single',
              label: 'Статус',
              options: [
                { value: 'active', label: 'Активные' },
                { value: 'archived', label: 'Архив' },
              ],
            },
          ],
          defaultValue: {},
        }}
      />
    </div>
  );
}
```

### Массовые действия

Bulk-панель под фильтрами с чекбоксом и tonal-кнопками

```tsx
import { CheckSVG, CopySVG, CrossSVG } from '@ds/icons/interface/system';
import { Toolbar } from '@ds/toolbar';
import { useState } from 'react';

export function BulkActions() {
  const [search, setSearch] = useState('');
  const [checked, setChecked] = useState(true);

  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      <Toolbar
        search={{ value: search, onChange: setSearch, placeholder: 'Поиск' }}
        checked={checked}
        indeterminate={false}
        selectedCount={checked ? 5 : 0}
        totalCount={100}
        onCheck={() => setChecked(value => !value)}
        bulkActions={[
          { label: 'Подтвердить', icon: CheckSVG, onClick: () => undefined },
          { label: 'Отклонить', icon: CrossSVG, onClick: () => undefined },
          { label: 'Копировать', icon: CopySVG, onClick: () => undefined },
        ]}
      />
    </div>
  );
}
```

### Слоты after и dataView

Дополнительная кнопка и SegmentControl

```tsx
import { Button } from '@ds/button';
import { PlaceholderSVG } from '@ds/icons/interface/system';
import { Toolbar } from '@ds/toolbar';
import { useState } from 'react';

export function WithDataView() {
  const [search, setSearch] = useState('');

  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      <Toolbar
        search={{ value: search, onChange: setSearch, placeholder: 'Поиск' }}
        onRefresh={() => setSearch('')}
        after={
          <Button
            view='function'
            appearance='neutral'
            icon={<PlaceholderSVG />}
            size='m'
            aria-label='Дополнительное действие'
            onClick={() => undefined}
          />
        }
        dataView={{ show: true }}
        moreActions={[{ content: { label: 'Ещё' }, onClick: () => undefined }]}
      />
    </div>
  );
}
```

## Props

**ToolbarProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `after` | `ReactNode` | — | Дополнительный слот между поиском и переключателем вида (+ slotExtraButton в Figma). <br> <br/> На mobile-раскладке (из `AdaptiveProvider`) не рендерится в строке — кнопки переносятся в меню «⋯» <br/> (`Button` с `onClick` и `label` / `icon` / `aria-label`, одна обёртка вокруг кнопки <br/> или элемент с `data-toolbar-after-overflow`). Иначе — в `moreActions`. <br> <br/> Чтобы кнопка оставалась в строке и на mobile, передайте её в `pinnedAfter`. |
| `bulkActions` | `BulkAction` | — | Список массовых действий |
| `checked` | `boolean` | — | Значение чекбокса |
| `className` | `string` | — | Класснейм |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `dataView` | `DataViewBaseProps` \| `ToolbarDataViewProps` | — | Переключатель вида данных — SegmentControl (showDataView в Figma) |
| `filterRow` | `FilterRow` | — |  |
| `indeterminate` | `boolean` | — | Состояние частичного выбора |
| `moreActions` | `Action` | — | Элементы выпадающего списка кнопки с действиями |
| `onCheck` | `(() => void)` | — | Колбек смены значения чекбокса |
| `onRefresh` | `(() => void)` | — | Колбек обновления |
| `outline` | `boolean` | `true` | Внешний бордер |
| `persist` | `ToolbarPersistConfig` | — | Конфиг сохранения состояния в URL, localStorage и sessionStorage. <br> <br/> Поле id должно быть уникальным для каждого инстанса компонента. <br> |
| `pinnedAfter` | `ReactNode` | — | Закреплённые элементы слота `after`: рендерятся в строке панели на любой раскладке, перед `after`. <br> <br/> Принимает то же, что `after`: один элемент, фрагмент или массив. На mobile в меню «⋯» не переносятся — <br/> каждая кнопка сужает поле поиска, поэтому закрепляйте только ключевые действия. |
| `search` | `SearchProps` | — | Параметры отвечают за строку поиска <br> <br/> <strong>value</strong>: Значение строки поиска <br> <br/> <strong>onChange</strong>: Колбэк смены значения <br> <br/> <strong>onSubmit</strong>: Колбэк на подтверждение поиска по строке <br/> <strong>placeholder</strong>: Плейсхолдер <br> <br/> <strong>loading</strong>: Состояние загрузки <br> |
| `selectedCount` | `number` | — | Число выбранных элементов. При положительном значении панель показывает действия независимо от чекбокса. Без счётчика панель учитывает `checked` и `indeterminate`. |
| `showBulkCheckbox` | `boolean` | `true` | Показывать чекбокс слева (Figma: showBulkCheckbox) |
| `totalCount` | `number` | — | Общее число элементов. Если оно меньше `selectedCount`, панель показывает только число выбранных. |

#### Related types

**Action**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `ItemContent` | — | Основной контент айтема |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — | Флаг неактивности элемента |
| `icon` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — |  |
| `onClick` | `((e: MouseEvent<HTMLElement>) => void) \| undefined` | — | Колбек обработки клика |
| `tagLabel` | `string \| undefined` | — |  |

**BulkAction**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — |  |
| `icon` | `((props: { className?: string; }, deprecatedLegacyContext?: any) => ReactNode) \| (new (props: { className?: string; }, deprecatedLegacyContext?: any) => Component<any, any>)` | — |  |
| `label` | `string` | — |  |
| `onClick` | `(() => void) \| undefined` | — |  |
| `tooltip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — |  |

**DataViewBaseProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `defaultValue` | `"compact"` \| `"list"` | — |  |
| `items` | `Segment` | — |  |
| `onChange` | `((value: DataViewValue) => void) \| undefined` | — |  |
| `value` | `"compact"` \| `"list"` | — |  |

- `DataViewValue` = `"compact"` \| `"list"`

**FilterRow**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | CSS-класс |
| `defaultValue` | `Partial<TState> \| undefined` | — | Начальное состояние фильтров |
| `filters` | `BaseChipProps` \| `ChipChoiceDateWithSeconds` \| `ChipChoiceRowFilter` \| `DropdownBridgeProps` \| `DroplistAdaptiveProps` \| `DroplistListProps` \| `DroplistMobileSlots` \| `EmptyState` \| `PublicListContextType` \| `ScrollProps` \| `SelectionMultipleState` \| `SelectionSingleState` \| `SelectionState` | — | Массив чипов |
| `initialOpen` | `boolean \| undefined` | — | Начальное состояние filter-row (mobile) |
| `onChange` | `((filters: TState) => void) \| undefined` | — | Колбек изменения состояния фильтров |
| `onOpenChange` | `((isOpen: boolean) => void) \| undefined` | — |  |
| `onVisibleFiltersChange` | `((value: string[]) => void) \| undefined` | — | Коллбек на изменение видимых фильтров |
| `open` | `boolean \| undefined` | — |  |
| `showAddButton` | `boolean \| undefined` | — | Скрыть/показать кнопку добавления фильров |
| `showClearButton` | `boolean \| undefined` | — | Скрыть/показать кнопку очиски фильтров |
| `value` | `TState \| undefined` | — | Состояние фильтров |
| `visibleFilters` | `string[] \| undefined` | — | Состояние для видимых фильтров |

**SearchProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `loading` | `boolean \| undefined` | — |  |
| `onChange` | `(value: string) => void` | — |  |
| `onSubmit` | `((value: string) => void) \| undefined` | — |  |
| `placeholder` | `string \| undefined` | — |  |
| `value` | `string` | — |  |

**ToolbarDataViewProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultValue` | `"compact"` \| `"list"` | — |  |
| `items` | `Segment` | — |  |
| `onChange` | `((value: DataViewValue) => void) \| undefined` | — |  |
| `show` | `boolean \| undefined` | — | Показать переключатель вида. Если `dataView` не передан — равносильно `show: false` |
| `value` | `"compact"` \| `"list"` | — |  |

**ToolbarPersistConfig**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `filterQueryKey` | `string \| undefined` | — | Ключ для queryParams |
| `id` | `string \| undefined` | — | Уникальный id для текущего инстанса компонента |
| `onLoad` | `((state: PersistedFilterState<T>) => void) \| undefined` | — | Колбэк при первом рендере для получения сохраненных данных и установки их в стейт |
| `parser` | `((value: string) => PersistedFilterState<T>) \| undefined` | — | Custom-парсер queryParams для преобразования в данные состояния |
| `serializer` | `((value: PersistedFilterState<T>) => string) \| undefined` | — | Custom-сериализация состояния перед сохранением в queryParams |
| `state` | `PersistedFilterState` | — | Состояние для сохранения |
| `storages` | `DataPersistStorage` | — | Хранилища общего состояния. По умолчанию queryParams и localStorage; [] отключает сохранение. <br/> Чтение: URL → sessionStorage → localStorage. Изменение после монтирования не поддерживается. <br/> Для всех вариантов необходимы id и filterQueryKey. |
| `validateData` | `((value: unknown) => value is PersistedFilterState<T>) \| undefined` | — | Валидатор сохраненных |

## Смотри также

- **`Search`** — поле поиска внутри тулбара (`background={false}`).
- **`SegmentControl`** — типичный контент слота `dataView`.

## Адаптивность

`Toolbar` — адаптивный компонент: DOM остаётся единым, но при mobile-раскладке панель перестраивается. Раскладку он берёт из `AdaptiveProvider` (контекст `@ds/adaptive`); публичный API единый для обеих платформ:

- **desktop** (по умолчанию) — overflow «⋯» открывается в `Droplist`, bulk-действия идут строкой под чипами фильтров.
- **mobile** — массовые действия автоматически открываются в `BottomSheet` при выборе строк. Кнопки слота `after` переносятся пунктами в меню «⋯»; элементы `pinnedAfter` остаются в строке панели (так `Table` держит отдельную кнопку сортировки).

Верстайте под desktop и поставьте один `<AdaptiveProvider>` в корне приложения — mobile-перестроение включается автоматически (desktop-first). Пропа `layoutType` у компонента нет: источник раскладки — только контекст.

### Mobile layout

Mobile-раскладка — выберите строки и откройте дополнительные действия кнопкой «⋯»

```tsx
import { AdaptiveProvider, LAYOUT_TYPE } from '@ds/adaptive';
import { CheckSVG, CrossSVG } from '@ds/icons/interface/system';
import { Checkbox } from '@ds/toggles';
import { Toolbar } from '@ds/toolbar';
import { useId, useState } from 'react';

import { MobilePreview } from '../MobilePreview';

export function MobileLayout() {
  const selectionToggleId = useId();
  const [search, setSearch] = useState('');
  const [checked, setChecked] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <label
        htmlFor={selectionToggleId}
        style={{ display: 'inline-flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}
      >
        <Checkbox id={selectionToggleId} size='s' checked={checked} onChange={setChecked} />
        <span>Есть выбранные строки таблицы</span>
      </label>
      <MobilePreview>
        <AdaptiveProvider layoutType={LAYOUT_TYPE.Mobile}>
          <Toolbar
            search={{ value: search, onChange: setSearch, placeholder: 'Поиск' }}
            onRefresh={() => setSearch('')}
            moreActions={[{ content: { label: 'Действие' }, onClick: () => undefined }]}
            checked={checked}
            onCheck={() => setChecked(value => !value)}
            selectedCount={checked ? 12 : 0}
            totalCount={100}
            bulkActions={[
              { label: 'Подтвердить', icon: CheckSVG, onClick: () => undefined },
              { label: 'Отклонить', icon: CrossSVG, onClick: () => undefined },
            ]}
          />
        </AdaptiveProvider>
      </MobilePreview>
    </div>
  );
}
```

### Закреплённые кнопки — `pinnedAfter`

На mobile элементы слота `after` переносятся пунктами в меню «⋯». Кнопки, которые должны оставаться в строке панели на любой раскладке, передаются в `pinnedAfter`:

- принимает то же, что `after`: один элемент, фрагмент или массив;
- рендерится в строке панели перед `after`;
- ширину панели тулбар не проверяет — каждая закреплённая кнопка сужает поле поиска на mobile.

### Закреплённые кнопки на mobile

«Скачать» и «Настройки» из pinnedAfter остаются в строке, кнопка из after уходит в «⋯»

```tsx
import { AdaptiveProvider, LAYOUT_TYPE } from '@ds/adaptive';
import { Button } from '@ds/button';
import { DownloadSVG, PlaceholderSVG, SettingsSVG } from '@ds/icons/interface/system';
import { Toolbar } from '@ds/toolbar';
import { useState } from 'react';

import { MobilePreview } from '../MobilePreview';

export function PinnedAfter() {
  const [search, setSearch] = useState('');

  return (
    <MobilePreview>
      <AdaptiveProvider layoutType={LAYOUT_TYPE.Mobile}>
        <Toolbar
          search={{ value: search, onChange: setSearch, placeholder: 'Поиск' }}
          moreActions={[{ content: { label: 'Экспорт' }, onClick: () => undefined }]}
          pinnedAfter={[
            <Button
              key='download'
              view='function'
              size='m'
              icon={<DownloadSVG />}
              aria-label='Скачать'
              onClick={() => undefined}
            />,
            <Button
              key='settings'
              view='function'
              size='m'
              icon={<SettingsSVG />}
              aria-label='Настройки'
              onClick={() => undefined}
            />,
          ]}
          after={
            <Button
              view='function'
              size='m'
              icon={<PlaceholderSVG />}
              label='Дополнительно'
              onClick={() => undefined}
            />
          }
        />
      </AdaptiveProvider>
    </MobilePreview>
  );
}
```

### Как форсировать платформу

Форс — только контекстом, не пропом:

- Поддерево — вложенный провайдер:
  ```tsx
  import { AdaptiveProvider } from '@ds/adaptive'

  <AdaptiveProvider layoutType='mobile'>
    <Toolbar search={search} onRefresh={refresh} moreActions={actions} />
  </AdaptiveProvider>
  ```
- Отдельный компонент — `withLayoutType` (module-scope, сахар над провайдером):
  ```tsx
  import { withLayoutType } from '@ds/adaptive'
  import { Toolbar } from '@ds/toolbar'

  const MobileToolbar = withLayoutType(Toolbar, 'mobile')
  ```

Подробнее о модели адаптивности — [Адаптивность — паттерн](/patterns/adaptive).

## Хранилища состояния

`persist.storages` задаёт хранилища общего объекта: фильтров, поиска, пагинации и сортировки.
Для сохранения и восстановления необходимы одновременно `id` и `filterQueryKey`, даже если URL отключён.

```tsx
persist={{
  id: 'orders',
  filterQueryKey: 'ordersState',
  storages: ['queryParams', 'sessionStorage'],
}}
```

| Значение `storages` | Результат |
| --- | --- |
| Не задано | URL и localStorage — прежнее поведение |
| `['queryParams']` | Только URL |
| `['localStorage']` | Только localStorage |
| `['sessionStorage']` | Только sessionStorage |
| `['queryParams', 'sessionStorage']` | URL и sessionStorage |
| `[]` | Сохранение и восстановление отключены |

При восстановлении используется первый валидный объект целиком: URL → sessionStorage → localStorage.
Отключённые источники не читаются и не изменяются. Порядок списка не влияет на приоритет, повторы игнорируются.
Если данных нет или они невалидны, сохраняется исходное состояние компонента.

localStorage и sessionStorage используют ключ `${id}_filter` и JSON.
Пользовательские `parser` и `serializer` применяются только к URL, ключ которого задаёт `filterQueryKey`.
Ошибка одного источника не препятствует работе остальных.
Сброс фильтров или поиска записывает обновлённое состояние; старые и отключённые хранилища не очищаются.

Конфигурация задаётся при монтировании. Переключение хранилищ после монтирования не поддерживается.
