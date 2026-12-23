# Table

`@ds/table` — Таблица данных: клиентская Table, серверная ServerTable и preset-обёртки с упрощённым API.

Пакет `@ds/table` предоставляет таблицы поверх `@tanstack/react-table`: полнофункциональные `Table` / `ServerTable` и preset-обёртки с упрощённым API.

## Установка

```bash
pnpm add @ds/table
```

```ts
import { Table, ServerTable, SimpleTable, defineColumns } from '@ds/table';
```

## Смотри также

- **Pagination** — отдельный компонент пагинации.
- **InfoBlock** — основа пустых состояний таблицы.
- **Card** — самостоятельные карточки вне таблицы.
## Архитектура пакета

```mermaid
flowchart TB
  subgraph public [Публичный API]
    direction LR
    defineColumns[defineColumns]
    statusColumn[statusColumn]
    actionsColumn[actionsColumn]
  end

  subgraph hooks [Хуки]
    useSimple[useSimpleTableProps]
    useTree[useTreeTableProps]
    useInfinite[useInfiniteTableProps]
    useEntities[useEntitiesTableProps]
  end

  subgraph presets [Preset-компоненты]
    SimpleTable
    EntitiesTable
    TreeTable
    InfiniteTable
  end

  subgraph core [Core]
    direction LR
    Table
    ServerTable
  end

  public -.->|columnDefinitions| Table
  useSimple --> SimpleTable
  useTree --> TreeTable
  useInfinite --> InfiniteTable
  useEntities --> EntitiesTable
  SimpleTable --> Table
  EntitiesTable --> ServerTable
  TreeTable --> Table
  InfiniteTable --> Table
  ServerTable --> Table
```

`defineColumns`, `statusColumn` и `actionsColumn` — публичные утилиты: ими собирают `columnDefinitions` для **`Table`** напрямую. Preset-ы дают тот же результат через упрощённые пропсы.

`ServerTable` — обёртка над `Table` для серверной пагинации, сортировки и фильтрации.

## Какой сценарий выбрать

### Компоненты

| Сценарий                                         

### Утилиты

| Сценарий                | Утилита                                             |
| ----------------------- | --------------------------------------------------- |
| Декларативные колонки   | **`defineColumns`** |
| Колонка статуса         | `statusColumn`                                      |
| Колонка действий строки | `actionsColumn`                                     |

Каждый preset доступен в двух формах: **компонент** (`<SimpleTable />`) и **хук** (`useSimpleTableProps()` + `<Table />`).

Карточный режим (`headlineKey`, `defaultView`, `view`) — сквозная опция всех preset-ов, не отдельный компонент.

## Table

Клиентская таблица данных: сортировка, поиск, выбор строк, пагинация, дерево, настройка колонок, режим карточек.

Клиентская таблица поверх `@tanstack/react-table`: данные передаются целиком, сортировка, поиск и пагинация выполняются локально. Служебные колонки — статус, выбор строки, действия, дерево — собираются готовыми фабриками.

Для типовых сценариев есть preset-обёртки с упрощённым API — см. **обзор пакета** и **`defineColumns`**. Для постраничных данных с бэкенда — **`ServerTable`**.

### Когда использовать

- Структурированные данные с одинаковым набором полей у каждой записи.
- Операции над строками: выбор, массовые действия, контекстные действия строки.
- Сравнение записей по колонкам: сортировка, фильтры, настройка видимости колонок.

Когда **не** нужен:

- Данные приходят с бэкенда постранично:
  - используйте **`ServerTable`**.
- Простой справочник без поиска и фильтров:
  - **`SimpleTable`** вместо ручной сборки `columnDefinitions`.
- Простой список без колонок и сортировки:
  - используйте список или карточки.

Рекомендации:

- ✅ Задавать `getRowId` по стабильному идентификатору данных при включённом выборе строк.
- ❌ Полагаться на индекс строки — при сортировке и фильтрации выбор переходит на другие записи.

- ✅ Для постраничных данных с бэкенда использовать **`ServerTable`** с `onChangePage`.
- ❌ Собирать `manualPagination` поверх `Table` вручную — это уже реализовано в `ServerTable`.

- ✅ Служебные колонки создавать фабриками `getStatusColumnDef` / `getRowActionsColumnDef` / `getTreeColumnDef`.
- ❌ Собирать закреплённую колонку статуса вручную — фабрика задаёт ширину, закрепление и отступы по дизайну.

- ✅ В режиме карточек передавать `headlineId` — id колонки, чей рендер становится заголовком карточки.
- ❌ Включать `view='cards'` без `headlineId` — карточки останутся без заголовка.

- ✅ Задавать уникальный `savedState.id` для каждой таблицы приложения.
- ❌ Использовать один id на несколько таблиц — сохранённые состояния перетирают друг друга в localStorage.

### Анатомия

#### View (default `table`, на mobile — `cards`)

Режим отображения данных (ось `VIEW`):

- `table` — классическая сетка со строками и колонками.
- `cards` — карточки с внешним бордером; заголовок карточки берётся из колонки `headlineId`, при множественном выборе на карточке отображается бэйдж выбора, при одиночном — radio; действия строки доступны на карточке.

Начальный вид зависит от раскладки (адаптивный дефолт): `table` на desktop, `cards` на mobile. Явные `defaultView` / `view` перекрывают его.

Управление режимом:

- `defaultView` — начальный режим для uncontrolled-сценария.
- `view` + `onViewChange` — управляемый режим.
- `showDataView` (default `false`) — показывать ли переключатель вида (сегмент-контрол в тулбаре). Управляет только видимостью тоггла; сам вид задаётся `view` / `defaultView`.

Три режима:

- **Только таблица / только карточки** (дефолт — тоггла нет) — вид задаётся `defaultView` (или адаптивным дефолтом: desktop `table`, mobile `cards`).
- **С переключателем** — `showDataView`; пользователь сам переключает table/cards, стартовый вид — `defaultView` / адаптивный дефолт.

Для «только таблицы» на mobile учтите адаптивный дефолт (`cards`): нужен `layoutPresets={{ mobile: { defaultView: 'table' } }}`.

Поведение в режиме карточек:

- `onRowClick` работает в обоих режимах — и в сетке, и на карточках.
- `suppressHeader` скрывает подписи-заголовки полей карточки.
- `getRowBackgroundColor` не применяется — карточки не тонируются.

#### Колонки (`columnDefinitions`)

`ColumnDefinition` — надстройка над `ColumnDef` из `@tanstack/react-table`:

- `header` — заголовок колонки (ReactNode или функция от контекста).
- `align` / `headerAlign` — выравнивание контента ячейки и заголовка (ось `COLUMN_ALIGN`: `left` / `right`).
- `size` — ширина колонки; меняется перетаскиванием за хэндл на границе заголовков.
- `pinned` — закрепление колонки (ось `COLUMN_PIN_POSITION`: `left` / `right`); закреплённая колонка обязана иметь `id` и `size`.
- `cellClassName` / `headerClassName` — CSS-классы ячеек тела и шапки.
- `noBodyCellPadding` / `noHeaderCellPadding` — отключение паддингов ячейки.
- `meta.skipOnExport` — пропуск колонки при экспорте.

#### Служебные колонки

Предопределённые колонки (идентификаторы — в `DefaultColumns`) создаются фабриками:

- `getStatusColumnDef` — закреплённая колонка статуса, рисуется компонентом **`Status`** из `@ds/status` (точка-индикатор + подпись): `mapStatusToAppearance` переводит значение поля в appearance, `renderDescription` задаёт текст подписи. Без `renderDescription` отрисовывается только точка-индикатор.
- `getSelectionCellColumnDef` — колонка с чекбоксом или radio выбора строки. В мультивыборе мастер-чекбокс «выбрать всё» рендерится в строке заголовков таблицы.
- `getRowActionsColumnDef` — колонка с кнопкой действий строки; пункты выпадающего списка собирает `actionsGenerator` по данным строки.
- `getTreeColumnDef` — колонка с chevron раскрытия дерева (передаётся в `expanding.expandingColumnDefinition`).

Значения `STATUS_APPEARANCE` для статус-колонки:

- `neutral` — нейтральный статус. `primary` — синий акцент (у `@ds/status` нет appearance `primary`, маппится на `blue`).
- `red` — ошибка, блокировка.
- `orange` / `yellow` — предупреждение.
- `green` — успешное состояние.
- `blue` / `violet` / `pink` — информационные и категорийные статусы.
- `loading` — спиннер вместо цветового индикатора.

Готовая ячейка `CopyCell` отображает значение с кнопкой копирования.

#### Сортировка (`sorting`)

- `initialState` — начальное состояние для uncontrolled-сценария.
- `state` + `onChange` — управляемый режим.

Функция сравнения задаётся на колонке через `sortingFn` (ось `SORT_FN`):

- `alphanumeric` — строки и числа.
- `datetime` — даты.

Для серверной сортировки — `manualSorting`: таблица не сортирует данные сама, только отдаёт состояние через `onChange`.

#### Выбор строк (`rowSelection`)

Передайте `getRowId` со стабильным ID записи и включите `rowSelection.enable`. Для одиночного выбора таблица показывает радиокнопки. Чтобы выбрать несколько строк, задайте `multiRow: true`. В таблице общий чекбокс находится в заголовке, в карточках — на панели массовых действий.

`toolbarCheckBoxMode` определяет, какие строки учитывают счётчик, общий чекбокс и массовые действия.

- `pageRows` по умолчанию учитывает текущую страницу. Если выбрать две строки на первой странице и перейти на вторую с пятью строками, счётчик покажет «0 из 5». При возврате на первую страницу обе отметки сохранятся.
- `allRows` учитывает все результаты поиска и фильтрации в `data`, включая другие страницы. При `manualPagination={true}` таблице доступен только переданный массив. Для выбора на нескольких серверных страницах храните отметки в сервисе и передавайте их в **ServerTable**.

Вместо `true` в `enable` можно передать функцию проверки строки. Закреплённые строки доступны при `enableSelectPinned={true}`. Недоступные строки исключаются из счётчика, выбора с Shift и массовых действий. `appearance` определяет, как их показать. Значение `disabled` блокирует строку, `hide-toggler` скрывает переключатель.

Общий чекбокс выбирает все доступные строки в текущей области, даже если часть уже отмечена. Повторное нажатие снимает выбор. Когда доступных строк нет, чекбокс заблокирован. Счётчик остаётся видимым при нулевом выборе, кнопки действий появляются после выбора.

Задайте `initialState` для начального выбора или управляйте им через `state` и `onChange`. Обработчик `rowSelection.onChange` получает полную карту отметок. Сортировка, смена страницы и её размера сохраняют выбор. Локальный поиск и фильтры временно исключают скрытые записи из счётчика и действий без вызова `onChange`.

Обработчик `bulkActions[].onClick(selectionState, resetRowSelection)` получает только выбранные ID из области счётчика. Вызов `resetRowSelection()` снимает отметки в этой области. Если действие раньше использовало выбор со всех страниц, проверьте его обработчик при обновлении. Для полного сброса служит обновление таблицы через `onRefresh`.

#### Поиск и фильтры

- `search` — глобальный поиск: `initialState` / `state` + `onChange`, `placeholder`, `loading`.
- `enableFuzzySearch` — нечёткий поиск вместо точного совпадения подстроки.
- `columnFilters` — строка фильтров-чипов над таблицей (`FilterRow`; `initialOpen` раскрывает её сразу).
- `dataFiltered` — флаг «данные отфильтрованы снаружи»: при пустых данных показывается `noResultsState`.
- `manualFiltering` — фильтрация на сервере: таблица не фильтрует данные сама.

#### Пагинация (default `pageSize` 10)

- `pageSize` — число строк на страницу.
- `pagination` — `state` + `onChange` (управляемый режим), `options` (варианты числа строк на страницу), `optionsLabel`, `optionsRender`.
- `suppressPagination` — отключение пагинации.
- `autoResetPageIndex` — сброс на первую страницу при изменении данных, фильтров или сортировки.
- `pageCount` — количество страниц при внешнем управлении.
- `infiniteLoading` — режим «бесконечной» загрузки; взаимоисключающая ветка типа: вместе с ним пропы `pagination` / `suppressPagination` / `toolbarCheckBoxMode` недоступны.

#### Дерево (`expanding`)

- `getSubRows` — функция получения дочерних строк элемента.
- `expandingColumnDefinition` — определение колонки с chevron (создаётся `getTreeColumnDef`).
- `state` + `onChange` — управляемый `ExpandedState`; без них раскрытие живёт во внутреннем состоянии.

#### Настройка колонок (`columnsSettings`)

- `enableDrag` — переупорядочивание колонок: перетаскивание заголовков в таблице и строк в меню настроек (через `onItemsReorder` у `@ds/list`). Оба канала пишут в один и тот же `columnOrder`.
- `enableSettingsMenu` — меню видимости колонок в тулбаре.

Поведение колонки в меню задаётся на самой колонке через `columnSettings.mode` (ось `COLUMN_SETTINGS_MODE`), режим по умолчанию — `defaultVisible`:

- `locked` — колонка есть в меню, но строка disabled (всегда видима, свитч нельзя выключить).
- `defaultVisible` — в меню, по умолчанию включена. Так ведёт себя колонка без `columnSettings.mode`.
- `defaultHidden` — в меню, по умолчанию выключена.

`columnSettings.label` — название колонки в меню настроек; без него берётся `header`. Служебные колонки (`selection` / `rowActions` / `status`) видимостью не управляются: первые две в меню не показываются, `status` — disabled.

`savedState` сохраняет состояние таблицы в localStorage и query-параметрах: `id` обязан быть уникальным в рамках приложения; `resize` / `columnSettings` включают сохранение ширин и видимости колонок; `serializer` / `parser` / `filterQueryKey` настраивают сериализацию фильтров.

#### Цвет строки

`getRowBackgroundColor(data)` возвращает цвет фона строки по её данным (ось `TABLE_ROW_COLOR`) или `undefined`:

- `red` / `orange` / `yellow` — ошибка и предупреждения.
- `green` — успешное состояние.
- `blue` / `violet` / `pink` — категорийная подсветка.
- `neutral` — нейтральное выделение.

Работает только в `view='table'` — карточки не тонируются.

#### Пустые состояния и загрузка

- `noDataState` — экран при отсутствии данных.
- `noResultsState` — экран при пустом результате поиска или фильтров.
- `errorDataState` — экран при ошибке запроса.
- Все три — `EmptyStateProps` поверх `InfoBlock`.
- `loading` — skeleton-строки на время загрузки.
- Флаги `dataFiltered` / `dataError` определяют, какой из экранов показывается при пустых данных.

#### Тулбар

- `suppressToolbar` — скрыть тулбар целиком.
- `suppressSearch` — скрыть строку поиска.
- `suppressHeader` — скрыть шапку таблицы; в режиме карточек — подписи полей карточки.
- `moreActions` — пункты выпадающего списка кнопки дополнительных действий.
- `toolbarAfter` — дополнительный слот после строки поиска.
- `onRefresh` — кнопка обновления данных.
- `outline` — внешний бордер вокруг тулбара и таблицы.
- `fullWidth` — растягивание на ширину контейнера (`true` по умолчанию). При `false` на desktop ширина таблицы определяется суммой колонок; на mobile всегда `true` (`TABLE_LAYOUT_PRESETS`). Лучше всего работает, когда у всех колонок задан `size`. Если нужна fluid-колонка на остаток ширины — оставьте `fullWidth={true}` и не задавайте `size` хотя бы одной колонке.

#### Экспорт данных

`exportSettings` добавляет в тулбар команды для переданных форматов. По умолчанию экспортируются строки текущей страницы с учётом поиска, фильтров и сортировки. При `filterData: false` выгружается весь массив, переданный таблице. Для `ServerTable` этот массив соответствует загруженным данным.

```tsx
import { Table } from '@ds/table';
import { exportToCSV, exportToXLSX } from '@ds/table/export';

<Table
  data={data}
  columnDefinitions={columnDefinitions}
  exportSettings={{
    fileName: 'report',
    exportToCSV,
    exportToXLSX,
    items: [{ label: 'Экспорт в JSON', onClick: ({ data, fileName }) => saveJson(data, fileName) }],
  }}
/>;
```

В `exportSettings.items` передайте свои команды вместо встроенных форматов или в дополнение к ним. Обработчик получает `data`, `columnDefinitions` и `fileName`. В примере `saveJson` — функция приложения. На мобильных устройствах команды доступны в общем меню действий. Если задан `onExport`, кнопка вызывает его сразу, без меню.

Обе утилиты читают вложенные поля по `accessorKey`, например `profile.user.name`. Если у колонки есть `accessorFn`, утилиты используют её результат. Функция получает строку и её индекс в экспортируемом массиве.

Чтобы Excel не вычислял формулы из текстовых данных, `exportToCSV` добавляет табуляцию перед потенциально опасными строками, включая заголовки. Табуляция сохраняется в файле и в возвращаемой строке CSV. Числа, включая отрицательные, остаются без изменений.

`meta.skipOnExport` исключает колонку из файла. Обе утилиты можно вызвать отдельно от таблицы. `exportToCSV` возвращает строку CSV, а `exportToXLSX` возвращает `Promise<void>`. При миграции с Snack v1 код, использовавший возвращаемый объект `Worksheet`, потребуется адаптировать.

### Примеры использования

{/* client:only='react': SSR демо невозможен — @ds/list использует в dist directory-imports, которые Node-ESM не резолвит (тот же паттерн, что в @ds/chips). */}

#### Базовая таблица

Колонки с выравниванием и форматированием, `outline`, пагинация с выбором числа строк.

```tsx
import { ColumnDefinition, Table } from '@ds/table';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  balance: number;
};

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', role: 'Owner', balance: 12990 },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', role: 'Admin', balance: 8450 },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', role: 'Editor', balance: 4300 },
  { id: 'u-4', name: 'Глеб Кузнецов', email: 'gleb.kuznetsov@example.com', role: 'Viewer', balance: 0 },
  { id: 'u-5', name: 'Дарья Орлова', email: 'darya.orlova@example.com', role: 'Editor', balance: 990 },
  { id: 'u-6', name: 'Егор Морозов', email: 'egor.morozov@example.com', role: 'Admin', balance: 15600 },
  { id: 'u-7', name: 'Жанна Волкова', email: 'zhanna.volkova@example.com', role: 'Viewer', balance: 2100 },
  { id: 'u-8', name: 'Захар Соколов', email: 'zakhar.sokolov@example.com', role: 'Editor', balance: 7800 },
];

const balanceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

const columns: ColumnDefinition<User>[] = [
  { accessorKey: 'name', header: 'Имя', enableSorting: true, size: 200 },
  { accessorKey: 'email', header: 'Email', size: 240 },
  { accessorKey: 'role', header: 'Роль', enableSorting: true, size: 140 },
  {
    accessorKey: 'balance',
    header: 'Баланс',
    align: 'right',
    headerAlign: 'right',
    enableSorting: true,
    size: 140,
    cell: ctx => balanceFormatter.format(Number(ctx.getValue() ?? 0)),
  },
];

export function Basic() {
  return <Table data={USERS} columnDefinitions={columns} pageSize={5} pagination={{ options: [5, 10] }} outline />;
}
```

#### Управляемая сортировка

`sorting.state` + `onChange`, начальная сортировка по убыванию суммы.

```tsx
import { ColumnDefinition, SortingState, Table } from '@ds/table';
import { useState } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  amount: number;
};

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', role: 'Owner', amount: 12990 },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', role: 'Admin', amount: 8450 },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', role: 'Editor', amount: 4300 },
  { id: 'u-4', name: 'Глеб Кузнецов', email: 'gleb.kuznetsov@example.com', role: 'Viewer', amount: 0 },
  { id: 'u-5', name: 'Дарья Орлова', email: 'darya.orlova@example.com', role: 'Editor', amount: 990 },
  { id: 'u-6', name: 'Егор Морозов', email: 'egor.morozov@example.com', role: 'Admin', amount: 15600 },
];

const columns: ColumnDefinition<User>[] = [
  { accessorKey: 'name', header: 'Имя', enableSorting: true, size: 200 },
  { accessorKey: 'email', header: 'Email', enableSorting: true, size: 260 },
  { accessorKey: 'role', header: 'Роль', enableSorting: true, size: 140 },
  { accessorKey: 'amount', header: 'Баланс', align: 'right', headerAlign: 'right', enableSorting: true, size: 140 },
];

export function Sorting() {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'amount', desc: true }]);

  return (
    <Table
      data={USERS}
      columnDefinitions={columns}
      sorting={{ state: sorting, onChange: setSorting }}
      suppressPagination
      outline
    />
  );
}
```

#### Статус-колонка и цвет строки

`getStatusColumnDef` с подписью в тултипе и подкраска строк через `getRowBackgroundColor`.

```tsx
import {
  ColumnDefinition,
  getStatusColumnDef,
  MapStatusToAppearanceFnType,
  STATUS_APPEARANCE,
  Table,
  TABLE_ROW_COLOR,
} from '@ds/table';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
};

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', role: 'Owner', status: 'active' },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', role: 'Admin', status: 'pending' },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', role: 'Editor', status: 'blocked' },
  { id: 'u-4', name: 'Глеб Кузнецов', email: 'gleb.kuznetsov@example.com', role: 'Viewer', status: 'invited' },
  { id: 'u-5', name: 'Дарья Орлова', email: 'darya.orlova@example.com', role: 'Editor', status: 'active' },
  { id: 'u-6', name: 'Егор Морозов', email: 'egor.morozov@example.com', role: 'Admin', status: 'blocked' },
];

const STATUS_LABELS: Record<string, string> = {
  active: 'Активен',
  pending: 'Ожидание',
  blocked: 'Заблокирован',
  invited: 'Приглашён',
};

const mapStatusToAppearance: MapStatusToAppearanceFnType = value => {
  switch (value) {
    case 'active':
      return STATUS_APPEARANCE.Green;
    case 'pending':
      return STATUS_APPEARANCE.Yellow;
    case 'blocked':
      return STATUS_APPEARANCE.Red;
    case 'invited':
      return STATUS_APPEARANCE.Blue;
    default:
      return STATUS_APPEARANCE.Neutral;
  }
};

const columns: ColumnDefinition<User>[] = [
  getStatusColumnDef<User>({
    accessorKey: 'status',
    mapStatusToAppearance,
    renderDescription: value => STATUS_LABELS[value] ?? value,
    header: 'Статус',
    size: 160,
  }),
  { accessorKey: 'name', header: 'Имя', size: 200 },
  { accessorKey: 'email', header: 'Email', size: 260 },
  { accessorKey: 'role', header: 'Роль', size: 140 },
];

export function StatusColumn() {
  return (
    <Table
      data={USERS}
      columnDefinitions={columns}
      getRowBackgroundColor={user => (user.status === 'blocked' ? TABLE_ROW_COLOR.Red : undefined)}
      suppressPagination
      outline
    />
  );
}
```

#### Выбор строк и массовые действия

Множественный выбор, bulk-бар с действием удаления и `resetRowSelection`.

```tsx
import { TrashSVG } from '@ds/icons/interface/system';
import { ColumnDefinition, RowSelectionState, Table } from '@ds/table';
import { useState } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

const INITIAL_USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', role: 'Owner' },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', role: 'Admin' },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', role: 'Editor' },
  { id: 'u-4', name: 'Глеб Кузнецов', email: 'gleb.kuznetsov@example.com', role: 'Viewer' },
  { id: 'u-5', name: 'Дарья Орлова', email: 'darya.orlova@example.com', role: 'Editor' },
  { id: 'u-6', name: 'Егор Морозов', email: 'egor.morozov@example.com', role: 'Admin' },
];

const columns: ColumnDefinition<User>[] = [
  { accessorKey: 'name', header: 'Имя', size: 200 },
  { accessorKey: 'email', header: 'Email', size: 260 },
  { accessorKey: 'role', header: 'Роль', size: 140 },
];

export function Selection() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [selection, setSelection] = useState<RowSelectionState>({ 'u-2': true });

  return (
    <Table
      data={users}
      columnDefinitions={columns}
      getRowId={user => user.id}
      rowSelection={{ enable: true, multiRow: true, state: selection, onChange: setSelection }}
      bulkActions={[
        {
          label: 'Удалить выбранные',
          icon: TrashSVG,
          onClick: (selectionState, resetRowSelection) => {
            setUsers(prev => prev.filter(user => !selectionState[user.id]));
            resetRowSelection();
          },
        },
      ]}
      suppressPagination
      outline
    />
  );
}
```

#### Действия строки

`getRowActionsColumnDef` с выпадающим списком: пункты меняют данные строки.

```tsx
import { ColumnDefinition, getRowActionsColumnDef, Table } from '@ds/table';
import { useMemo, useState } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'blocked';
};

const INITIAL_USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', status: 'active' },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', status: 'active' },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', status: 'blocked' },
  { id: 'u-4', name: 'Глеб Кузнецов', email: 'gleb.kuznetsov@example.com', status: 'active' },
  { id: 'u-5', name: 'Дарья Орлова', email: 'darya.orlova@example.com', status: 'blocked' },
];

export function RowActions() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);

  const columns = useMemo<ColumnDefinition<User>[]>(
    () => [
      { accessorKey: 'name', header: 'Имя', size: 200 },
      { accessorKey: 'email', header: 'Email', size: 260 },
      {
        accessorKey: 'status',
        header: 'Статус',
        size: 160,
        cell: ctx => (ctx.getValue() === 'blocked' ? 'Заблокирован' : 'Активен'),
      },
      getRowActionsColumnDef<User>({
        pinned: true,
        actionsGenerator: cell => {
          const user = cell.row.original;

          return [
            {
              content: { label: user.status === 'blocked' ? 'Активировать' : 'Заблокировать' },
              onClick: () =>
                setUsers(prev =>
                  prev.map(item =>
                    item.id === user.id ? { ...item, status: item.status === 'blocked' ? 'active' : 'blocked' } : item,
                  ),
                ),
            },
            {
              content: { label: 'Удалить' },
              onClick: () => setUsers(prev => prev.filter(item => item.id !== user.id)),
            },
          ];
        },
      }),
    ],
    [],
  );

  return <Table data={users} columnDefinitions={columns} getRowId={user => user.id} suppressPagination outline />;
}
```

#### Дерево

Иерархические данные через `expanding.getSubRows` + `getTreeColumnDef`.

```tsx
import { ColumnDefinition, Table } from '@ds/table';

type OrgNode = {
  id: string;
  name: string;
  type: string;
  email: string;
  subRows?: OrgNode[];
};

const ORG_TREE: OrgNode[] = [
  {
    id: 'org-cloud',
    name: 'Cloud Platform',
    type: 'Организация',
    email: 'platform@example.com',
    subRows: [
      {
        id: 'team-compute',
        name: 'Compute',
        type: 'Команда',
        email: 'compute@example.com',
        subRows: [
          { id: 'p-1', name: 'Анна Иванова', type: 'Owner', email: 'anna.ivanova@example.com' },
          { id: 'p-2', name: 'Борис Петров', type: 'Admin', email: 'boris.petrov@example.com' },
        ],
      },
      {
        id: 'team-storage',
        name: 'Storage',
        type: 'Команда',
        email: 'storage@example.com',
        subRows: [{ id: 'p-3', name: 'Вера Сидорова', type: 'Editor', email: 'vera.sidorova@example.com' }],
      },
    ],
  },
  {
    id: 'org-data',
    name: 'Data Platform',
    type: 'Организация',
    email: 'data@example.com',
    subRows: [{ id: 'p-4', name: 'Егор Морозов', type: 'Admin', email: 'egor.morozov@example.com' }],
  },
];

// `name` рендерится tree-колонкой (`expandingColumnDefinition`), поэтому
// в обычных колонках его нет — иначе значение продублируется.
const columns: ColumnDefinition<OrgNode>[] = [
  { accessorKey: 'type', header: 'Тип', size: 160 },
  { accessorKey: 'email', header: 'Email', size: 260 },
];

export function Tree() {
  return (
    <Table
      data={ORG_TREE}
      columnDefinitions={columns}
      getRowId={node => node.id}
      expanding={{
        getSubRows: node => node.subRows,
        expandingColumnDefinition: { accessorKey: 'name', header: 'Подразделение' },
      }}
      suppressPagination
      outline
    />
  );
}
```

#### Настройка колонок

Перетаскивание заголовков и строк в меню настроек (`enableDrag`) плюс видимость колонок (`enableSettingsMenu`).

```tsx
import { COLUMN_SETTINGS_MODE, ColumnDefinition, Table } from '@ds/table';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', role: 'Owner', createdAt: '12.01.2026' },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', role: 'Admin', createdAt: '03.02.2026' },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', role: 'Editor', createdAt: '18.03.2026' },
  { id: 'u-4', name: 'Глеб Кузнецов', email: 'gleb.kuznetsov@example.com', role: 'Viewer', createdAt: '27.04.2026' },
  { id: 'u-5', name: 'Дарья Орлова', email: 'darya.orlova@example.com', role: 'Editor', createdAt: '09.05.2026' },
];

const columns: ColumnDefinition<User>[] = [
  // `mode: Hidden` — колонка не показывается в меню настроек и видна всегда.
  {
    accessorKey: 'name',
    header: 'Имя',
    size: 200,
    columnSettings: { label: 'Имя', mode: COLUMN_SETTINGS_MODE.Locked },
  },
  { accessorKey: 'email', header: 'Email', size: 240, columnSettings: { label: 'Email' } },
  { accessorKey: 'role', header: 'Роль', size: 140, columnSettings: { label: 'Роль' } },
  // `mode: DefaultFalse` — колонка скрыта по умолчанию, включается из меню настроек.
  {
    accessorKey: 'createdAt',
    header: 'Создан',
    size: 160,
    columnSettings: { label: 'Дата создания', mode: COLUMN_SETTINGS_MODE.DefaultHidden },
  },
];

export function ColumnSettings() {
  return (
    <Table
      data={USERS}
      columnDefinitions={columns}
      columnsSettings={{ enableDrag: true, enableSettingsMenu: true }}
      suppressPagination
      outline
    />
  );
}
```

#### Режим карточек

`defaultView="cards"` + `showDataView` + `headlineId`; переключатель table/cards в тулбаре.

```tsx
import { ColumnDefinition, Table, VIEW } from '@ds/table';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  balance: number;
};

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', role: 'Owner', balance: 12990 },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', role: 'Admin', balance: 8450 },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', role: 'Editor', balance: 4300 },
  { id: 'u-4', name: 'Глеб Кузнецов', email: 'gleb.kuznetsov@example.com', role: 'Viewer', balance: 0 },
  { id: 'u-5', name: 'Дарья Орлова', email: 'darya.orlova@example.com', role: 'Editor', balance: 990 },
  { id: 'u-6', name: 'Егор Морозов', email: 'egor.morozov@example.com', role: 'Admin', balance: 15600 },
];

const columns: ColumnDefinition<User>[] = [
  { accessorKey: 'name', header: 'Имя', enableSorting: true, size: 200 },
  { accessorKey: 'email', header: 'Email', size: 240 },
  { accessorKey: 'role', header: 'Роль', size: 140 },
  { accessorKey: 'balance', header: 'Баланс', enableSorting: true, size: 140 },
];

export function CardView() {
  return (
    <Table
      data={USERS}
      columnDefinitions={columns}
      // Стартовый вид — карточки; `showDataView` включает переключатель table/cards
      // в тулбаре (по умолчанию его нет). `headlineId` задаёт заголовок карточки.
      defaultView={VIEW.Cards}
      showDataView
      headlineId='name'
      getRowId={user => user.id}
      rowSelection={{ enable: true, multiRow: true }}
      sorting={{ initialState: [{ id: 'name', desc: false }] }}
      outline
    />
  );
}
```

#### Мобильная раскладка

`AdaptiveProvider layoutType="mobile"` + `defaultView="cards"` — список карточек; в table-виде на mobile — сетка строк. По умолчанию `stickyControls.enabled: true`, offsets `0`; отступ под sticky header документации — `layoutPresets.mobile`.

```tsx
import { AdaptiveProvider, LAYOUT_TYPE } from '@ds/adaptive';
import {
  ColumnDefinition,
  getStatusColumnDef,
  MapStatusToAppearanceFnType,
  STATUS_APPEARANCE,
  Table,
  VIEW,
} from '@ds/table';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
};

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna@example.com', role: 'Owner', status: 'active' },
  { id: 'u-2', name: 'Борис Петров', email: 'boris@example.com', role: 'Admin', status: 'pending' },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera@example.com', role: 'Editor', status: 'active' },
];

const mapStatusToAppearance: MapStatusToAppearanceFnType = value =>
  value === 'active' ? STATUS_APPEARANCE.Green : STATUS_APPEARANCE.Orange;

const columns: ColumnDefinition<User>[] = [
  getStatusColumnDef<User>({
    accessorKey: 'status',
    mapStatusToAppearance,
    renderDescription: value => (value === 'active' ? 'Активен' : 'Ожидает'),
    header: 'Статус',
    size: 160,
  }),
  { accessorKey: 'name', header: 'Имя', enableSorting: true },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'role', header: 'Роль' },
];

/** Высота sticky header сайта документации (`apps/docs` → `$docs-header-height`). */
const DOCS_HEADER_HEIGHT = 52;

export function MobileLayout() {
  return (
    <AdaptiveProvider layoutType={LAYOUT_TYPE.Mobile}>
      <div style={{ maxWidth: 375 }}>
        <Table
          data={USERS}
          columnDefinitions={columns}
          defaultView={VIEW.Cards}
          headlineId='name'
          sorting={{}}
          columnsSettings={{ enableSettingsMenu: true }}
          layoutPresets={{
            mobile: {
              stickyControls: { enabled: true, offsetTop: DOCS_HEADER_HEIGHT, offsetBottom: 0 },
            },
          }}
          outline
        />
      </div>
    </AdaptiveProvider>
  );
}
```

#### Ширина таблицы

По умолчанию таблица растягивается на контейнер (`fullWidth`). При `fullWidth={false}` на desktop обводка и сетка сжимаются до суммы фиксированных колонок — удобно в модалках и узких формах. На mobile режим fit-content не применяется.

```tsx
import { ColumnDefinition, Table } from '@ds/table';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  balance: number;
};

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', role: 'Owner', balance: 12990 },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', role: 'Admin', balance: 8450 },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', role: 'Editor', balance: 4300 },
  { id: 'u-4', name: 'Глеб Кузнецов', email: 'gleb.kuznetsov@example.com', role: 'Viewer', balance: 0 },
  { id: 'u-5', name: 'Дарья Орлова', email: 'darya.orlova@example.com', role: 'Editor', balance: 990 },
];

const balanceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

const columns: ColumnDefinition<User>[] = [
  { accessorKey: 'name', header: 'Имя', enableSorting: true, size: 200 },
  { accessorKey: 'email', header: 'Email', size: 240 },
  { accessorKey: 'role', header: 'Роль', enableSorting: true, size: 140 },
  {
    accessorKey: 'balance',
    header: 'Баланс',
    align: 'right',
    headerAlign: 'right',
    enableSorting: true,
    size: 140,
    cell: ctx => balanceFormatter.format(Number(ctx.getValue() ?? 0)),
  },
];

const tableProps = {
  data: USERS,
  columnDefinitions: columns,
  pageSize: 5,
  pagination: { options: [5, 10] },
  outline: true,
  suppressToolbar: true,
};

export function FullWidth() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%', maxWidth: 960 }}>
      <Table {...tableProps} />
      <Table {...tableProps} fullWidth={false} />
    </div>
  );
}
```

### Props

**TableProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `autoResetPageIndex` | `boolean` | `false` | Автоматический сброс пагинации к первой странице при изменении данных/фильтров/сортировки |
| `bulkActions` | `BulkAction` | — | Массовые действия. Во встроенных режимах обработчик получает выбранные строки в области счётчика и функцию снятия выбора в этой области. |
| `cardColumns` | `number` | — | Желаемое число колонок карточного вида (`view='cards'`). <br/> На широком контейнере рисуется ровно столько колонок; при сужении сетка <br/> схлопывается до меньшего числа (порог — `cardMinWidth`). Без пропа число <br/> колонок определяется только шириной контейнера и `cardMinWidth` (auto-fill). |
| `cardMinWidth` | `number` | `320` | Минимальная ширина карточки в `view='cards'`, px. Порог, ниже которого <br/> колонки схлопываются. Карточка ужимается до ширины контейнера, если он уже. |
| `className` | `string` | — | CSS-класс |
| `columnDefinitions` | `ColumnDefinition` \| `Except` | — | Определение внешнего вида и функционала колонок |
| `columnFilters` | `FilterRow` | — | Фильтры |
| `columnVirtualizerInstanceRef` | `ColumnVirtualizer` | — | Ref на инстанс column-virtualizer'а для управления прокруткой снаружи |
| `columnVirtualizerOptions` | `Partial<VirtualizerOptions<HTMLElement, Element>>` | — | Дополнительные параметры column-virtualizer'а (`@tanstack/react-virtual`). <br/> Переопределяют дефолты (overscan=3). |
| `columnsSettings` | `{ enableDrag?: boolean; enableSettingsMenu?: boolean; } \| undefined` | — | Настройки колонок: `enableDrag` — переупорядочивание (заголовки таблицы и строки в меню настроек); <br/> `enableSettingsMenu` — меню показа колонок. |
| `copyPinnedRows` | `boolean` | `false` | Параметр отвечает за сохранение закрепленных строк в теле таблицы |
| `data` | `TData[]` | — | Данные для отрисовки |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `dataError` | `boolean` | — | Флаг, показывающий что произошла ошибка запроса при пустых данных |
| `dataFiltered` | `boolean` | — | Флаг, показывающий что данные были отфильтрованы при пустых данных |
| `defaultView` | `"cards"` \| `"table"` | `'table' (на mobile — `cards`)` | Начальный режим отображения (uncontrolled). <br/> Если не задан — дефолт по раскладке: `table` на desktop, `cards` на mobile (`TABLE_LAYOUT_PRESETS`). |
| `enableColumnVirtualization` | `boolean` | `false` | Включает виртуализацию колонок (windowing по горизонтали). <br/> Рекомендуется при > 30 видимых колонок. Несовместимо с `view='cards'`. <br/> Pinned-колонки (left/right) всегда отрисовываются вне зависимости от настройки. |
| `enableFuzzySearch` | `boolean` | — | Включить нечеткий поиск |
| `enableRowVirtualization` | `boolean` | `false` | Включает виртуализацию строк (windowing по вертикали). <br/> Рекомендуется при > 200 строк. Несовместимо с `view='cards'` — при картах игнорируется. <br/> 🔴 Требует `size` у колонок: виртуализованные строки позиционируются абсолютно и не участвуют в <br/> расчёте внутренней ширины, поэтому колонка без `size` делит ширину контейнера поровну с <br/> остальными вместо растягивания по содержимому. |
| `enableSelectPinned` | `boolean` | `false` | Параметр отвечает за чекбокс выбора закрепленных строк |
| `errorDataState` | `EmptyStateProps` | — | Экран при ошибке запроса |
| `expanding` | `TreeColumnDefinitionProps` | — | Общие настройки раскрывающихся (tree) строк: `getSubRows`, `expandingColumnDefinition`, <br/> `initialState`, `state`, `onChange`. |
| `exportSettings` | `ExportSettings` | — | Форматы экспорта в тулбаре. Обработчик onExport имеет приоритет. |
| `fullWidth` | `boolean` | `true` | Растягивать таблицу на всю ширину контейнера. <br/> При `false` ширина определяется суммой колонок (лучше всего, когда у всех колонок задан `size` / `width`). <br/> Явный проп = desktop-значение; на mobile всегда `true` (`TABLE_LAYOUT_PRESETS`). |
| `getRowBackgroundColor` | `TableRowColor` | — | Функция определения цвета фона строки по её данным. <br/> Работает только в `view='table'` — карточки (`view='cards'`) не тонируются. <br/> @param data данные строки <br/> @returns цвет фона строки или `undefined` |
| `getRowId` | `((originalRow: TData, index: number, parent?: Row<TData>) => string)` | — | Стабильный уникальный ID строки. |
| `hasMore` | `boolean` | — | Есть ли ещё данные для загрузки. Управляет видимостью кнопки / активностью observer-а. |
| `headerRowBackgroundColor` | `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"red"` \| `"violet"` \| `"yellow"` | — | Accent-тон фона строки заголовков колонок (`tableHeadLine`). <br/> Работает только в `view='table'`. |
| `headlineId` | `string` | — | Id колонки, чей рендер используется как заголовок карточки в режиме `view='cards'`. <br/> Имеет смысл только при `view='cards'`. |
| `infiniteLoading` | `boolean` | `false` | Режим работы "бесконечной" загрузки |
| `keepPinnedRows` | `boolean` | `false` | Параметр отвечает за отображение закрепленных строк на всех страницах таблицы |
| `layoutPresets` | `LayoutPresets` \| `TableLayoutDefaults` | — | Override дефолтов адаптива для этого инстанса (`mergePresets` поверх `TABLE_LAYOUT_PRESETS`). <br/> `stickyControls` в пресете tier'а заменяет DS-объект целиком — указывайте все нужные поля. <br/> Escape-hatch: обычно не нужен — DS-пресет применяется автоматически по `AdaptiveProvider`. |
| `loadMoreTrigger` | `"button"` \| `"scroll"` | `scroll` | Механизм подгрузки следующей порции данных. <br/> - `'scroll'` (по умолчанию) — IntersectionObserver на scroll-stub в конце списка. <br/> - `'button'` — кнопка «Показать ещё» под таблицей. |
| `loading` | `boolean` | `false` | Состояние загрузки |
| `manualFiltering` | `boolean` | `false, в ServerTable и EntitiesTable — true` |  |
| `manualPagination` | `boolean` | `false, в ServerTable и EntitiesTable — true` |  |
| `manualSorting` | `boolean` | `false, в ServerTable и EntitiesTable — true` |  |
| `moreActions` | `Action` | — | Элементы выпадающего списка кнопки с действиями |
| `noDataState` | `EmptyStateProps` | — | Экран при отсутствии данных |
| `noResultsState` | `EmptyStateProps` | — | Экран при отсутствии результатов поиска или фильтров |
| `onExport` | `((rows: TData[]) => void)` | — | Обработчик экспорта строк текущей страницы в порядке отображения, включая закреплённые. |
| `onLoadMore` | `(() => void)` | — | Колбэк дозагрузки следующей порции данных. <br/> В режиме `loadMoreTrigger='scroll'` вызывается автоматически при достижении конца списка; <br/> в режиме `loadMoreTrigger='button'` — по нажатию кнопки «Показать ещё». |
| `onRefresh` | `(() => void)` | — | Обновляет данные и очищает встроенный выбор на всех страницах. При внешнем управлении выбором сброс выполняет сервис. |
| `onRowClick` | `RowClickHandler` | — | Колбэк клика по строке |
| `onViewChange` | `((view: View) => void)` | — | Колбэк на смену режима отображения |
| `outline` | `boolean` | `false` | Внешний бордер для тулбара и таблицы |
| `pageCount` | `number` | — | Кол-во страниц (для внешнего управления) |
| `pageSize` | `number` | `10` | Максимальное кол-во строк на страницу |
| `pagination` | `{ state?: PaginationState; options?: number[]; optionsLabel?: string \| undefined; onChange?(state: PaginationState): void; optionsRender?(value: string \| number, idx: number): string \| number; } \| undefined` | — | Параметры пагинации: `state`, `options`, `optionsLabel`, `onChange`, `optionsRender`. |
| `renderCard` | `((context: RenderCardContext<TData>) => ReactNode)` | — | Кастомный рендер карточки в `view='cards'`. Получает контекст с tanstack <br/> `row` / `table` и `defaultRender` (готовый элемент дефолтной карточки — <br/> можно обернуть). Возврат заменяет дефолтную карточку. |
| `rowAutoHeight` | `boolean` | — |  |
| `rowCount` | `number` | — | Общее количество строк при внешнем управлении пагинацией. |
| `rowPinning` | `Pick<RowPinningState, "top">` | `{ top: [] }` | Определение, какие строки должны быть закреплены в таблице |
| `rowSelection` | `RowSelection` | — | Параметры выбора строк: `initialState`, `state`, `enable`, `appearance`, `multiRow`, `onChange`. |
| `rowVirtualizerInstanceRef` | `RowVirtualizer` | — | Ref на инстанс row-virtualizer'а для управления прокруткой снаружи |
| `rowVirtualizerOptions` | `Partial<VirtualizerOptions<HTMLElement, Element>>` | — | Дополнительные параметры row-virtualizer'а (`@tanstack/react-virtual`). <br/> Переопределяют дефолты (overscan=10, estimateSize=40). |
| `savedState` | `ToolbarPersistConfig` | — | Конфиг сохранения фильтров, поиска, пагинации и сортировки в выбранных хранилищах. <br/> По умолчанию URL и localStorage; storages: [] отключает сохранение этого состояния. <br/> Для сохранения необходимы id и filterQueryKey. Изменение storages после монтирования не поддерживается. <br/> `id` должен быть уникальным для разных таблиц в рамках приложения. <br/> Значение `filterQueryKey` записывается в URL с однократным кодированием. |
| `scrollContainerRef` | `RefObject<HTMLElement>` | — | Ссылка на контейнер, который скроллится |
| `scrollRef` | `Ref<HTMLElement>` | — | Ссылка на элемент, обозначающий самый конец прокручиваемого списка |
| `search` | `{ initialState?: string; state?: string; placeholder?: string \| undefined; loading?: boolean \| undefined; onChange?(value: string): void; } \| undefined` | — | Параметры глобального поиска: `initialState`, `state`, `placeholder`, `loading`, `onChange`. |
| `showDataView` | `boolean` | `false` | Показывать переключатель вида (таблица/карточки) в тулбаре. <br/> Управляет только видимостью тоггла; сам вид задаётся `view` / `defaultView`. <br/> По умолчанию тоггла нет — таблица показывает один вид (`defaultView` либо <br/> адаптивный дефолт). Включите `showDataView`, чтобы дать пользователю <br/> переключать table/cards. |
| `sorting` | `{ initialState?: SortingState; state?: SortingState; onChange?(state: SortingState): void; } \| undefined` | — | Параметры отвечают за возможность сортировки: <br/> `initialState` — начальное состояние; `state` — управляемое снаружи; `onChange` — колбэк на изменение. |
| `stickyControls` | `StickyControls` | — | Sticky-хром при скролле страницы: при `enabled: true` тулбар и пагинация липнут к верху/низу <br/> viewport, в table-view заголовок колонок — под тулбаром; тело растёт по контенту. <br/> При `enabled: false` все блоки идут сплошным потоком без sticky. <br/> Дефолты: desktop — `enabled: false` (offsets не применяются); <br/> mobile — `{ enabled: true, offsetTop: 0, offsetBottom: 0 }` (`TABLE_LAYOUT_PRESETS`); <br/> `backgroundPredefined` — `neutralBackground1Level` на всех раскладках. <br/> Явный проп = desktop-значение; mobile-override — `layoutPresets.mobile`. <br/> @example `stickyControls={{ enabled: true, offsetTop: 64 }}` — sticky на desktop, app header 64px. |
| `suppressHeader` | `boolean` | `false` | Отключение хедера таблицы; в режиме `view='cards'` скрывает подписи-заголовки полей карточки |
| `suppressPagination` | `boolean` | `false` | Отключение пагинации |
| `suppressRowHover` | `boolean` | — | Отключает подсветку строк при наведении в табличном виде. |
| `suppressSearch` | `boolean` | `false` | Отключение поиска |
| `suppressToolbar` | `boolean` | `false` | Отключение тулбара |
| `toolbarAfter` | `ReactNode` | — | Дополнительный слот в `Toolbar` после строки поиска |
| `toolbarCheckBoxMode` | `"allRows"` \| `"pageRows"` | `pageRows` | Область выбора и массовых действий. `pageRows` — текущая страница, `allRows` — весь отфильтрованный набор. |
| `view` | `"cards"` \| `"table"` | `'table' (на mobile — `cards`)` | Режим отображения таблицы (controlled). <br/> `table` — классическая сетка; `cards` — карточки (заголовок берётся из колонки `headlineId`). <br/> Переключатель вида в тулбаре включается отдельным пропом `showDataView`. |

##### Related types

**BulkAction**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — |  |
| `icon` | `((props: { className?: string; }, deprecatedLegacyContext?: any) => ReactNode) \| (new (props: { className?: string; }, deprecatedLegacyContext?: any) => Component<any, any>)` | — |  |
| `label` | `string` | — |  |
| `onClick` | `((selectionState: RowSelectionState, resetRowSelection: (defaultState?: boolean) => void) => void) \| undefined` | — |  |
| `tooltip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — |  |

- `ColumnDefinition` = `NormalColumnDefinition<TData> | PinnedColumnDefinition<TData> | FilterableColumnDefinition<TData>`

- `ColumnVirtualizer` = `Virtualizer<HTMLElement, Element> | null`

**EmptyStateProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | Дополнительный класс |
| `content` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Подзаголовок |
| `footer` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Вложенный контент (например ButtonGroup) |
| `icon` | `IconPredefinedProps` | — | Иконка |
| `title` | `string \| undefined` | — | Заголовок |

- `Except` = `{ [KeyType in keyof ObjectType as Filter<KeyType, KeysType>]: ObjectType[KeyType]; }`

**ExportSettings**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `exportToCSV` | `((options: ExportActionData<TData>) => void \| string \| Promise<void \| string>) \| undefined` | — | Обработчик экспорта в CSV |
| `exportToXLSX` | `((options: ExportActionData<TData>) => void \| Promise<void>) \| undefined` | — | Обработчик экспорта в XLSX |
| `fileName` | `string` | — | Имя файла |
| `filterData` | `boolean \| undefined` | — | Экспортировать строки текущей страницы с учётом фильтров. По умолчанию true. |
| `items` | `ExportMenuItem` | — | Дополнительные команды меню экспорта после CSV и XLSX |

- `LoadMoreTrigger` = `"button"` \| `"scroll"`

- `RowAppearance` = `"disabled"` \| `"hide-toggler"`

- `RowClickHandler` = `(e: MouseEvent<HTMLDivElement>, row: RowInfo<TData>) => void`

**RowSelection**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"disabled"` \| `"hide-toggler"` | — |  |
| `enable` | `boolean \| ((row: Row<TData>) => boolean) \| undefined` | — |  |
| `initialState` | `RowSelectionState \| undefined` | — |  |
| `multiRow` | `boolean \| undefined` | — |  |
| `onChange` | `((state: RowSelectionState) => void) \| undefined` | — |  |
| `state` | `RowSelectionState \| undefined` | — |  |

- `RowVirtualizer` = `Virtualizer<HTMLElement, Element> | null`

**StickyControls**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `backgroundPredefined` | `"blueBackground"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"violetBackground"` \| `"yellowBackground"` | — | Подложка chrome-контролов (тулбар, header колонок, пагинация, плита table-view): <br/> слой backgroundPredefined + acrylic (см. `BACKGROUND_PREDEFINED_FILL` в `@ds/materials`). |
| `enabled` | `boolean \| undefined` | — | Включить sticky-хром при скролле страницы. |
| `offsetBottom` | `number \| undefined` | — | Отступ снизу (px): высота внешнего sticky UI под таблицей (mobile tab bar). <br/> Только при `enabled: true`. |
| `offsetTop` | `number \| undefined` | — | Отступ сверху (px): высота внешнего sticky UI над таблицей (app header, tabs). <br/> Только при `enabled: true`. |

**TableLayoutDefaults**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `defaultView` | `"cards"` \| `"table"` | — | Начальный вид (uncontrolled). |
| `fullWidth` | `boolean` | — |  |
| `stickyControls` | `StickyControlsLayoutDefaults` | — |  |

- `TableRowColor` = `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"red"` \| `"violet"` \| `"yellow"`

- `TreeColumnDefinitionProps` = `TreeColumnDef | TreeColumnDefWithDescription<TData>`

- `View` = `"cards"` \| `"table"`

### Смотри также

- **Обзор пакета** — архитектура, выбор компонента, preset-ы.
- **`defineColumns`** — декларативные колонки для preset-ов и escape hatch.
- **SimpleTable** — минимальный клиентский preset.
- **TreeTable** — иерархические данные.
- **InfiniteTable** — бесконечная прокрутка.
- **ServerTable** — постраничные данные с бэкенда.
- **Pagination** — отдельный компонент пагинации.
- **InfoBlock** — основа пустых состояний таблицы.

### Адаптивность

`Table` — адаптивный компонент класса preset-defaults: DOM один, по раскладке меняются только дефолты пропсов. Раскладку компонент читает из контекста **`@ds/adaptive`** — отдельного пропа `layoutType` нет.

> **Desktop-first.** Верстайте под desktop и поставьте один `<AdaptiveProvider>` в корне приложения — mobile-дефолты применяются автоматически. Override нужен только как escape-hatch.

На mobile тулбар, шапка и пагинация автоматически залипают при прокрутке (`stickyControls.enabled`); на desktop таблица прокручивается свободно.
`offsetTop` / `offsetBottom` — дополнительный отступ chrome-контролов от краёв viewport (px), если над/под таблицей есть внешний sticky UI (app header, tab bar); работают только при `stickyControls.enabled`.

| Поле `stickyControls`   | desktop                   | mobile                  |
| ----------------------- | ------------------------- | ----------------------- |
| `enabled`               | `false`                   | `true`                  |
| `offsetTop`             | — (sticky выключен)       | `0`                     |
| `offsetBottom`          | — (sticky выключен)       | `0`                     |
| `backgroundPredefined`  | — (sticky выключен)       | `neutralBackground1Level` |
| `fullWidth`             | `true` (явный проп)       | `true` (`TABLE_LAYOUT_PRESETS`) |
| `defaultView`           | `table`                   | `cards` (`TABLE_LAYOUT_PRESETS`) |

Проп `showDataView` (видимость переключателя вида) **не** адаптивный — это обычный булев проп с дефолтом `false` на всех раскладках.

Ненулевые `offsetTop` / `offsetBottom` на mobile — через `layoutPresets.mobile`. Объект `stickyControls` в пресете **заменяет** DS-дефолт целиком — передайте все нужные поля (`enabled`, offsets).

```tsx
<Table
  stickyControls={{ enabled: true, offsetTop: 64 }}
  layoutPresets={{
    mobile: { stickyControls: { enabled: true, offsetTop: 48, offsetBottom: 56 } },
  }}
/>
```

Источник mobile-дефолтов — экспортируемая константа `TABLE_LAYOUT_PRESETS`.

#### Как переопределить

**Desktop-first:** перенос пропа из desktop-макета не ломает mobile. Приоритет (от высшего к низшему): `layoutPresets[layout]` (инстанс) → DS-пресет `TABLE_LAYOUT_PRESETS` → явный проп (= desktop-значение) → базовый дефолт.

```tsx
import { Table } from '@ds/table'

// 1. Явный проп — задаёт DESKTOP-значение; mobile остаётся enabled=true (mobile не ломается)
<Table stickyControls={{ enabled: true }} columnDefinitions={[]} data={[]} />

// 2. layoutPresets.mobile — единственный способ отключить sticky на mobile (явно)
<Table layoutPresets={{ mobile: { stickyControls: { enabled: false } } }} columnDefinitions={[]} data={[]} />

// 2b. layoutPresets.desktop — включить sticky только на desktop, mobile-адаптив сохранён
<Table layoutPresets={{ desktop: { stickyControls: { enabled: true } } }} columnDefinitions={[]} data={[]} />
```

DS-пресет (`TABLE_LAYOUT_PRESETS`) — точка форка mobile-дефолтов на уровне всей дизайн-системы.

#### Как форсировать раскладку

Раскладка переключается только контекстом, не пропом:

```tsx
import { AdaptiveProvider, withLayoutType } from '@ds/adaptive';
import { Table } from '@ds/table';

// поддерево — вложенный провайдер
<AdaptiveProvider layoutType='mobile'>
  <Table columnDefinitions={[]} data={[]} />
</AdaptiveProvider>;

// компонент/секция — HOC (module-scope, не в рендере)
const MobileTable = withLayoutType(Table, 'mobile');
```

Подробнее о модели раскладки — в **`@ds/adaptive`**.

### Хранилища состояния

`savedState.storages` задаёт хранилища общего объекта: фильтров, поиска, пагинации и сортировки.
Для сохранения и восстановления необходимы одновременно `id` и `filterQueryKey`, даже если URL отключён.

```tsx
savedState={{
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

Настройка не влияет на сохранение ширины, порядка и видимости колонок.

## ServerTable

Таблица для серверных данных: постраничная загрузка items/total/limit/offset, controlled-поиск и серверная сортировка.

`ServerTable` — обёртка над **`Table`** для постраничных данных с бэкенда. Страница данных приходит снаружи (`items` / `total` / `limit` / `offset`), смена страницы, поиск и сортировка делегируются серверу: компонент вызывает `onChangePage`, `search.onChange` и `sorting.onChange`, а отрисовывает то, что передано в пропсах.

Декларативное описание колонок можно преобразовать через `defineColumns` и передать в `columnDefinitions`.

### Когда использовать

- Данные приходят с бэкенда постранично, известно общее количество строк (`total`).
- Поиск и сортировка выполняются на сервере, а не на клиенте.
- Объём данных слишком велик для загрузки на клиент целиком.

Когда **не** нужен:

- Данные загружены на клиент целиком:
  - используйте **`Table`** для локальной пагинации или **`SimpleTable`** для отображения всех строк.

Рекомендации по выбору API:

- Админ-экран с поиском, статусом, выбором и действиями — `ServerTable`.
- Нестандартные колонки, фильтры или поведение тулбара — `ServerTable` напрямую.

### Анатомия

#### Постраничная загрузка (default `limit` 10, `offset` 0)

- `items` — строки текущей страницы.
- `total` — общее количество строк; по нему рассчитывается число страниц.
- `limit` / `offset` — размер страницы и смещение текущей страницы.
- `onChangePage(offset, limit)` — вызывается при смене страницы или размера страницы; здесь выполняется запрос новой страницы.
- `pagination.options` / `pagination.optionsLabel` — варианты числа строк на страницу и подпись к ним.

#### Поиск (controlled)

Передайте `search.state` и `search.onChange`. Поле сразу показывает введённый текст со всеми пробелами. Через 500 мс после последнего ввода таблица вызывает `search.onChange` со строкой без пробелов по краям. При очистке поля обработчик получает пустую строку.

В течение этих 500 мс таблица игнорирует изменения `search.state`, включая внешний сброс. Они не сдвигают время отправки запроса. Например, если пользователь ввёл `lo`, а из URL пришло `l`, в поле останется `lo`. Следующая буква `w` даст `low`. Если пользователь очистил поле, запоздалое значение из URL не вернёт прежний текст.

После вызова `search.onChange` таблица сохраняет ввод и снова принимает новые значения `search.state`. Например, при переходе по истории браузера поле обновится без повторного вызова `search.onChange`. Если ответы сервера приходят в другом порядке, отбрасывайте устаревшие ответы в сервисе. Для индикатора загрузки используйте `search.loading`.

#### Серверная сортировка

- По умолчанию включён `manualSorting` — таблица не сортирует `items` на клиенте.
- Передайте управляемый `sorting.state` + `sorting.onChange`; при смене сортировки запросите новую страницу и сбросьте `offset` в `0`.
- Колонки с `enableSorting: true` отображают индикатор сортировки; фактическое упорядочивание выполняет бэкенд.

#### Выбор строк

По умолчанию `toolbarCheckBoxMode="pageRows"` работает по **правилам Table**. Счётчик, общий чекбокс и массовые действия учитывают доступные строки текущей страницы. Чтобы сохранить отметки при переходе между страницами, передайте стабильный `getRowId`.

##### Выбор на нескольких страницах

При `toolbarCheckBoxMode="allRows"` выбором управляет сервис. Передайте стабильный `getRowId`. В `rowSelection` укажите `enable`, `multiRow: true`, карту отметок `state`, обработчик `onChange` и оба счётчика, включая нулевые значения. Таблица не накапливает ID загруженных страниц. Поиск, фильтры, сортировка, смена страницы и обновление данных через `onRefresh` сами по себе не меняют выбор.

В примере [All Rows — Across Searches](https://cloud-ru-tech.github.io/snack-v2/storybook/?path=/story/components-table-servertable-examples-selection--all-rows) в Storybook пользователь собирает один список за несколько поисков. «Выбрать всё» добавляет к прежним отметкам все результаты текущего поиска.

Сервис задаёт кнопку «Подтвердить выбор» через `bulkActions`. При нажатии обработчик `onApply` получает все отметки, включая скрытые поиском. После подтверждения строки остаются выбранными.

В примере доступны все строки (`enable: true`). Помимо текущей страницы, сервис передаёт в `UsersTable` два значения.

- `matchingIds` — ID пользователей со всех страниц текущего поиска с учётом фильтров.
- `totalSelectableCount` — число пользователей до применения поиска и фильтров.

```tsx
import { CheckSVG } from '@ds/icons/interface/system';
import { ServerTable, type RowSelectionState, type ServerTableProps } from '@ds/table';
import { useState } from 'react';

type User = { id: string; name: string; status: string };
type UsersTableProps = Omit<
  Extract<ServerTableProps<User>, { toolbarCheckBoxMode: 'allRows' }>,
  'getRowId' | 'toolbarCheckBoxMode' | 'rowSelection' | 'bulkActions'
> & {
  matchingIds: string[];
  totalSelectableCount: number;
  onApply(state: RowSelectionState): void;
};

export function UsersTable(props: UsersTableProps) {
  const { total, matchingIds, totalSelectableCount, onApply, ...pageProps } = props;
  const [selected, setSelected] = useState<RowSelectionState>({});

  return (
    <ServerTable
      {...pageProps}
      total={total}
      getRowId={row => row.id}
      toolbarCheckBoxMode="allRows"
      rowSelection={{
        enable: true,
        multiRow: true,
        state: selected,
        selectedCount: Object.values(selected).filter(Boolean).length,
        totalCount: totalSelectableCount,
        onChange(state, action) {
          switch (action) {
            case 'toggle':
              setSelected(state);
              break;
            case 'selectAll':
              setSelected(previous => ({
                ...previous,
                ...Object.fromEntries(matchingIds.map(id => [id, true])),
              }));
              break;
            case 'clearAll':
              setSelected({});
              break;
          }
        },
      }}
      bulkActions={[
        {
          'data-test-id': 'table-selection-bulk-action',
          label: 'Подтвердить выбор',
          icon: CheckSVG,
          onClick(state) {
            onApply(state);
          },
        },
      ]}
    />
  );
}
```

`onChange(state, action)` получает обновлённую карту отметок известных строк и действие пользователя. Второй аргумент `action` принимает одно из трёх значений.

- `toggle` — пользователь изменил отдельные отметки. Обработчик сохраняет полученную карту.
- `selectAll` — пользователь нажал «Выбрать всё». Таблица добавляет в карту доступные ID из `items`. В примере обработчик использует `matchingIds`, чтобы учесть и незагруженные страницы.
- `clearAll` — запрос на снятие выбора. Таблица передаёт пустую карту. В примере обработчик снимает все отметки, включая скрытые поиском.

Чтобы запретить выбор заблокированных пользователей, замените `enable: true` на `enable: row => row.original.status !== 'blocked'`. Исключите таких пользователей из `matchingIds`, `totalSelectableCount` и карты отметок.

##### Выбор в дереве

В примере [All Rows — Tree](https://cloud-ru-tech.github.io/snack-v2/storybook/?path=/story/components-table-servertable-examples-selection--all-rows-tree) сервис хранит только ID сотрудника. В команде один сотрудник, поэтому при его выборе отмечены и команда, и департамент. Чекбокс группы учитывает все доступные конечные строки на любой глубине. При раскрытии и сворачивании веток таблица не вызывает `rowSelection.onChange`.

##### Пагинация и счётчики выбора

Таблица рассчитывает количество страниц по `total` и `limit`. Счётчики в `rowSelection` определяют состояние общего чекбокса и показывают, сколько строк выбрано для массового действия.

В таблице 15 пользователей. Отметьте Бориса и Веру, затем введите «анн» в поле поиска. Таблица покажет Анну и Жанну. Нажмите «Выбрать всё», чтобы добавить их к выбору.

| Пропс | Что считает | После поиска | После «Выбрать всё» |
| --- | --- | --- | --- |
| `total` | Все строки по текущему запросу на всех страницах, включая недоступные для выбора | 2 | 2 |
| `rowSelection.totalCount` | Все доступные для выбора строки в области массового действия. В примере это весь список | 15 | 15 |
| `rowSelection.selectedCount` | Выбранные строки в той же области, включая скрытые поиском | 2 | 4 |

После очистки поиска останутся выбранными 4 строки из 15. Если массовое действие должно затрагивать только результаты текущего запроса, рассчитывайте оба счётчика в `rowSelection` по доступным строкам этих результатов.

**Оба счётчика должны относиться к одному набору записей на всех страницах.** Например, поиск нашёл A и B, по одной записи на странице. Выбраны A и скрытая поиском X. Во всём списке три записи.

- Для действия над всем списком передайте `selectedCount: 2` и `totalCount: 3`.
- Для действия над результатами поиска передайте `selectedCount: 1` и `totalCount: 2`.

В обоих случаях общий чекбокс запросит `selectAll` на любой странице. Если передать число выбранных во всём списке и размер результатов поиска, получится «2 из 2». На странице A таблица не сможет определить, выбрана ли B, и может запросить `clearAll`. По данным одной страницы восстановить состав остальных результатов нельзя.

##### Массовые действия

При `selectedCount > 0` панель показывает переданные действия независимо от состояния общего чекбокса. Чтобы скрыть действия и сохранить выбор, передайте `bulkActions={[]}`. Если после поиска `selectedCount` превышает `totalCount`, панель показывает только число выбранных записей.

Если следующий поиск не найдёт ни одной строки, кнопка «Подтвердить выбор» останется доступной. При нажатии таблица вызовет `onClick(state, resetRowSelection)`.

1. `state` содержит отметки из `rowSelection.state`. В примере `onClick` передаёт в `onApply` карту всех четырёх отметок.
2. `resetRowSelection` позволяет снять отметки. В примере обработчик сохраняет выбор, поэтому использует только `state`. Если нужно очистить выбор, вызовите `resetRowSelection()` после успешного выполнения действия. Таблица вызовет `rowSelection.onChange({}, 'clearAll')`.

Если сервис передаёт в `rowSelection.state` только отметки текущей страницы, `onClick` получит только их. В этом случае для действия над всеми выбранными записями используйте полный набор ID из состояния сервиса. Восстановить эти ID по `selectedCount` невозможно.

Пока активны `loading` или `dataError`, таблица блокирует выбор и массовые действия.

##### Кто обрабатывает строки

По умолчанию в `ServerTable` все три параметра равны `true`. Для каждой операции можно отдельно выбрать, где её выполнять.

| Параметр | `true` — выполняет сервис | `false` — выполняет таблица |
| --- | --- | --- |
| `manualPagination` | Передаёт в `items` запрошенную страницу | Разбивает массив `items` на страницы. Передайте весь список |
| `manualSorting` | Передаёт строки в нужном порядке | Сортирует только строки из `items` |
| `manualFiltering` | Передаёт результаты поиска | Ищет только среди строк из `items` |

Например, при `manualPagination={true}` и `manualFiltering={false}` сервис передал 10 строк из 246. Таблица ищет только среди этих 10 строк. Чтобы искать по всем 246, оставьте `manualFiltering={true}` и выполняйте поиск на сервере.

В режиме `allRows` при любой комбинации этих параметров сервис передаёт `rowSelection.state`, `selectedCount` и `totalCount`. Если локальный поиск оставил на экране две строки, таблица сама не изменит общий выбор и его счётчики.

#### Миграция обёрток ServerTable и EntitiesTable

Типы `ServerTableProps`, `EntitiesTableProps` и `ToEntitiesTablePropsInput` теперь объединяют два варианта пропсов для `pageRows` и `allRows`. Если обёртка расширяла один из этих типов через `interface extends`, TypeScript выдаст ошибку `TS2312`. Используйте пересечение типов. Чтобы исключить поля и сохранить связь между `toolbarCheckBoxMode` и `rowSelection`, примените `Omit` к каждому варианту отдельно.

```ts
import type { EntitiesTableProps, ServerTableProps, ToEntitiesTablePropsInput } from '@ds/table';

type User = { id: string; name: string };
type UsersTableProps = ServerTableProps<User> & { teamId: string };
type UsersEntitiesProps = EntitiesTableProps<User> & { teamId: string };
type UsersTableInput = ToEntitiesTablePropsInput<User> & { teamId: string };

type DistributiveOmit<T, K extends keyof T> = T extends object ? Omit<T, K> : never;
type UsersTableWithoutItems = DistributiveOmit<ServerTableProps<User>, 'items'>;
```

Если обёртка поддерживает только `pageRows`, сначала выделите этот вариант через `Extract`. В нём `toolbarCheckBoxMode` можно не передавать.

```ts
type PageProps = Extract<ServerTableProps<User>, { toolbarCheckBoxMode?: 'pageRows' }>;
type PageWithoutItems = Omit<PageProps, 'items'>;
```

#### Интеграция с бэкендом

Типичный контракт на стороне приложения:

1. Хранить `items`, `total`, `loading`, `offset`, `limit`, `search`, `sorting` в state.
2. В `useEffect` (или data-fetch хуке) запрашивать страницу при изменении `offset` / `limit` / `search` / `sorting`.
3. В `onChangePage` обновлять `offset` и `limit`. При изменении поиска или сортировки сбрасывать `offset` в `0`.
4. При параллельных запросах отбрасывать устаревшие ответы (счётчик `requestId` / `AbortController`) — иначе медленный ответ может перезаписать актуальные данные.
5. Пробрасывать `loading` в `ServerTable` и в `search.loading` на время запроса.

#### Отличия от Table

- Данные передаются через `items` (вместо `data`) — только текущая страница.
- Размер страницы и её положение задают `limit`, `offset` и `total`.
- Серверная сортировка — `manualSorting` + управляемый `sorting.state` / `onChange`.
- В режиме `allRows` сервис управляет выбором строк и счётчиками.
- Колонки, служебные колонки, дерево, режим карточек и панель инструментов наследуются от `Table`.

### Примеры использования

{/* client:only='react': SSR демо невозможен — @ds/list использует в dist directory-imports, которые Node-ESM не резолвит (тот же паттерн, что в @ds/chips). */}

#### Серверный сценарий

Имитация бэкенда: `onChangePage`, controlled-поиск и сортировка с `manualSorting`, сброс `offset` при фильтрах, отмена устаревших ответов через `requestId`.

```tsx
import { ColumnDefinition, ServerTable, SortingState } from '@ds/table';
import { useEffect, useRef, useState } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  balance: number;
};

const NAMES = [
  'Анна Иванова',
  'Борис Петров',
  'Вера Сидорова',
  'Глеб Кузнецов',
  'Дарья Орлова',
  'Егор Морозов',
  'Жанна Волкова',
  'Захар Соколов',
];

const ROLES = ['Owner', 'Admin', 'Editor', 'Viewer'];

const ALL_USERS: User[] = Array.from({ length: 23 }, (_, index) => ({
  id: `u-${index + 1}`,
  name: NAMES[index % NAMES.length],
  email: `user-${index + 1}@example.com`,
  role: ROLES[index % ROLES.length],
  balance: (index * 1730) % 20000,
}));

function compareUsers(a: User, b: User, columnId: string, desc: boolean): number {
  const left = a[columnId as keyof User];
  const right = b[columnId as keyof User];
  const order =
    typeof left === 'number' && typeof right === 'number' ? left - right : String(left).localeCompare(String(right));

  return desc ? -order : order;
}

type PageResponse = {
  items: User[];
  total: number;
};

// Имитация бэкенда: фильтрация по имени, сортировка и срез по offset/limit с задержкой.
function fetchUsers(offset: number, limit: number, query: string, sorting: SortingState): Promise<PageResponse> {
  return new Promise(resolve => {
    setTimeout(() => {
      const filtered = query
        ? ALL_USERS.filter(user => user.name.toLowerCase().includes(query.toLowerCase()))
        : ALL_USERS;
      const sortRule = sorting[0];
      const sorted = sortRule ? [...filtered].sort((a, b) => compareUsers(a, b, sortRule.id, sortRule.desc)) : filtered;

      resolve({ items: sorted.slice(offset, offset + limit), total: sorted.length });
    }, 400);
  });
}

const columns: ColumnDefinition<User>[] = [
  { accessorKey: 'name', header: 'Имя', enableSorting: true, size: 200 },
  { accessorKey: 'email', header: 'Email', size: 240 },
  { accessorKey: 'role', header: 'Роль', size: 140 },
  { accessorKey: 'balance', header: 'Баланс', align: 'right', headerAlign: 'right', enableSorting: true, size: 140 },
];

export function ServerDriven() {
  const [items, setItems] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const [sorting, setSorting] = useState<SortingState>([]);
  const requestId = useRef(0);

  useEffect(() => {
    const currentRequest = ++requestId.current;

    setLoading(true);
    fetchUsers(offset, limit, search, sorting).then(response => {
      // Ответы устаревших запросов отбрасываются — состояние обновляет только последний.
      if (currentRequest !== requestId.current) {
        return;
      }

      setItems(response.items);
      setTotal(response.total);
      setLoading(false);
    });
  }, [offset, limit, search, sorting]);

  return (
    <ServerTable
      items={items}
      total={total}
      limit={limit}
      offset={offset}
      loading={loading}
      columnDefinitions={columns}
      onChangePage={(nextOffset, nextLimit) => {
        setOffset(nextOffset);
        setLimit(nextLimit);
      }}
      search={{
        state: search,
        placeholder: 'Поиск по имени',
        loading,
        onChange: value => {
          setOffset(0);
          setSearch(value);
        },
      }}
      sorting={{
        state: sorting,
        onChange: nextSorting => {
          setOffset(0);
          setSorting(nextSorting);
        },
      }}
      manualSorting
      pagination={{ options: [5, 10] }}
      outline
    />
  );
}
```

### Props

**ServerTableProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `autoResetPageIndex` | `boolean` | `false` | Автоматический сброс пагинации к первой странице при изменении данных/фильтров/сортировки |
| `bulkActions` | `BulkAction` | — | Массовые действия. Во встроенных режимах обработчик получает выбранные строки в области счётчика и функцию снятия выбора в этой области. |
| `cardColumns` | `number` | — | Желаемое число колонок карточного вида (`view='cards'`). <br/> На широком контейнере рисуется ровно столько колонок; при сужении сетка <br/> схлопывается до меньшего числа (порог — `cardMinWidth`). Без пропа число <br/> колонок определяется только шириной контейнера и `cardMinWidth` (auto-fill). |
| `cardMinWidth` | `number` | `320` | Минимальная ширина карточки в `view='cards'`, px. Порог, ниже которого <br/> колонки схлопываются. Карточка ужимается до ширины контейнера, если он уже. |
| `className` | `string` | — | CSS-класс |
| `columnDefinitions` | `ColumnDefinition` \| `Except` | — | Определение внешнего вида и функционала колонок |
| `columnFilters` | `FilterRow` | — | Фильтры |
| `columnVirtualizerInstanceRef` | `ColumnVirtualizer` | — | Ref на инстанс column-virtualizer'а для управления прокруткой снаружи |
| `columnVirtualizerOptions` | `Partial<VirtualizerOptions<HTMLElement, Element>>` | — | Дополнительные параметры column-virtualizer'а (`@tanstack/react-virtual`). <br/> Переопределяют дефолты (overscan=3). |
| `columnsSettings` | `{ enableDrag?: boolean; enableSettingsMenu?: boolean; } \| undefined` | — | Настройки колонок: `enableDrag` — переупорядочивание (заголовки таблицы и строки в меню настроек); <br/> `enableSettingsMenu` — меню показа колонок. |
| `copyPinnedRows` | `boolean` | `false` | Параметр отвечает за сохранение закрепленных строк в теле таблицы |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `dataError` | `boolean` | — | Флаг, показывающий что произошла ошибка запроса при пустых данных |
| `dataFiltered` | `boolean` | — | Флаг, показывающий что данные были отфильтрованы при пустых данных |
| `defaultView` | `"cards"` \| `"table"` | `'table' (на mobile — `cards`)` | Начальный режим отображения (uncontrolled). <br/> Если не задан — дефолт по раскладке: `table` на desktop, `cards` на mobile (`TABLE_LAYOUT_PRESETS`). |
| `enableColumnVirtualization` | `boolean` | `false` | Включает виртуализацию колонок (windowing по горизонтали). <br/> Рекомендуется при > 30 видимых колонок. Несовместимо с `view='cards'`. <br/> Pinned-колонки (left/right) всегда отрисовываются вне зависимости от настройки. |
| `enableFuzzySearch` | `boolean` | — | Включить нечеткий поиск |
| `enableRowVirtualization` | `boolean` | `false` | Включает виртуализацию строк (windowing по вертикали). <br/> Рекомендуется при > 200 строк. Несовместимо с `view='cards'` — при картах игнорируется. <br/> 🔴 Требует `size` у колонок: виртуализованные строки позиционируются абсолютно и не участвуют в <br/> расчёте внутренней ширины, поэтому колонка без `size` делит ширину контейнера поровну с <br/> остальными вместо растягивания по содержимому. |
| `enableSelectPinned` | `boolean` | `false` | Параметр отвечает за чекбокс выбора закрепленных строк |
| `errorDataState` | `EmptyStateProps` | — | Экран при ошибке запроса |
| `expanding` | `TreeColumnDefinitionProps` | — | Общие настройки раскрывающихся (tree) строк: `getSubRows`, `expandingColumnDefinition`, <br/> `initialState`, `state`, `onChange`. |
| `exportSettings` | `ExportSettings` | — | Форматы экспорта в тулбаре. Обработчик onExport имеет приоритет. |
| `fullWidth` | `boolean` | `true` | Растягивать таблицу на всю ширину контейнера. <br/> При `false` ширина определяется суммой колонок (лучше всего, когда у всех колонок задан `size` / `width`). <br/> Явный проп = desktop-значение; на mobile всегда `true` (`TABLE_LAYOUT_PRESETS`). |
| `getRowBackgroundColor` | `TableRowColor` | — | Функция определения цвета фона строки по её данным. <br/> Работает только в `view='table'` — карточки (`view='cards'`) не тонируются. <br/> @param data данные строки <br/> @returns цвет фона строки или `undefined` |
| `getRowId` | `((originalRow: TData, index: number, parent?: Row<TData>) => string)` | — | Стабильный уникальный ID строки. <br/> Обязателен в режиме `allRows`. |
| `hasMore` | `undefined` | — |  |
| `headerRowBackgroundColor` | `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"red"` \| `"violet"` \| `"yellow"` | — | Accent-тон фона строки заголовков колонок (`tableHeadLine`). <br/> Работает только в `view='table'`. |
| `headlineId` | `string` | — | Id колонки, чей рендер используется как заголовок карточки в режиме `view='cards'`. <br/> Имеет смысл только при `view='cards'`. |
| `infiniteLoading` | `undefined` | — |  |
| `items` | `TData[]` | — | Данные для отрисовки |
| `keepPinnedRows` | `boolean` | `false` | Параметр отвечает за отображение закрепленных строк на всех страницах таблицы |
| `layoutPresets` | `LayoutPresets` \| `TableLayoutDefaults` | — | Override дефолтов адаптива для этого инстанса (`mergePresets` поверх `TABLE_LAYOUT_PRESETS`). <br/> `stickyControls` в пресете tier'а заменяет DS-объект целиком — указывайте все нужные поля. <br/> Escape-hatch: обычно не нужен — DS-пресет применяется автоматически по `AdaptiveProvider`. |
| `limit` | `number` | `10` | Кол-во строк на страницу |
| `loadMoreTrigger` | `undefined` | — |  |
| `loading` | `boolean` | `false` | Состояние загрузки |
| `manualFiltering` | `boolean` | `true` |  |
| `manualPagination` | `boolean` | `true` |  |
| `manualSorting` | `boolean` | `true` |  |
| `moreActions` | `Action` | — | Элементы выпадающего списка кнопки с действиями |
| `noDataState` | `EmptyStateProps` | — | Экран при отсутствии данных |
| `noResultsState` | `EmptyStateProps` | — | Экран при отсутствии результатов поиска или фильтров |
| `offset` | `number` | `0` | Смещение |
| `onChangePage` | `(offset: number, limit: number) => void` | — |  |
| `onExport` | `((rows: TData[]) => void)` | — | Обработчик экспорта строк текущей страницы в порядке отображения, включая закреплённые. |
| `onLoadMore` | `undefined` | — |  |
| `onRefresh` | `(() => void)` | — | Обновляет данные и очищает встроенный выбор на всех страницах. При внешнем управлении выбором сброс выполняет сервис. |
| `onRowClick` | `RowClickHandler` | — | Колбэк клика по строке |
| `onViewChange` | `((view: View) => void)` | — | Колбэк на смену режима отображения |
| `outline` | `boolean` | — | Внешний бордер для тулбара и таблицы |
| `pagination` | `{ options?: number[]; optionsLabel?: string; } \| undefined` | — | Параметры пагинации: `options`, `optionsLabel` |
| `renderCard` | `((context: RenderCardContext<TData>) => ReactNode)` | — | Кастомный рендер карточки в `view='cards'`. Получает контекст с tanstack <br/> `row` / `table` и `defaultRender` (готовый элемент дефолтной карточки — <br/> можно обернуть). Возврат заменяет дефолтную карточку. |
| `rowAutoHeight` | `boolean` | — |  |
| `rowPinning` | `Pick<RowPinningState, "top">` | `{ top: [] }` | Определение, какие строки должны быть закреплены в таблице |
| `rowSelection` | `RowSelection` \| `ServerRowSelection` | — | В `pageRows` доступны одиночный и множественный выбор. <br/> В `allRows` сервис передаёт `state`, `onChange`, `selectedCount` и `totalCount`. |
| `rowVirtualizerInstanceRef` | `RowVirtualizer` | — | Ref на инстанс row-virtualizer'а для управления прокруткой снаружи |
| `rowVirtualizerOptions` | `Partial<VirtualizerOptions<HTMLElement, Element>>` | — | Дополнительные параметры row-virtualizer'а (`@tanstack/react-virtual`). <br/> Переопределяют дефолты (overscan=10, estimateSize=40). |
| `savedState` | `ToolbarPersistConfig` | — | Конфиг сохранения фильтров, поиска, пагинации и сортировки в выбранных хранилищах. <br/> По умолчанию URL и localStorage; storages: [] отключает сохранение этого состояния. <br/> Для сохранения необходимы id и filterQueryKey. Изменение storages после монтирования не поддерживается. <br/> `id` должен быть уникальным для разных таблиц в рамках приложения. <br/> Значение `filterQueryKey` записывается в URL с однократным кодированием. |
| `scrollContainerRef` | `RefObject<HTMLElement>` | — | Ссылка на контейнер, который скроллится |
| `scrollRef` | `Ref<HTMLElement>` | — | Ссылка на элемент, обозначающий самый конец прокручиваемого списка |
| `search` | `{ initialState?: string; state: string; placeholder?: string; loading?: boolean \| undefined; onChange(value: string): void; } \| undefined` | — | Параметры глобального поиска: `initialState`, `state`, `placeholder`, `loading`, `onChange`. |
| `showDataView` | `boolean` | `false` | Показывать переключатель вида (таблица/карточки) в тулбаре. <br/> Управляет только видимостью тоггла; сам вид задаётся `view` / `defaultView`. <br/> По умолчанию тоггла нет — таблица показывает один вид (`defaultView` либо <br/> адаптивный дефолт). Включите `showDataView`, чтобы дать пользователю <br/> переключать table/cards. |
| `sorting` | `{ initialState?: SortingState; state?: SortingState; onChange?(state: SortingState): void; } \| undefined` | — | Параметры отвечают за возможность сортировки: <br/> `initialState` — начальное состояние; `state` — управляемое снаружи; `onChange` — колбэк на изменение. |
| `stickyControls` | `StickyControls` | — | Sticky-хром при скролле страницы: при `enabled: true` тулбар и пагинация липнут к верху/низу <br/> viewport, в table-view заголовок колонок — под тулбаром; тело растёт по контенту. <br/> При `enabled: false` все блоки идут сплошным потоком без sticky. <br/> Дефолты: desktop — `enabled: false` (offsets не применяются); <br/> mobile — `{ enabled: true, offsetTop: 0, offsetBottom: 0 }` (`TABLE_LAYOUT_PRESETS`); <br/> `backgroundPredefined` — `neutralBackground1Level` на всех раскладках. <br/> Явный проп = desktop-значение; mobile-override — `layoutPresets.mobile`. <br/> @example `stickyControls={{ enabled: true, offsetTop: 64 }}` — sticky на desktop, app header 64px. |
| `suppressHeader` | `boolean` | — | Отключение хедера таблицы; в режиме `view='cards'` скрывает подписи-заголовки полей карточки |
| `suppressPagination` | `boolean` | `false` | Отключение пагинации |
| `suppressRowHover` | `boolean` | — | Отключает подсветку строк при наведении в табличном виде. |
| `suppressSearch` | `boolean` | `false` | Отключение поиска |
| `suppressToolbar` | `boolean` | `false` | Отключение тулбара |
| `toolbarAfter` | `ReactNode` | — | Дополнительный слот в `Toolbar` после строки поиска |
| `toolbarCheckBoxMode` | `"allRows"` \| `"pageRows"` | `pageRows` | `pageRows` учитывает доступные строки текущей страницы. <br/> В `allRows` выбором на нескольких страницах управляет сервис. |
| `total` | `number` | `10` | Общее кол-во строк |
| `view` | `"cards"` \| `"table"` | `'table' (на mobile — `cards`)` | Режим отображения таблицы (controlled). <br/> `table` — классическая сетка; `cards` — карточки (заголовок берётся из колонки `headlineId`). <br/> Переключатель вида в тулбаре включается отдельным пропом `showDataView`. |

##### Related types

**BulkAction**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — |  |
| `icon` | `((props: { className?: string; }, deprecatedLegacyContext?: any) => ReactNode) \| (new (props: { className?: string; }, deprecatedLegacyContext?: any) => Component<any, any>)` | — |  |
| `label` | `string` | — |  |
| `onClick` | `((selectionState: RowSelectionState, resetRowSelection: (defaultState?: boolean) => void) => void) \| undefined` | — |  |
| `tooltip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — |  |

- `ColumnDefinition` = `NormalColumnDefinition<TData> | PinnedColumnDefinition<TData> | FilterableColumnDefinition<TData>`

- `ColumnVirtualizer` = `Virtualizer<HTMLElement, Element> | null`

**EmptyStateProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | Дополнительный класс |
| `content` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Подзаголовок |
| `footer` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Вложенный контент (например ButtonGroup) |
| `icon` | `IconPredefinedProps` | — | Иконка |
| `title` | `string \| undefined` | — | Заголовок |

- `Except` = `{ [KeyType in keyof ObjectType as Filter<KeyType, KeysType>]: ObjectType[KeyType]; }`

**ExportSettings**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `exportToCSV` | `((options: ExportActionData<TData>) => void \| string \| Promise<void \| string>) \| undefined` | — | Обработчик экспорта в CSV |
| `exportToXLSX` | `((options: ExportActionData<TData>) => void \| Promise<void>) \| undefined` | — | Обработчик экспорта в XLSX |
| `fileName` | `string` | — | Имя файла |
| `filterData` | `boolean \| undefined` | — | Экспортировать строки текущей страницы с учётом фильтров. По умолчанию true. |
| `items` | `ExportMenuItem` | — | Дополнительные команды меню экспорта после CSV и XLSX |

- `RowClickHandler` = `(e: MouseEvent<HTMLDivElement>, row: RowInfo<TData>) => void`

**RowSelection**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"disabled"` \| `"hide-toggler"` | — |  |
| `enable` | `boolean \| ((row: Row<TData>) => boolean) \| undefined` | — |  |
| `initialState` | `RowSelectionState \| undefined` | — |  |
| `multiRow` | `boolean \| undefined` | — |  |
| `onChange` | `((state: RowSelectionState) => void) \| undefined` | — |  |
| `state` | `RowSelectionState \| undefined` | — |  |

- `RowVirtualizer` = `Virtualizer<HTMLElement, Element> | null`

**ServerRowSelection**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"disabled"` \| `"hide-toggler"` | — | Отображение недоступных для выбора строк. |
| `enable` | `boolean \| ((row: Row<TData>) => boolean)` | — | Доступность выбора для всех строк или для конкретной строки. |
| `multiRow` | `true` | — | Включает выбор нескольких строк. |
| `onChange` | `(state: RowSelectionState, action: RowSelectionAction) => void` | — | Новая карта известных ID и действие пользователя. Сервис возвращает обновлённые отметки и счётчики. |
| `selectedCount` | `number` | — | Число выбранных записей в области массового действия. |
| `state` | `{ [x: string]: boolean; }` | — | Отметки известных сервису строк по стабильным ID. |
| `totalCount` | `number` | — | Число доступных для выбора записей в той же области. |

**StickyControls**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `backgroundPredefined` | `"blueBackground"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"violetBackground"` \| `"yellowBackground"` | — | Подложка chrome-контролов (тулбар, header колонок, пагинация, плита table-view): <br/> слой backgroundPredefined + acrylic (см. `BACKGROUND_PREDEFINED_FILL` в `@ds/materials`). |
| `enabled` | `boolean \| undefined` | — | Включить sticky-хром при скролле страницы. |
| `offsetBottom` | `number \| undefined` | — | Отступ снизу (px): высота внешнего sticky UI под таблицей (mobile tab bar). <br/> Только при `enabled: true`. |
| `offsetTop` | `number \| undefined` | — | Отступ сверху (px): высота внешнего sticky UI над таблицей (app header, tabs). <br/> Только при `enabled: true`. |

**StickyControlsLayoutDefaults**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `enabled` | `boolean \| undefined` | — | Включить sticky-хром при скролле страницы. |
| `offsetBottom` | `number \| undefined` | — | Отступ снизу (px): высота внешнего sticky UI под таблицей (mobile tab bar). <br/> Только при `enabled: true`. |
| `offsetTop` | `number \| undefined` | — | Отступ сверху (px): высота внешнего sticky UI над таблицей (app header, tabs). <br/> Только при `enabled: true`. |

**TableLayoutDefaults**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `defaultView` | `"cards"` \| `"table"` | — | Начальный вид (uncontrolled). |
| `fullWidth` | `boolean` | — |  |
| `stickyControls` | `StickyControlsLayoutDefaults` | — |  |

- `TableRowColor` = `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"red"` \| `"violet"` \| `"yellow"`

- `TreeColumnDefinitionProps` = `TreeColumnDef | TreeColumnDefWithDescription<TData>`

- `View` = `"cards"` \| `"table"`

### Смотри также

- **Обзор пакета** — выбор компонента.
- **Table** — клиентская таблица для данных, загруженных целиком.
- **SimpleTable** — таблица для отображения готового массива данных.

## SimpleTable

Минимальная клиентская таблица: данные и декларативные колонки.

`SimpleTable` — preset-обёртка над **`Table`** для простых списков: декларативные колонки через `defineColumns`, `outline` включён по умолчанию. Таблица отображает все строки без панели инструментов и пагинации.

### Когда использовать

- Справочники, настройки, демо-экраны — данные целиком на клиенте, без поиска и фильтров.
- Нужен минимальный API вместо полного `Table`.
- Компактная таблица в модалке или боковой панели — `fullWidth={false}` при фиксированных колонках.

Когда **не** нужен:

- Поиск, фильтры, выбор строк — используйте `Table`.
- Данные с бэкенда постранично — `ServerTable`.

### Примеры использования

{/* client:only='react': SSR демо невозможен — @ds/table тянет toolbar с directory-imports (см. table.mdx). */}

#### Базовое использование

```tsx
import { SimpleColumnDef, SimpleTable } from '@ds/table';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  balance: number;
};

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', role: 'Owner', balance: 12990 },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', role: 'Admin', balance: 8450 },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', role: 'Editor', balance: 4300 },
  { id: 'u-4', name: 'Глеб Кузнецов', email: 'gleb.kuznetsov@example.com', role: 'Viewer', balance: 0 },
  { id: 'u-5', name: 'Дарья Орлова', email: 'darya.orlova@example.com', role: 'Editor', balance: 990 },
];

const columns: SimpleColumnDef<User>[] = [
  { key: 'name', header: 'Имя', sortable: true, width: 200 },
  { key: 'email', header: 'Email', width: 240 },
  { key: 'role', header: 'Роль', sortable: true, width: 140 },
  { key: 'balance', header: 'Баланс', sortable: true, align: 'right', width: 140, format: 'currency' },
];

export function SimpleTableBasic() {
  return <SimpleTable data={USERS} columns={columns} getRowId={user => user.id} outline />;
}
```

#### Через хук useSimpleTableProps

```tsx
import { SimpleColumnDef, Table, useSimpleTableProps } from '@ds/table';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  balance: number;
};

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna.ivanova@example.com', role: 'Owner', balance: 12990 },
  { id: 'u-2', name: 'Борис Петров', email: 'boris.petrov@example.com', role: 'Admin', balance: 8450 },
  { id: 'u-3', name: 'Вера Сидорова', email: 'vera.sidorova@example.com', role: 'Editor', balance: 4300 },
];

const columns: SimpleColumnDef<User>[] = [
  { key: 'name', header: 'Имя', sortable: true, width: 200 },
  { key: 'email', header: 'Email', width: 240 },
  { key: 'role', header: 'Роль', sortable: true, width: 140 },
];

export function SimpleTableWithHook() {
  const tableProps = useSimpleTableProps({
    data: USERS,
    columns,
    getRowId: user => user.id,
    outline: true,
  });

  return <Table {...tableProps} />;
}
```

### Возможности и API

`SimpleTable` принимает данные через `data`, а описание колонок — через `columns`.
Форматирование значений задаётся через `format`; для полной настройки колонки используется `column`.
Все строки отображаются сразу в табличном виде. Поддерживаются сортировка колонок,
обработка нажатия на строку, состояния загрузки, ошибки и отсутствия данных.

Для панели инструментов, пагинации, выбора строк, поиска, фильтров и карточного режима
используется `Table`. Для серверной обработки данных — `ServerTable`.

## TreeTable

Иерархическая таблица: раскрытие строк, постраничная навигация и выбор строк.

`TreeTable` — preset для иерархических данных: `getChildren`, tree-колонка через `primaryColumn`, с пагинацией корневых строк. Дочерние строки отображаются вместе с родителем и не уменьшают число корневых строк на странице. Представление — только таблица, включая мобильный режим.

### Когда использовать

- Оргструктура, вложенные ресурсы, каталоги с подуровнями.
- Нужен expand/collapse без ручной настройки `expanding` на `Table`.

Когда **не** нужен:

- Плоский список — `SimpleTable`.
- Закрепление строк (`rowPinning`) — только на полном `Table`.

### Примеры использования

#### Базовое дерево

```tsx
import { SimpleColumnDef, TreeTable } from '@ds/table';

type OrgNode = {
  id: string;
  name: string;
  role: string;
  email: string;
  children?: OrgNode[];
};

const TREE: OrgNode[] = [
  {
    id: 'org-1',
    name: 'Облако',
    role: 'Отдел',
    email: 'cloud@example.com',
    children: [
      { id: 'team-1', name: 'Compute', role: 'Команда', email: 'compute@example.com' },
      { id: 'team-2', name: 'Storage', role: 'Команда', email: 'storage@example.com' },
    ],
  },
];

const columns: SimpleColumnDef<OrgNode>[] = [
  { key: 'role', header: 'Тип', width: 160 },
  { key: 'email', header: 'Email', width: 240 },
];

export function TreeTableBasic() {
  return (
    <TreeTable
      data={TREE}
      getChildren={row => row.children}
      primaryColumn={{ key: 'name', header: 'Подразделение' }}
      secondaryColumns={columns}
      getRowId={row => row.id}
      expandingInitialState={{ 'org-1': true }}
      outline
    />
  );
}
```

#### Через хук useTreeTableProps

```tsx
import { SimpleColumnDef, Table, useTreeTableProps } from '@ds/table';

type OrgNode = {
  id: string;
  name: string;
  role: string;
  children?: OrgNode[];
};

const TREE: OrgNode[] = [
  {
    id: 'org-1',
    name: 'Облако',
    role: 'Отдел',
    children: [{ id: 'team-1', name: 'Compute', role: 'Команда' }],
  },
];

const columns: SimpleColumnDef<OrgNode>[] = [{ key: 'role', header: 'Тип', width: 160 }];

export function TreeTableWithHook() {
  const tableProps = useTreeTableProps({
    data: TREE,
    getChildren: row => row.children,
    primaryColumn: { key: 'name', header: 'Подразделение' },
    secondaryColumns: columns,
    getRowId: row => row.id,
    expandingInitialState: { 'org-1': true },
  });

  return <Table {...tableProps} outline />;
}
```

#### С выбором строк

```tsx
import { SimpleColumnDef, TreeTable } from '@ds/table';

type OrgNode = {
  id: string;
  name: string;
  role: string;
  children?: OrgNode[];
};

const TREE: OrgNode[] = [
  {
    id: 'org-1',
    name: 'Облако',
    role: 'Отдел',
    children: [
      { id: 'team-1', name: 'Compute', role: 'Команда' },
      { id: 'team-2', name: 'Storage', role: 'Команда' },
    ],
  },
];

const columns: SimpleColumnDef<OrgNode>[] = [{ key: 'role', header: 'Тип', width: 160 }];

export function TreeTableWithSelection() {
  return (
    <TreeTable
      data={TREE}
      getChildren={row => row.children}
      primaryColumn={{ key: 'name', header: 'Подразделение', showToggle: true }}
      secondaryColumns={columns}
      getRowId={row => row.id}
      expandingInitialState={{ 'org-1': true }}
      selection={{ multiRow: true, initialState: { 'team-1': true } }}
      outline
    />
  );
}
```

## InfiniteTable

Таблица с бесконечной прокруткой: infiniteLoading, scrollRef и виртуализация строк из коробки.

`InfiniteTable` — preset для длинных списков без пагинации: включает `infiniteLoading`, подключает `scrollRef` и `IntersectionObserver` через `onLoadMore` / `hasMore`, по умолчанию включает виртуализацию строк (`enableRowVirtualization`).

### Когда использовать

- Лента записей с подгрузкой при скролле.
- Не нужна постраничная навигация.

Когда **не** нужен:

- Классическая пагинация — `SimpleTable` / `ServerTable`.
- Нужен полный контроль над виртуализацией колонок или кастомными параметрами virtualizer — базовый `Table`.

Чтобы отключить виртуализацию строк: `enableRowVirtualization={false}`.

### Примеры использования

#### Подгрузка при скролле

```tsx
import { defineColumns, InfiniteTable, SimpleColumnDef } from '@ds/table';
import { useCallback, useState } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

const ALL_USERS: User[] = Array.from({ length: 20 }, (_, index) => ({
  id: `u-${index + 1}`,
  name: `Пользователь ${index + 1}`,
  email: `user${index + 1}@example.com`,
  role: index % 2 === 0 ? 'Editor' : 'Viewer',
}));

const columns: SimpleColumnDef<User>[] = [
  { key: 'name', header: 'Имя', width: 200 },
  { key: 'email', header: 'Email', width: 240 },
  { key: 'role', header: 'Роль', width: 140 },
];

const PAGE = 5;

export function InfiniteTableBasic() {
  const [items, setItems] = useState(() => ALL_USERS.slice(0, PAGE));
  const [loading, setLoading] = useState(false);
  const hasMore = items.length < ALL_USERS.length;

  const onLoadMore = useCallback(() => {
    setLoading(true);
    window.setTimeout(() => {
      setItems(ALL_USERS.slice(0, Math.min(items.length + PAGE, ALL_USERS.length)));
      setLoading(false);
    }, 300);
  }, [items.length]);

  return (
    <div style={{ display: 'grid', gridTemplateRows: 'minmax(0, 1fr)', height: 360 }}>
      <InfiniteTable
        data={items}
        columns={defineColumns(columns)}
        getRowId={user => user.id}
        loading={loading}
        hasMore={hasMore}
        onLoadMore={onLoadMore}
        outline
      />
    </div>
  );
}
```

#### Через хук useInfiniteTableProps

```tsx
import { defineColumns, SimpleColumnDef, Table, useInfiniteTableProps } from '@ds/table';
import { useCallback, useState } from 'react';

type User = { id: string; name: string; email: string };

const ALL_USERS: User[] = Array.from({ length: 12 }, (_, index) => ({
  id: `u-${index + 1}`,
  name: `Пользователь ${index + 1}`,
  email: `user${index + 1}@example.com`,
}));

const columns: SimpleColumnDef<User>[] = [
  { key: 'name', header: 'Имя', width: 200 },
  { key: 'email', header: 'Email', width: 240 },
];

const PAGE = 4;

export function InfiniteTableWithHook() {
  const [items, setItems] = useState(() => ALL_USERS.slice(0, PAGE));
  const [loading, setLoading] = useState(false);
  const hasMore = items.length < ALL_USERS.length;

  const onLoadMore = useCallback(() => {
    setLoading(true);
    window.setTimeout(() => {
      setItems(ALL_USERS.slice(0, Math.min(items.length + PAGE, ALL_USERS.length)));
      setLoading(false);
    }, 300);
  }, [items.length]);

  const tableProps = useInfiniteTableProps({
    data: items,
    columns: defineColumns(columns),
    getRowId: user => user.id,
    loading,
    hasMore,
    onLoadMore,
  });

  return (
    <div style={{ display: 'grid', gridTemplateRows: 'minmax(0, 1fr)', height: 360 }}>
      <Table {...tableProps} outline />
    </div>
  );
}
```

#### Без подгрузки (hasMore: false)

```tsx
import { defineColumns, InfiniteTable, SimpleColumnDef } from '@ds/table';

type User = { id: string; name: string; email: string };

const USERS: User[] = [
  { id: 'u-1', name: 'Анна Иванова', email: 'anna@example.com' },
  { id: 'u-2', name: 'Борис Петров', email: 'boris@example.com' },
];

const columns: SimpleColumnDef<User>[] = [
  { key: 'name', header: 'Имя', width: 200 },
  { key: 'email', header: 'Email', width: 240 },
];

export function InfiniteTableStatic() {
  return (
    <div style={{ display: 'grid', gridTemplateRows: 'minmax(0, 1fr)', height: 280 }}>
      <InfiniteTable data={USERS} columns={defineColumns(columns)} getRowId={user => user.id} hasMore={false} outline />
    </div>
  );
}
```

## EntitiesTable

Server-driven список сущностей: state пагинации/поиска, queryFn и product-дефолты поверх ServerTable.

`EntitiesTable` — product-preset над **`ServerTable`** для экранов «список сущностей с бэкенда»: локальный state (`offset`, `limit`, `search`, `sorting`), вызов `queryFn` и предустановленные дефолты (`savedState`, drag колонок, пагинация `[10, 25, 50, 100]`).

### Когда использовать

- Миграция с `@cloud-ru/uikit-product-entities-table` — тот же вход: `columnDefinitions` + `queryFn`.
- Нужен единый glue для react-query (или совместимого query-хука) без ручной сборки `ServerTable` props.

Когда **не** нужен:

- Ручная загрузка страниц — **`ServerTable`**.
- Клиентские данные в памяти — **`Table`** или **`SimpleTable`**.

### Примеры использования

{/* client:only='react': SSR демо невозможен — @ds/table тянет toolbar с directory-imports (см. table.mdx). */}

#### Базовое использование

```tsx
import {
  ColumnDefinition,
  EntitiesTable,
  getRowActionsColumnDef,
  getStatusColumnDef,
  STATUS_APPEARANCE,
} from '@ds/table';

type Entity = {
  id: string;
  name: string;
  status: 'Active' | 'Paused';
  owner: string;
};

const ENTITIES: Entity[] = [
  { id: 'e-1', name: 'Compute cluster', status: 'Active', owner: 'Anna' },
  { id: 'e-2', name: 'Object storage', status: 'Paused', owner: 'Boris' },
  { id: 'e-3', name: 'CDN edge', status: 'Active', owner: 'Vera' },
];

const columnDefinitions: ColumnDefinition<Entity>[] = [
  getStatusColumnDef({
    accessorKey: 'status',
    header: 'Status',
    size: 120,
    mapStatusToAppearance: value => (value === 'Active' ? STATUS_APPEARANCE.Green : STATUS_APPEARANCE.Yellow),
    renderDescription: value => String(value),
  }),
  { id: 'name', accessorKey: 'name', header: 'Name', enableSorting: true },
  { id: 'owner', accessorKey: 'owner', header: 'Owner', enableSorting: true },
  getRowActionsColumnDef({
    actionsGenerator: cell => [{ content: { label: `Open ${cell.row.original.name}` }, onClick: () => {} }],
  }),
];

function useEntitiesQuery({
  params,
}: {
  params: { offset: number; limit: number; search?: string; ordering?: string };
}) {
  const normalizedSearch = params.search?.trim().toLowerCase() ?? '';
  const filtered = normalizedSearch
    ? ENTITIES.filter(entity => entity.name.toLowerCase().includes(normalizedSearch))
    : ENTITIES;

  return {
    data: {
      total: filtered.length,
      data: filtered.slice(params.offset, params.offset + params.limit),
    },
    isLoading: false,
    isFetching: false,
    isError: false,
    isSuccess: true,
    refetch: () => {},
  };
}

export function EntitiesTableBasic() {
  return (
    <EntitiesTable<Entity, { params: { offset: number; limit: number; search?: string; ordering?: string } }>
      id='entities-table-basic'
      queryFn={useEntitiesQuery}
      columnDefinitions={columnDefinitions}
      defaultLimit={5}
      searchPlaceholder='Search entities'
      getRowId={entity => entity.id}
    />
  );
}
```

#### Через useEntitiesTableState + useEntitiesTableProps

```tsx
import {
  ColumnDefinition,
  getRowActionsColumnDef,
  getStatusColumnDef,
  ServerTable,
  STATUS_APPEARANCE,
  useEntitiesTableProps,
  useEntitiesTableState,
} from '@ds/table';

type Entity = {
  id: string;
  name: string;
  status: 'Active' | 'Paused';
  owner: string;
};

const ENTITIES: Entity[] = [
  { id: 'e-1', name: 'Compute cluster', status: 'Active', owner: 'Anna' },
  { id: 'e-2', name: 'Object storage', status: 'Paused', owner: 'Boris' },
  { id: 'e-3', name: 'CDN edge', status: 'Active', owner: 'Vera' },
];

const columnDefinitions: ColumnDefinition<Entity>[] = [
  getStatusColumnDef({
    accessorKey: 'status',
    header: 'Status',
    size: 120,
    mapStatusToAppearance: value => (value === 'Active' ? STATUS_APPEARANCE.Green : STATUS_APPEARANCE.Yellow),
    renderDescription: value => String(value),
  }),
  { id: 'name', accessorKey: 'name', header: 'Name', enableSorting: true },
  { id: 'owner', accessorKey: 'owner', header: 'Owner', enableSorting: true },
  getRowActionsColumnDef({
    actionsGenerator: cell => [{ content: { label: `Open ${cell.row.original.name}` }, onClick: () => {} }],
  }),
];

function useEntitiesQuery({
  params,
}: {
  params: { offset: number; limit: number; search?: string; ordering?: string };
}) {
  const normalizedSearch = params.search?.trim().toLowerCase() ?? '';
  const filtered = normalizedSearch
    ? ENTITIES.filter(entity => entity.name.toLowerCase().includes(normalizedSearch))
    : ENTITIES;

  return {
    data: {
      total: filtered.length,
      data: filtered.slice(params.offset, params.offset + params.limit),
    },
    isLoading: false,
    isFetching: false,
    isError: false,
    isSuccess: true,
    refetch: () => {},
  };
}

export function EntitiesTableWithHook() {
  const tableState = useEntitiesTableState({ defaultLimit: 5 });
  const params = { params: tableState.paginationParams } as {
    params: { offset: number; limit: number; search?: string; ordering?: string };
  };
  const query = useEntitiesQuery(params);

  const tableProps = useEntitiesTableProps({
    input: {
      id: 'entities-table-with-hook',
      columnDefinitions,
      searchPlaceholder: 'Search entities',
      getRowId: (entity: Entity) => entity.id,
    },
    tableState,
    query,
  });

  return <ServerTable {...tableProps} />;
}
```

#### С серверными фильтрами

```tsx
import { FiltersState } from '@ds/chips';
import {
  ColumnDefinition,
  EntitiesTable,
  getRowActionsColumnDef,
  getStatusColumnDef,
  STATUS_APPEARANCE,
} from '@ds/table';

type Entity = {
  id: string;
  name: string;
  status: 'Active' | 'Paused' | 'Archived';
  service: string;
};

type QueryParams = FiltersState & {
  params: { offset: number; limit: number; search?: string; ordering?: string };
  single?: string;
};

const ENTITIES: Entity[] = [
  { id: 'e-1', name: 'Compute cluster', status: 'Active', service: 'compute' },
  { id: 'e-2', name: 'Object storage', status: 'Paused', service: 'storage' },
  { id: 'e-3', name: 'CDN edge', status: 'Archived', service: 'cdn' },
];

const columnDefinitions: ColumnDefinition<Entity>[] = [
  getStatusColumnDef({
    accessorKey: 'status',
    header: 'Status',
    size: 120,
    mapStatusToAppearance: value => {
      if (value === 'Active') return STATUS_APPEARANCE.Green;
      if (value === 'Paused') return STATUS_APPEARANCE.Yellow;
      return STATUS_APPEARANCE.Neutral;
    },
    renderDescription: value => String(value),
  }),
  { id: 'name', accessorKey: 'name', header: 'Name', enableSorting: true },
  { id: 'service', accessorKey: 'service', header: 'Service', enableSorting: true },
  getRowActionsColumnDef({
    actionsGenerator: cell => [{ content: { label: `Open ${cell.row.original.name}` }, onClick: () => {} }],
  }),
];

function useEntitiesQuery(queryProps: QueryParams) {
  const { params, single } = queryProps;
  const filtered = ENTITIES.filter(entity => {
    const matchesSearch = !params.search || entity.name.toLowerCase().includes(params.search.toLowerCase());
    const matchesStatus = !single || entity.status.toLowerCase() === single.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return {
    data: {
      total: filtered.length,
      data: filtered.slice(params.offset, params.offset + params.limit),
    },
    isLoading: false,
    isFetching: false,
    isError: false,
    isSuccess: true,
    refetch: () => {},
  };
}

export function EntitiesTableWithFilters() {
  return (
    <EntitiesTable<Entity, QueryParams>
      id='entities-table-with-filters'
      queryFn={useEntitiesQuery}
      columnDefinitions={columnDefinitions}
      defaultLimit={5}
      searchPlaceholder='Search entities'
      getRowId={entity => entity.id}
      columnFilters={{
        filters: [
          {
            id: 'single',
            type: 'single',
            label: 'Status',
            pinned: true,
            options: [
              { value: 'active', label: 'Active' },
              { value: 'paused', label: 'Paused' },
              { value: 'archived', label: 'Archived' },
            ],
          },
        ],
      }}
    />
  );
}
```

### Props

При обновлении проверьте обёртки, которые расширяют `EntitiesTableProps` или `ToEntitiesTablePropsInput`. Оба типа теперь объединяют варианты `pageRows` и `allRows`. Замените `interface extends` на пересечение типов, как в **примере миграции ServerTable**.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `autoResetPageIndex` | `boolean` | `false` | Автоматический сброс пагинации к первой странице при изменении данных/фильтров/сортировки |
| `bulkActions` | `BulkAction[]` | — | Массовые действия. Во встроенных режимах обработчик получает выбранные строки в области счётчика и функцию снятия выбора в этой области. |
| `cardColumns` | `number` | — | Желаемое число колонок карточного вида (`view='cards'`). <br/> На широком контейнере рисуется ровно столько колонок; при сужении сетка <br/> схлопывается до меньшего числа (порог — `cardMinWidth`). Без пропа число <br/> колонок определяется только шириной контейнера и `cardMinWidth` (auto-fill). |
| `cardMinWidth` | `number` | `320` | Минимальная ширина карточки в `view='cards'`, px. Порог, ниже которого <br/> колонки схлопываются. Карточка ужимается до ширины контейнера, если он уже. |
| `className` | `string` | — | CSS-класс |
| `columnDefinitions` | `ColumnDefinition<T>[]` | — | Определение внешнего вида и функционала колонок |
| `columnFilters` | `(Omit<ChipChoiceRowProps<P>, "data-test-id" \| "size"> & { open?: boolean; initialOpen?: boolean; onOpenChange?(isOpen: boolean): void; } & { ...; }) \| undefined` | — | Фильтры |
| `columnVirtualizerInstanceRef` | `MutableRefObject<ColumnVirtualizer>` | — | Ref на инстанс column-virtualizer'а для управления прокруткой снаружи |
| `columnVirtualizerOptions` | `Partial<VirtualizerOptions<HTMLElement, Element>>` | — | Дополнительные параметры column-virtualizer'а (`@tanstack/react-virtual`). <br/> Переопределяют дефолты (overscan=3). |
| `copyPinnedRows` | `boolean` | `false` | Параметр отвечает за сохранение закрепленных строк в теле таблицы |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `dataFiltered` | `boolean` | — | Флаг, показывающий что данные были отфильтрованы при пустых данных |
| `defaultLimit` | `number` | — |  |
| `defaultOffset` | `number` | — |  |
| `defaultSearch` | `string` | — |  |
| `defaultSort` | `SortingState` | — |  |
| `defaultView` | `"cards"` \| `"table"` | `'table' (на mobile — `cards`)` | Начальный режим отображения (uncontrolled). <br/> Если не задан — дефолт по раскладке: `table` на desktop, `cards` на mobile (`TABLE_LAYOUT_PRESETS`). |
| `enableColumnVirtualization` | `boolean` | `false` | Включает виртуализацию колонок (windowing по горизонтали). <br/> Рекомендуется при > 30 видимых колонок. Несовместимо с `view='cards'`. <br/> Pinned-колонки (left/right) всегда отрисовываются вне зависимости от настройки. |
| `enableFuzzySearch` | `boolean` | — | Включить нечеткий поиск |
| `enableRowVirtualization` | `boolean` | `false` | Включает виртуализацию строк (windowing по вертикали). <br/> Рекомендуется при > 200 строк. Несовместимо с `view='cards'` — при картах игнорируется. <br/> 🔴 Требует `size` у колонок: виртуализованные строки позиционируются абсолютно и не участвуют в <br/> расчёте внутренней ширины, поэтому колонка без `size` делит ширину контейнера поровну с <br/> остальными вместо растягивания по содержимому. |
| `enableSelectPinned` | `boolean` | `false` | Параметр отвечает за чекбокс выбора закрепленных строк |
| `errorDataState` | `EmptyStateProps` | — | Экран при ошибке запроса |
| `expanding` | `{ getSubRows: (element: T) => T[]; expandingColumnDefinition: TreeColumnDefinitionProps<T>; initialState?: ExpandedState; state?: ExpandedState \| undefined; onChange?(state: ExpandedState): void; } \| undefined` | — | Общие настройки раскрывающихся (tree) строк: `getSubRows`, `expandingColumnDefinition`, <br/> `initialState`, `state`, `onChange`. |
| `exportSettings` | `ExportSettings<T>` | — | Форматы экспорта в тулбаре. Обработчик onExport имеет приоритет. |
| `fullWidth` | `boolean` | `true` | Растягивать таблицу на всю ширину контейнера. <br/> При `false` ширина определяется суммой колонок (лучше всего, когда у всех колонок задан `size` / `width`). <br/> Явный проп = desktop-значение; на mobile всегда `true` (`TABLE_LAYOUT_PRESETS`). |
| `getRowBackgroundColor` | `((data: T) => TableRowColor)` | — | Функция определения цвета фона строки по её данным. <br/> Работает только в `view='table'` — карточки (`view='cards'`) не тонируются. <br/> @param data данные строки <br/> @returns цвет фона строки или `undefined` |
| `getRowId` | `((originalRow: T, index: number, parent?: Row<T>) => string)` | — | Стабильный уникальный ID строки. <br/> Обязателен в режиме `allRows`. |
| `hasMore` | `undefined` | — |  |
| `headerRowBackgroundColor` | `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"red"` \| `"violet"` \| `"yellow"` | — | Accent-тон фона строки заголовков колонок (`tableHeadLine`). <br/> Работает только в `view='table'`. |
| `headlineId` | `string` | — | Id колонки, чей рендер используется как заголовок карточки в режиме `view='cards'`. <br/> Имеет смысл только при `view='cards'`. |
| `id` | `string` | — |  |
| `infiniteLoading` | `undefined` | — |  |
| `keepPinnedRows` | `boolean` | `false` | Параметр отвечает за отображение закрепленных строк на всех страницах таблицы |
| `layoutPresets` | `Partial<Record<LayoutType, Partial<TableLayoutDefaults>>>` | — | Override дефолтов адаптива для этого инстанса (`mergePresets` поверх `TABLE_LAYOUT_PRESETS`). <br/> `stickyControls` в пресете tier'а заменяет DS-объект целиком — указывайте все нужные поля. <br/> Escape-hatch: обычно не нужен — DS-пресет применяется автоматически по `AdaptiveProvider`. |
| `loadMoreTrigger` | `undefined` | — |  |
| `manualFiltering` | `boolean` | `false, в ServerTable и EntitiesTable — true` |  |
| `manualPagination` | `boolean` | `false, в ServerTable и EntitiesTable — true` |  |
| `manualSorting` | `boolean` | `false, в ServerTable и EntitiesTable — true` |  |
| `moreActions` | `Action[]` | — | Элементы выпадающего списка кнопки с действиями |
| `noDataState` | `EmptyStateProps` | — | Экран при отсутствии данных |
| `noResultsState` | `EmptyStateProps` | — | Экран при отсутствии результатов поиска или фильтров |
| `onExport` | `((rows: T[]) => void)` | — | Обработчик экспорта строк текущей страницы в порядке отображения, включая закреплённые. |
| `onLoadMore` | `undefined` | — |  |
| `onPaginationOrDataChange` | `((data: T[]) => void)` | — |  |
| `onQuerySuccess` | `(() => void)` | — |  |
| `onRowClick` | `RowClickHandler<T>` | — | Колбэк клика по строке |
| `onViewChange` | `((view: View) => void)` | — | Колбэк на смену режима отображения |
| `queryFn` | `EntityQueryFn<P, T>` | — |  |
| `queryProps` | `Omit<P, "params">` | — |  |
| `ref` | `Ref<EntitiesTableHandle<T>>` | — |  |
| `renderCard` | `((context: RenderCardContext<T>) => ReactNode)` | — | Кастомный рендер карточки в `view='cards'`. Получает контекст с tanstack <br/> `row` / `table` и `defaultRender` (готовый элемент дефолтной карточки — <br/> можно обернуть). Возврат заменяет дефолтную карточку. |
| `rowAutoHeight` | `boolean` | — |  |
| `rowPinning` | `Pick<RowPinningState, "top">` | `{ top: [] }` | Определение, какие строки должны быть закреплены в таблице |
| `rowSelection` | `RowSelection<T> \| ServerRowSelection<T>` | — | В `pageRows` доступны одиночный и множественный выбор. <br/> В `allRows` сервис передаёт `state`, `onChange`, `selectedCount` и `totalCount`. |
| `rowVirtualizerInstanceRef` | `MutableRefObject<RowVirtualizer>` | — | Ref на инстанс row-virtualizer'а для управления прокруткой снаружи |
| `rowVirtualizerOptions` | `Partial<VirtualizerOptions<HTMLElement, Element>>` | — | Дополнительные параметры row-virtualizer'а (`@tanstack/react-virtual`). <br/> Переопределяют дефолты (overscan=10, estimateSize=40). |
| `scrollContainerRef` | `RefObject<HTMLElement>` | — | Ссылка на контейнер, который скроллится |
| `scrollRef` | `Ref<HTMLElement>` | — | Ссылка на элемент, обозначающий самый конец прокручиваемого списка |
| `searchPlaceholder` | `string` | — |  |
| `showDataView` | `boolean` | `false` | Показывать переключатель вида (таблица/карточки) в тулбаре. <br/> Управляет только видимостью тоггла; сам вид задаётся `view` / `defaultView`. <br/> По умолчанию тоггла нет — таблица показывает один вид (`defaultView` либо <br/> адаптивный дефолт). Включите `showDataView`, чтобы дать пользователю <br/> переключать table/cards. |
| `stickyControls` | `StickyControls` | — | Sticky-хром при скролле страницы: при `enabled: true` тулбар и пагинация липнут к верху/низу <br/> viewport, в table-view заголовок колонок — под тулбаром; тело растёт по контенту. <br/> При `enabled: false` все блоки идут сплошным потоком без sticky. <br/> Дефолты: desktop — `enabled: false` (offsets не применяются); <br/> mobile — `{ enabled: true, offsetTop: 0, offsetBottom: 0 }` (`TABLE_LAYOUT_PRESETS`); <br/> `backgroundPredefined` — `neutralBackground1Level` на всех раскладках. <br/> Явный проп = desktop-значение; mobile-override — `layoutPresets.mobile`. <br/> @example `stickyControls={{ enabled: true, offsetTop: 64 }}` — sticky на desktop, app header 64px. |
| `suppressHeader` | `boolean` | — | Отключение хедера таблицы; в режиме `view='cards'` скрывает подписи-заголовки полей карточки |
| `suppressPagination` | `boolean` | `false` | Отключение пагинации |
| `suppressRowHover` | `boolean` | — | Отключает подсветку строк при наведении в табличном виде. |
| `suppressSearch` | `boolean` | `false` | Отключение поиска |
| `suppressToolbar` | `boolean` | `false` | Отключение тулбара |
| `toolbarAfter` | `ReactNode` | — | Дополнительный слот в `Toolbar` после строки поиска |
| `toolbarCheckBoxMode` | `"allRows"` \| `"pageRows"` | `pageRows` | `pageRows` учитывает доступные строки текущей страницы. <br/> В `allRows` выбором на нескольких страницах управляет сервис. |
| `view` | `"cards"` \| `"table"` | `'table' (на mobile — `cards`)` | Режим отображения таблицы (controlled). <br/> `table` — классическая сетка; `cards` — карточки (заголовок берётся из колонки `headlineId`). <br/> Переключатель вида в тулбаре включается отдельным пропом `showDataView`. |

### Смотри также

- **`ServerTable`** — таблица с ручной загрузкой страниц.
