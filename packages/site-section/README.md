# SectionBasic

`@ds/site-section` — Базовая секция сайта — заголовок, вкладки, фильтры, произвольный контент и футер с пагинацией и кнопкой «Показать еще».

Базовая секция страницы сайта. Задаёт фоны, отступы и вертикальный ритм, собирает типовые блоки по данным: заголовок, вкладки, фильтры и футер. Содержимое между фильтрами и футером передаётся через `children`.

## Когда использовать

- Типовой блок лендинга или каталога: заголовок, контент, «Показать еще».
- Список с переключением вкладками и фильтрацией по полям.

Когда **не** нужен:

- Вёрстка внутри приложения консоли:
  - используйте компоненты `@ds/uikit-product-*`.

## Анатомия

У секции два фона:

- внешний — во всю ширину экрана;
- блок — по ширине `container`, по центру внешнего фона. В блоке лежит всё содержимое.

Блоки содержимого сверху вниз, каждый рендерится только при наличии данных:

- Заголовок — `SectionTitle` из `@ds/site-section-title`, тип `descriptionRight`: `description` справа от `title` на desktop и под ним на tablet/mobile. Строки могут содержать HTML-разметку (рендерятся через `@ds/site-rich-text`, который очищает HTML от XSS).
- Вкладки — `tabBarItems`, рендерятся как `TabsSegmented` из `@ds/site-tabs-segmented`. Выбор:
  - без `tabBarValue` хранится внутри секции, изначально — `defaultTabBarValue` или первая доступная вкладка;
  - с `tabBarValue` + `onTabBarChange` управляется снаружи, например из параметра URL `?tab=ai`.
- Фильтры — `filterItems`, поля `FieldSelect` размера `l`. Делят ширину поровну и переносятся на новую строку.
- Контент — `children`.
- В футере можно разместить пагинацию `pagination`, действия `buttons` и кнопку `moreButton`. Текст `moreButton` по умолчанию — «Показать еще» из локали пакета.

### Container (обязательный)

Временная настройка на период редизайна: задаётся явно в каждом месте использования.

- `new` — целевой вид: блок до 1824 px, отступы меньше.
- `old` — визуальная совместимость со страницами до редизайна: блок до 1408 px (контент 1216 px), отступы как в прежней секции.

### Фоны

У секции два слоя, у каждого своя тема и заливка:

- `background` — внешний слой во всю ширину экрана (Figma `sectionBackground`):
  - `theme` — тема слоя. Не задана — тема страницы.
  - `fill` — заливка из `SECTION_BACKGROUND_FILL` (default `neutralBackground`).
- `containerBackground` — блок по ширине `container`, в нём всё содержимое (Figma `contentWrapper` + `bgLocal`):
  - `theme` — тема блока и содержимого. Не задана — тема внешнего слоя.
  - `type` — вид заливки (default `bg`).

`theme` принимает те же оси, что `ChildThemeProvider` из `@ds/theme` (`colorScheme`, `brand` и другие), поэтому блок может быть тёмным на светлом фоне и наоборот.

Заливка блока по `type`:

- `bg` — подложка из `SECTION_BACKGROUND_FILL`, поле `fill` (default `neutralBackground`).
- `image` — картинка во весь блок, поле `src`. Картинка декоративная и кадрируется по размеру блока.
- `accent` — акцентный цвет бренда.

Значения `SECTION_BACKGROUND_FILL`:

- `neutralBackground` — нейтральный фон страницы.
- `neutralBackground1Level` — светлая нейтральная подложка.
- `primaryBackground`, `redBackground`, `orangeBackground`, `yellowBackground`, `greenBackground`, `blueBackground`, `violetBackground`, `pinkBackground` — цветные подложки.
- `transparent`, `decorTransparent` — прозрачные подложки.

### Тег заголовка (default `h2`)

`titleTag` — `h1`, `h2`, `h3` или `h4`.

## Установка

```bash
pnpm add @ds/site-section
```

```ts
import { SectionBasic } from '@ds/site-section';
```

## Примеры использования

### Заголовок и контент

title, description и children

```tsx
import { SectionBasic } from '@ds/site-section';

export function TitleAndContent() {
  return (
    <SectionBasic container='new' title='Облачные сервисы' description='Инфраструктура, данные и AI в одном облаке.'>
      <p>Произвольный контент секции: карточки, сетка, карусель.</p>
    </SectionBasic>
  );
}
```

### Вкладки и фильтры

tabBarItems и filterItems

```tsx
import { SectionBasic } from '@ds/site-section';
import { useState } from 'react';

const TABS = [
  { value: 'infrastructure', label: 'Создание инфраструктуры' },
  { value: 'data', label: 'Данные' },
  { value: 'ai', label: 'Искусственный интеллект' },
];

const ITEMS = [
  { id: 'all', content: { label: 'Все' } },
  { id: 'popular', content: { label: 'Популярные' } },
  { id: 'new', content: { label: 'Новые' } },
];

export function TabsAndFilters() {
  const [category, setCategory] = useState('all');

  return (
    <SectionBasic
      container='new'
      title='Каталог'
      tabBarItems={TABS}
      filterItems={[
        {
          id: 'category',
          label: 'Категория',
          items: ITEMS,
          value: category,
          onChange: value => setCategory(String(value ?? 'all')),
        },
      ]}
    >
      <p>Выбрана категория: {category}</p>
    </SectionBasic>
  );
}
```

### Вкладка из URL

tabBarValue и onTabBarChange

```tsx
import { SectionBasic } from '@ds/site-section';
import { useState } from 'react';

const TABS = [
  { value: 'infrastructure', label: 'Создание инфраструктуры' },
  { value: 'data', label: 'Данные' },
  { value: 'ai', label: 'Искусственный интеллект' },
];

export function ControlledTabs() {
  // На странице начальное значение берётся из параметра URL, например `/catalog?tab=ai`.
  const [tab, setTab] = useState('ai');

  return (
    <SectionBasic container='new' title='Каталог' tabBarItems={TABS} tabBarValue={tab} onTabBarChange={setTab}>
      <p>Выбрана вкладка: {tab}</p>
    </SectionBasic>
  );
}
```

### Футер

pagination и moreButton

```tsx
import { SectionBasic } from '@ds/site-section';
import { useState } from 'react';

export function Footer() {
  const [page, setPage] = useState(1);
  const [shown, setShown] = useState(3);

  return (
    <SectionBasic
      container='new'
      title='Новости'
      pagination={{ total: 5, page, onChange: setPage }}
      moreButton={{ onClick: () => setShown(count => count + 3) }}
    >
      <p>
        Страница {page}, показано новостей: {shown}
      </p>
    </SectionBasic>
  );
}
```

### Тёмный блок на светлом фоне

background.theme и containerBackground.theme

```tsx
import { SectionBasic } from '@ds/site-section';

export function ContainerTheme() {
  return (
    <SectionBasic
      container='new'
      background={{ theme: { colorScheme: 'light' } }}
      containerBackground={{ type: 'bg', theme: { colorScheme: 'dark' } }}
      title='Облачные сервисы'
      description='Блок по ширине container тёмный, внешний фон остаётся светлым.'
      tabBarItems={[
        { value: 'infrastructure', label: 'Инфраструктура' },
        { value: 'data', label: 'Данные' },
      ]}
    >
      <p>Контент секции</p>
    </SectionBasic>
  );
}
```

### Акцентный блок

containerBackground={{ type: 'accent' }}

```tsx
import { SectionBasic } from '@ds/site-section';

export function AccentContainer() {
  return (
    <SectionBasic
      container='new'
      containerBackground={{ type: 'accent' }}
      title='Облачные сервисы'
      description='Блок по ширине container залит акцентным цветом бренда.'
    >
      <p>Контент секции</p>
    </SectionBasic>
  );
}
```

### Заливки слоёв

background.fill и containerBackground.fill

```tsx
import { SectionBasic } from '@ds/site-section';

export function BackgroundFill() {
  return (
    <SectionBasic
      container='new'
      background={{ fill: 'blueBackground' }}
      containerBackground={{ type: 'bg', fill: 'neutralBackground1Level' }}
      title='Облачные сервисы'
      description='Голубой внешний фон и светлая подложка блока.'
    >
      <p>Контент секции</p>
    </SectionBasic>
  );
}
```

### Совместимость со страницами до редизайна

container='old'

```tsx
import { SectionBasic } from '@ds/site-section';

export function OldContainer() {
  return (
    <SectionBasic container='old' title='Облачные сервисы' description='Отступы и ширина страниц до редизайна.'>
      <p>Контент секции</p>
    </SectionBasic>
  );
}
```

## Props

**SectionBasicProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `buttons` | `SectionMoreButton` | — | Действия внизу секции. Кнопки идут в порядке массива и переносятся на узких экранах. |
| `children` | `ReactNode` | — | Содержимое секции между фильтрами и футером. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | `{ type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg }` | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultTabBarValue` | `string` | — | Изначально выбранная вкладка (uncontrolled). |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `filterItems` | `CustomOptionProps` \| `DroplistAdaptiveProps` \| `DroplistListProps` \| `DroplistMobileSlots` \| `EmptyState` \| `FieldSelectDecoratorProps` \| `FieldSelectProps` \| `PublicListContextType` \| `ScrollProps` \| `SelectionState` | — | Поля-фильтры под вкладками. Рендерятся как `FieldSelect` размера `l`. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `moreButton` | `SectionMoreButton` | — | Кнопка «Показать еще» в футере. |
| `onTabBarChange` | `((value: string) => void)` | — | Колбэк выбора вкладки: значение `value` выбранного элемента `tabBarItems`. |
| `pagination` | `PaginationProps` | — | Пагинация в футере. |
| `tabBarItems` | `TabsSegmentedItem` | — | Вкладки под заголовком. Без `tabBarValue` / `defaultTabBarValue` изначально выбрана первая доступная. |
| `tabBarValue` | `string` | — | Выбранная вкладка (controlled), например из параметра URL `?tab=ai`. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | — | Тег заголовка. |
| `titleType` | `"centered"` \| `"descriptionRight"` \| `"descriptionUnderTitle"` \| `"small"` | — | Раскладка заголовка. |

#### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionMoreButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | CSS-класс кнопки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Ссылка. Если задана, кнопка рендерится как `<a>`. |
| `label` | `string \| undefined` | — | Текст кнопки. По умолчанию — «Показать еще» из локали пакета. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Колбэк клика. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть ссылку. Применяется при заданном `href`. |

## Смотри также

- **SectionMedia** — секция с изображением или видео.
- **SectionStats** — секция с цифрами на акцентной карточке.
- **SectionTable** — секция с таблицей.
- **SectionContent** — текст и кнопка рядом с изображением или видео.
- **SectionContentList** — список пунктов рядом с медиа.
- **SectionContentTabs** — вкладки с изображением или видео для каждого пункта.
- **SectionExperts** — карусель карточек экспертов.
- **SectionPartners** — истории партнёров с выбором по логотипу.
- **SectionCaseCarousel** — карусель кейсов клиентов.
- **SectionRelationsCarousel** — карусель связанных мероприятий, статей и курсов.
## Адаптивность

Раскладка читается из `AdaptiveProvider` (`@ds/adaptive`), пропа `layoutType` нет.

Отступы по раскладке и `container` (внешние — вокруг блока, внутренние — внутри блока, по вертикали / по горизонтали):

| Раскладка                 | `new`: внешние / внутренние | `old`: внешние / внутренние | Шаг между блоками |
| ------------------------- | --------------------------- | --------------------------- | ----------------- |
| `desktop`, `desktopSmall` | 24 / 16 и 48 / 32           | 0 / 16 и 56 / 96            | 40                |
| `tablet`                  | 16 / 8 и 24 / 16            | 0 / 16 и 40 / 24            | 32                |
| `mobile`                  | 16 / 0 и 24 / 16            | 0 / 0 и 32 / 16             | 24                |

Вкладки на desktop — размер `l`, на tablet и mobile — `m`. Типографика заголовка — в документации `@ds/site-section-title`.

## SectionAccordion

Секция сайта с аккордеоном. Пункт — заголовок и описание, по умолчанию можно открыть несколько.

Секция с вопросами и ответами. Ширину и отступы задаёт `container`, как в `SectionBasic`. По умолчанию используется `new`. Пункт — `title` и `description`: строка описания это HTML из CMS, компонент рисует её через `RichText`. По умолчанию открыто может быть несколько пунктов. Изначально открытые задаются `expandedDefault` — тем же значением, что `id` пункта: `accordion-item-${title}-${index}`.

По умолчанию описание секции расположено справа от заголовка на широком экране. При `titleType="descriptionUnderTitle"` оно отображается под заголовком на всех экранах.

### Props

**SectionAccordionProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | `new` | Ширина и отступы секции. По умолчанию `new`. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание секции. |
| `expandedDefault` | `string \| string[]` | — |  |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `items` | `SectionAccordionItem` | — | Пункты аккордеона. |
| `onExpandedChange` | `((value: string[]) => void) \| ((value: string) => void) \| undefined` | — |  |
| `selectionMode` | `"multiple"` \| `"single"` | `multiple` |  |
| `title` | `string` | — | Заголовок секции. |
| `titleType` | `"centered"` \| `"descriptionRight"` \| `"descriptionUnderTitle"` \| `"small"` | — | Расположение описания относительно заголовка. |

##### Related types

**SectionAccordionItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `description` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — |  |
| `onClick` | `(() => void) \| undefined` | — |  |
| `title` | `string` | — |  |

- `SectionContainer` = `"new"` \| `"old"`

## SectionExperts

Секция сайта с каруселью карточек экспертов.

Секция с карточками экспертов внутри `SectionBasic`. Ширину и фон задают `container`, `background` и `containerBackground`. Карточка — фото, имя и фамилия одной строкой и должность. Длинное имя переносится. Карточка шириной 290px, между карточками 4px. Сколько их видно, зависит от ширины карусели: на широком экране четыре и край следующей, на планшете две и край, на телефоне одна и край. Если места меньше 290px, карточка сужается. На tablet и mobile стрелок нет, страницы переключаются свайпом и точками пагинации. На desktop стрелки есть. Без `image` или при ошибке загрузки — плитка с заглушкой.

Если все карточки помещаются на одной странице, карусель скрывает пагинацию.

### Props

**SectionExpertsProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `items` | `SectionExpert` | — | Карточки экспертов. |
| `title` | `string` | — | Заголовок секции. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionExpert**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `image` | `string \| undefined` | — | URL фотографии. Без значения или при ошибке загрузки — плитка с заглушкой. |
| `name` | `string` | — | Имя. |
| `position` | `string` | — | Должность. |
| `surname` | `string` | — | Фамилия. |

## SectionMedia

Секция сайта с заголовком и изображением или встроенным видео.

Композиция `SectionBasic` и `SiteImage` или `SiteVideo` из `@ds/site-media`. Поддерживает все настройки `SectionBasic`, включая вкладки, фильтры, пагинацию и кнопку «Показать еще». Содержимое задаётся через `media` вместо `children`.

### Когда использовать

Для самостоятельного раздела сайта с одним медиаобъектом.

### Анатомия

#### Media.type

- `image` — `src`, обязательный `alt`, опциональный `loading`.
- `video` — `src`, опциональная обложка `poster` и параметры проигрывания.

#### Container (обязательный)

- `new` — целевая геометрия макета.
- `old` — совместимость с прежними секциями.

### Примеры использования

```tsx
<SectionMedia
  container='new'
  title='Видеопрезентация'
  media={{ type: 'video', src: '/presentation.mp4', poster: '/presentation.webp' }}
/>
```

### Props

**SectionMediaProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `buttons` | `SectionMoreButton` | — | Действия внизу секции. Кнопки идут в порядке массива и переносятся на узких экранах. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultTabBarValue` | `string` | — | Изначально выбранная вкладка (uncontrolled). |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `filterItems` | `CustomOptionProps` \| `DroplistAdaptiveProps` \| `DroplistListProps` \| `DroplistMobileSlots` \| `EmptyState` \| `FieldSelectDecoratorProps` \| `FieldSelectProps` \| `PublicListContextType` \| `ScrollProps` \| `SelectionState` | — | Поля-фильтры под вкладками. Рендерятся как `FieldSelect` размера `l`. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `media` | `SectionMediaContent` \| `VideoPlayerProps` | — | Изображение или видео. Медиа занимает ширину содержимого секции с пропорцией 16:9. |
| `moreButton` | `SectionMoreButton` | — | Кнопка «Показать еще» в футере. |
| `onError` | `(() => void)` | — | Вызывается при ошибке загрузки или воспроизведения видео. |
| `onPlay` | `(() => void)` | — | Вызывается один раз при начале воспроизведения. При смене src может вызваться снова. |
| `onTabBarChange` | `((value: string) => void)` | — | Колбэк выбора вкладки: значение `value` выбранного элемента `tabBarItems`. |
| `pagination` | `PaginationProps` | — | Пагинация в футере. |
| `tabBarItems` | `TabsSegmentedItem` | — | Вкладки под заголовком. Без `tabBarValue` / `defaultTabBarValue` изначально выбрана первая доступная. |
| `tabBarValue` | `string` | — | Выбранная вкладка (controlled), например из параметра URL `?tab=ai`. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | — | Тег заголовка. |
| `titleType` | `"centered"` \| `"descriptionRight"` \| `"descriptionUnderTitle"` \| `"small"` | — | Раскладка заголовка. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

- `SectionMediaContent` = `(Pick<SiteImageProps, "loading" | "src" | "alt"> & { type: typeof MEDIA_TYPE.Image; preserveAspectRatio?: boolean; }) | (VideoPlayerProps & { type: typeof MEDIA_TYPE.Video; })`

**SectionMoreButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | CSS-класс кнопки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Ссылка. Если задана, кнопка рендерится как `<a>`. |
| `label` | `string \| undefined` | — | Текст кнопки. По умолчанию — «Показать еще» из локали пакета. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Колбэк клика. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть ссылку. Применяется при заданном `href`. |

### Адаптивность

Три раскладки наследуются от `AdaptiveProvider`. Отступы и типографику задаёт `SectionBasic`. По умолчанию изображение заполняет область 16:9. Для схем и иллюстраций задайте `media.preserveAspectRatio`, чтобы сохранить исходные пропорции. Форс раскладки задаётся контекстом с согласованной платформой темы. На tablet сохранена типографика `SectionTitle` из репозитория (32/40 px): итоговая секция на 4 px выше макета.

## SectionTable

Секция сайта с таблицей — SectionBasic и Table из @ds/table без тулбара и пагинации.

Секция с таблицей. Основа — `SectionBasic`: заголовок, вкладки, фильтры, фоны и футер секции. В содержимом — `Table` из `@ds/table` без тулбара и пагинации. На узкой ширине таблица остаётся сеткой и скроллится по горизонтали.

### Когда использовать

- Прайс, сравнение конфигураций, список зон: заголовок секции и таблица с колонками.
- Та же секция, что `SectionBasic`, когда содержимое — таблица, а не произвольный `children`.

Когда **не** нужен:

- Таблица в консоли с выбором строк, тулбаром и серверной пагинацией:
  - используйте `@ds/table` напрямую.
- Секция без таблицы:
  - используйте `SectionBasic` и передайте содержимое в `children`.

### Анатомия

Основа совпадает с `SectionBasic`. Заголовок по умолчанию с `titleType="descriptionUnderTitle"`: описание под заголовком. Вместо `children` секция принимает колонки и строки.

- `columnDefinitions` — колонки `Table`: шапка и ячейки строк.
- `headerRowBackgroundColor` — фон шапки. По умолчанию `neutral`.
- `suppressHeader` скрывает шапку таблицы. Первая строка данных остаётся видимой.
- `rowAutoHeight` подбирает высоту строк и шапки по содержимому ячеек.
- `data` — все строки для отображения. При пагинации секции передаются строки текущей страницы.
- `caption` — подпись под таблицей. Без пропа не рендерится.
- `getRowId` — стабильный идентификатор строки.

Тулбар, футер и пагинация таблицы выключены. Пагинация секции по-прежнему задаётся пропом `pagination`. Вид зафиксирован как сетка на desktop, tablet и mobile.

#### Container (обязательный)

- `new` — целевой вид секции.
- `old` — ширина и отступы страниц до редизайна.

### Примеры использования

#### Заголовок и таблица

title, description, columnDefinitions и data

```tsx
import { SectionTable } from '@ds/site-section';
import { ColumnDefinition } from '@ds/table';

type Row = { name: string; cpu: string; price: string };

const COLUMN_DEFINITIONS: ColumnDefinition<Row>[] = [
  { id: 'name', accessorKey: 'name', header: 'Конфигурация', size: 220 },
  { id: 'cpu', accessorKey: 'cpu', header: 'vCPU', size: 120 },
  { id: 'price', accessorKey: 'price', header: 'Цена', size: 140, align: 'right', headerAlign: 'right' },
];

const DATA: Row[] = [
  { name: 'Standard-2', cpu: '4', price: '2 400 ₽' },
  { name: 'Standard-4', cpu: '8', price: '4 800 ₽' },
  { name: 'Memory-4', cpu: '4', price: '6 200 ₽' },
];

export function TableWithTitle() {
  return (
    <SectionTable
      container='new'
      title='Тарифы'
      description='Сравнение конфигураций виртуальных машин.'
      columnDefinitions={COLUMN_DEFINITIONS}
      data={DATA}
    />
  );
}
```

#### Подпись под таблицей

caption

```tsx
import { SectionTable } from '@ds/site-section';
import { ColumnDefinition } from '@ds/table';

type Row = { name: string; region: string };

const COLUMN_DEFINITIONS: ColumnDefinition<Row>[] = [
  { id: 'name', accessorKey: 'name', header: 'Зона', size: 240 },
  { id: 'region', accessorKey: 'region', header: 'Регион', size: 200 },
];

const DATA: Row[] = [
  { name: 'ru-central1-a', region: 'Москва' },
  { name: 'ru-central1-b', region: 'Москва' },
  { name: 'ru-central2-a', region: 'Санкт-Петербург' },
];

export function TableCaption() {
  return (
    <SectionTable
      container='new'
      title='Зоны доступности'
      columnDefinitions={COLUMN_DEFINITIONS}
      data={DATA}
      caption='Список зон, в которых можно разместить ресурсы.'
    />
  );
}
```

#### Секция до редизайна

container='old'

```tsx
import { SectionTable } from '@ds/site-section';
import { ColumnDefinition } from '@ds/table';

type Row = { service: string; status: string };

const COLUMN_DEFINITIONS: ColumnDefinition<Row>[] = [
  { id: 'service', accessorKey: 'service', header: 'Сервис', size: 280 },
  { id: 'status', accessorKey: 'status', header: 'Статус', size: 160 },
];

const DATA: Row[] = [
  { service: 'Compute', status: 'Доступен' },
  { service: 'Object Storage', status: 'Доступен' },
  { service: 'Managed Kubernetes', status: 'Доступен' },
];

export function TableOldContainer() {
  return <SectionTable container='old' title='Сервисы' columnDefinitions={COLUMN_DEFINITIONS} data={DATA} />;
}
```

### Props

**SectionTableProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `buttons` | `SectionMoreButton` | — | Действия внизу секции. Кнопки идут в порядке массива и переносятся на узких экранах. |
| `caption` | `string` | — | Подпись под таблицей. |
| `className` | `string` | — | CSS-класс корня. |
| `columnDefinitions` | `ColumnDefinition` \| `Except` | — | Колонки таблицы с заголовками и ячейками. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data` | `TData[]` | — | Секция отображает все переданные строки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultTabBarValue` | `string` | — | Изначально выбранная вкладка (uncontrolled). |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `filterItems` | `CustomOptionProps` \| `DroplistAdaptiveProps` \| `DroplistListProps` \| `DroplistMobileSlots` \| `EmptyState` \| `FieldSelectDecoratorProps` \| `FieldSelectProps` \| `PublicListContextType` \| `ScrollProps` \| `SelectionState` | — | Поля-фильтры под вкладками. Рендерятся как `FieldSelect` размера `l`. |
| `getRowId` | `((row: TData) => string)` | — | Стабильный идентификатор строки. |
| `headerRowBackgroundColor` | `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"red"` \| `"violet"` \| `"yellow"` | `neutral` | Фон шапки. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `moreButton` | `SectionMoreButton` | — | Кнопка «Показать еще» в футере. |
| `onTabBarChange` | `((value: string) => void)` | — | Колбэк выбора вкладки: значение `value` выбранного элемента `tabBarItems`. |
| `pagination` | `PaginationProps` | — | Пагинация в футере. |
| `rowAutoHeight` | `boolean` | — |  |
| `suppressHeader` | `boolean` | — | Отключение хедера таблицы; в режиме `view='cards'` скрывает подписи-заголовки полей карточки |
| `tabBarItems` | `TabsSegmentedItem` | — | Вкладки под заголовком. Без `tabBarValue` / `defaultTabBarValue` изначально выбрана первая доступная. |
| `tabBarValue` | `string` | — | Выбранная вкладка (controlled), например из параметра URL `?tab=ai`. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | — | Тег заголовка. |
| `titleType` | `"centered"` \| `"descriptionRight"` \| `"descriptionUnderTitle"` \| `"small"` | `descriptionUnderTitle` | Раскладка заголовка. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionMoreButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | CSS-класс кнопки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Ссылка. Если задана, кнопка рендерится как `<a>`. |
| `label` | `string \| undefined` | — | Текст кнопки. По умолчанию — «Показать еще» из локали пакета. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Колбэк клика. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть ссылку. Применяется при заданном `href`. |

### Смотри также

- **SectionBasic** — секция с произвольным содержимым.

## SectionCatalogBlock

Секция каталога с фильтром категорий и группами карточек сервисов, решений и маркетплейса.

Каталог для продуктовых и платформенных страниц, решений и акций. Публичный компонент один — `SectionCatalogBlock`. Он сам собирает заголовок, фильтр категорий, группы карточек и дополнительные ссылки. `SectionCatalogFilter` и `SectionCatalogList` — отдельные внутренние компоненты пакета.

### Props

**SectionCatalogBlockProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `bottomContent` | `ReactNode` | — | Дополнительное содержимое под группами карточек. |
| `categories` | `ProductCategory` | — | Категории в фильтре, в порядке отображения. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `emptyState` | `ReactNode` | — | Содержимое вместо пустого списка. Если не задано, показывается текст «Ничего не найдено» на выбранном языке. |
| `footer` | `SectionCatalogAction` | — | Дополнительные ссылки: под фильтром на компьютере и под списком карточек на планшете и телефоне. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `onCategorySelect` | `((category: string) => void)` | — | Вызывается при выборе категории в фильтре. Получает её id; в ответ передайте новую selectedCategory. |
| `onClickForClose` | `(() => void)` | — | Вызывается при выборе карточки или дополнительной ссылки. Например, чтобы закрыть меню. |
| `renderItem` | `((item: CategoryElementItem) => ReactNode)` | — | Отображает карточку вместо стандартной. Получает данные элемента каталога. |
| `selectedCategory` | `ProductCategory` | — | Категория, содержимое которой нужно показать. Обновляйте её при выборе в фильтре; секция сама выбор не хранит. |
| `showFilter` | `boolean` | `true` | Показывает фильтр категорий. По умолчанию true. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | `h2` | Тег заголовка. |

##### Related types

**CategoryElement**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | — | Уникальный идентификатор группы карточек. |
| `items` | `CategoryElementItem` | — | Карточки группы в порядке отображения. |
| `label` | `string` | — | Название группы в данных каталога. Сохраняется для совместимости с прежним форматом. |
| `maxLength` | `number \| undefined` | — | Сколько карточек показать в группе. Если не задано или равно 0, показываются все карточки. |
| `moreButton` | `SectionCatalogAction` | — | Ссылка или кнопка справа от заголовка, например «Ещё продукты». Если не задана или равна false, не показывается. |
| `title` | `string` | — | Заголовок над группой карточек. |

**ProductCategory**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `disabled` | `boolean \| undefined` | — | Делает категорию недоступной для выбора в фильтре. |
| `id` | `string` | — | Уникальный идентификатор категории. Передаётся в onCategorySelect при выборе. |
| `label` | `string` | — | Название категории в фильтре и заголовке списка. |
| `list` | `CategoryElement` | — | Группы карточек категории. |

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

**SectionCatalogAction**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `count` | `number \| undefined` | — | Число в скобках после текста. Остаётся видимым, даже если длинный текст обрезается. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Адрес ссылки. Без него отображается кнопка. |
| `label` | `string` | — | Текст ссылки или кнопки. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Вызывается при клике по ссылке или кнопке. |
| `shortLabel` | `string \| undefined` | — | Короткая подпись только для mobile. Если не задана, на всех экранах используется label. Счётчик добавляется отдельно. |
| `target` | `string \| undefined` | — | Где открыть ссылку. Например, _blank — в новой вкладке. |

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

### Использование

Компонент отображает готовую категорию из `selectedCategory`. Состояние выбора хранит потребитель: `onCategorySelect` передаёт идентификатор нажатой категории, после чего страница передаёт новое значение.

#### Каталог с управляемым фильтром

```tsx
import { MultiCloudSVG } from '@ds/icons/interface/web';
import { ProductCategory, SectionCatalogBlock } from '@ds/site-section';
import { useState } from 'react';

const GROUPS = [
  { id: 'products', title: 'Сервисы', label: 'сервисы', count: 8, maxLength: 4 },
  { id: 'solutions', title: 'Решения', label: 'решения', count: 4, maxLength: 2 },
  { id: 'marketplace', title: 'Маркетплейс', label: 'продукты маркетплейса', count: 6, maxLength: 2 },
];

const CATEGORIES: ProductCategory[] = [
  ['popular', 'Популярное'],
  ['infrastructure', 'Инфраструктура'],
  ['network', 'Сети'],
  ['storage', 'Хранение'],
  ['containers', 'Контейнеры'],
  ['data', 'Платформа данных'],
  ['security', 'Безопасность'],
].map(([id, label]) => ({
  id,
  label,
  list: GROUPS.map(group => ({
    id: group.id,
    title: group.title,
    label: group.label,
    maxLength: group.maxLength,
    moreButton: {
      label: `Ещё ${group.label}`,
      shortLabel: group.id === 'marketplace' ? 'Ещё продукты' : undefined,
      count: group.count - group.maxLength,
      href: `/products/${id}`,
    },
    items: Array.from({ length: group.count }, (_, index) => ({
      title: ['Виртуальные машины', 'Объектное хранилище', 'Облачные базы данных', 'Сеть и балансировка'][index % 4],
      description: 'Облачные сервисы для запуска и развития вашего проекта',
      icon: MultiCloudSVG,
      href: `/products/${id}/${index}`,
      tags: index === 0 ? [{ text: 'Бесплатно', appearance: 'primary' as const }] : undefined,
    })),
  })),
}));

export function SectionCatalog() {
  const [selectedCategory, setSelectedCategory] = useState('popular');

  return (
    <SectionCatalogBlock
      container='new'
      title='Продукты Cloud.ru Evolution'
      description='Каталог сервисов и решений платформы'
      categories={CATEGORIES}
      selectedCategory={CATEGORIES.find(category => category.id === selectedCategory)}
      onCategorySelect={setSelectedCategory}
      footer={[
        { label: 'Все сервисы', href: '/products' },
        { label: 'Marketplace', href: '/marketplace' },
      ]}
    />
  );
}
```

### Данные и действия

- `categories` задаёт пункты фильтра: используются `id`, `label` и `disabled`.
- `selectedCategory` — готовый объект `ProductCategory` с `id`, `label` и `list`. Компонент показывает именно его, даже если такого объекта нет в `categories`. Без выбранной категории отображается пустое состояние.
- `selectedCategory.list` содержит группы `CategoryElement` с `id`, `title`, `items` и необязательными `maxLength` и `moreButton`.
- `maxLength` ограничивает число показанных карточек. Не задан или 0 — показать все.
- `moreButton` — готовое действие группы: `{ label, shortLabel?, count?, href?, target?, onClick? }`. Подпись, счётчик и адрес определяет потребитель. `shortLabel` задаёт короткую подпись только для телефона: например, «Ещё продукты» вместо «Ещё продукты маркетплейса». На остальных экранах используется `label`; счётчик добавляется отдельно. Без `moreButton` или при `false` действие скрыто.
- `showFilter={false}` скрывает меню. `footer` принимает готовые дополнительные ссылки. `bottomContent` добавляет содержимое под списком.
- `renderItem` заменяет стандартную карточку и получает исходный `CategoryElementItem`. `emptyState` заменяет локализованный текст «Ничего не найдено».
- `onClickForClose` уведомляет о действии с карточкой или дополнительной ссылкой; решение о закрытии принимает внешний обработчик.

Поиск, выбор начальной категории, добавление дополнительных групп, формирование URL, query-параметров и счётчиков остаются на странице. Для результатов поиска передайте объект с нужным `label` и подготовленным `list`.

Карточки сохраняют `title`, `description`, `href`, `target`, `onClickElement`, `disabled`, `showIcon`, `className` и `tags`. `onClickElement` вызывается при клике по карточке; переход по ссылке можно отменить через `event.preventDefault()`. Иконка принимает React-элемент, компонент, строковый URL или `{ src, alt }`.

### Адаптивность

Раскладка читается из `AdaptiveProvider`. Темы, фоны и внешний контейнер переиспользуют `SectionBasic`.

| Раскладка              | Категории                                 | Карточки                    | Дополнительные ссылки          |
| ---------------------- | ----------------------------------------- | --------------------------- | ------------------------------ |
| desktop / desktopSmall | Вертикальное меню 280px, размер l         | Две колонки, промежуток 2px | Сразу под меню с отступом 32px |
| tablet                 | Горизонтальный ряд с прокруткой, размер l | Две колонки                 | Под списком                    |
| mobile                 | Горизонтальный ряд с прокруткой, размер l | Одна колонка                | Под списком                    |

Длинные подписи категорий переносятся в боковом меню. У действия группы обрезается только текст: счётчик и стрелка остаются видимыми. Полная подпись доступна через `title` и `aria-label`. Для своей ссылки счётчик передаётся отдельным полем `count`. Размеры кнопок наследуют платформу и плотность страницы. Клавиши ↑ / ↓ на desktop и ← / → на tablet/mobile перемещают фокус; Enter / Space выбирают категорию. Home / End переводят фокус на первую / последнюю доступную категорию.

В карточке отображаются первые два видимых тега. `CardFeature` из `@ds/site-card-feature` можно использовать отдельно: доступны оформления `filled` и `plain`, а также ведущая иконка, число или вариант без ведущего элемента.

На планшете карточки каталога наследуют платформу и плотность страницы. При `webMobile` и `compact` размер иконки составляет 32 px, размер шрифта заголовка — 20 px, межстрочный интервал — 28 px. Вкладки связаны с именованной панелью результатов через `aria-controls`. Панель доступна по Tab. Заголовки категории и групп получают следующие уровни после `titleTag` секции.

## SectionContent

Секция сайта «текст + медиа» — заголовок, описание и кнопка рядом с изображением или видео.

Секция «текст + медиа»: заголовок, описание и кнопка в колонке рядом с изображением или видео. Заголовок стоит в колонке, отдельной шапки над секцией нет. Ширина и фоны — как у `SectionBasic`.

### Когда использовать

- Рассказ об одном продукте или возможности с иллюстрацией или видео.
- Чередование блоков «текст слева / текст справа» на лендинге.

Когда **не** нужен:

- Под текстом нужен список пунктов:
  - используйте `SectionContentList`.
- Медиа переключается по темам:
  - используйте `SectionContentTabs`.
- Медиа без текста рядом:
  - используйте `SectionMedia`.

### Анатомия

- Колонка текста — `SectionTitle` из `@ds/site-section-title` (`title`, `description`) и кнопка `button`. Строки заголовка и описания могут содержать HTML: они рендерятся через `@ds/site-rich-text`.
- Медиа — `media`: изображение или видео 16:9 из `@ds/site-media`.

Колонка в DOM всегда первая: порядок чтения не зависит от стороны медиа.

#### Media.type

- `image` — `src`, обязательный `alt`, опциональный `loading` (по умолчанию `lazy`).
- `video` — `src`, опциональная обложка `poster` и параметры воспроизведения. События — `onPlay` и `onError`.

#### MediaPosition (default `left`)

Сторона медиа на desktop. На tablet и mobile медиа всегда под текстом.

- `left` — медиа слева, текст справа.
- `right` — медиа справа, текст слева.

#### Button

Кнопка `filled` / `primary` размера `l` под текстом (Figma `showButton`). С `href` рендерится как `<a>`. Без `button` кнопки нет.

#### Container (обязательный)

- `new` — целевая геометрия макета.
- `old` — совместимость со страницами до редизайна.

#### Фоны

- `background` — внешний слой во всю ширину экрана: тема и заливка.
- `containerBackground` — блок по ширине `container`: тема и заливка (default — подложка `neutralBackground`).

Значения и сценарии — в разделе «Фоны» **SectionBasic**.

#### Тег заголовка (default `h2`)

`titleTag` — `h1`, `h2`, `h3` или `h4`.

### Примеры использования

#### Изображение и кнопка

media.type=image и button

```tsx
import { SectionContent } from '@ds/site-section';

import { POSTER } from '../mediaFixtures';

export function ContentWithButton() {
  return (
    <SectionContent
      container='new'
      title='Облачная инфраструктура'
      description='Виртуальные машины, сети и хранилища. Запуск сервисов за несколько минут.'
      media={{ type: 'image', src: POSTER, alt: 'Панель управления облачной инфраструктурой' }}
      button={{ label: 'Подробнее', href: '#details' }}
    />
  );
}
```

#### Видео справа

media.type=video и mediaPosition='right'

```tsx
import { SectionContent } from '@ds/site-section';

import { VIDEO } from '../mediaFixtures';

export function ContentVideoRight() {
  return (
    <SectionContent
      container='new'
      title='Как устроено облако'
      description='Двухминутный обзор сервисов платформы.'
      media={{ type: 'video', ...VIDEO }}
      mediaPosition='right'
    />
  );
}
```

### Props

**SectionContentProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `button` | `SectionContentButton` | — | Кнопка действия под текстом (Figma `showButton`). |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `media` | `SectionMediaContent` \| `VideoPlayerProps` | — | Изображение или видео 16:9 рядом с текстом. |
| `mediaPosition` | `"left"` \| `"right"` | `left` | Сторона медиа на desktop. На tablet и mobile медиа всегда под текстом. |
| `onError` | `(() => void)` | — | Вызывается при ошибке загрузки или воспроизведения видео. |
| `onPlay` | `(() => void)` | — | Вызывается один раз при начале воспроизведения. При смене src может вызваться снова. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | — | Тег заголовка. |

##### Related types

- `MediaPosition` = `"left"` \| `"right"`

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionContentButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Ссылка. Если задана, кнопка рендерится как `<a>`. |
| `label` | `string` | — | Текст кнопки. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Колбэк клика. |

- `SectionMediaContent` = `(Pick<SiteImageProps, "loading" | "src" | "alt"> & { type: typeof MEDIA_TYPE.Image; preserveAspectRatio?: boolean; }) | (VideoPlayerProps & { type: typeof MEDIA_TYPE.Video; })`

### Смотри также

- **SectionContentList** — список пунктов рядом с медиа.
- **SectionContentTabs** — вкладки, медиа у каждой вкладки своё.
- **SectionMedia** — секция с изображением или видео без текста рядом.
### Адаптивность

Раскладка читается из `AdaptiveProvider` (`@ds/adaptive`), пропа `layoutType` нет.

| Раскладка          | Расположение                      | Колонка текста | Шаг медиа — колонка | Кнопка         |
| ------------------ | --------------------------------- | -------------- | ------------------- | -------------- |
| `desktop`          | в ряд, сторона по `mediaPosition` | 520 px         | 32 px               | по содержимому |
| `desktopSmall`     | в ряд, сторона по `mediaPosition` | 280–520 px     | 32 px               | по содержимому |
| `tablet`, `mobile` | колонка над медиа                 | на всю ширину  | 24 px               | на всю ширину  |

На `desktopSmall` текстовая колонка сужается, чтобы для медиа оставалось 560 px. Когда колонка достигает 280 px, при дальнейшем сужении секции уменьшается ширина медиа.

Типографика заголовка — `SectionTitle` типа `small`, по раскладкам в документации `@ds/site-section-title`.

## SectionStats

Секция сайта с карточкой цифр на акцентной подложке. До четырёх чисел с единицей и подписью.

Секция с цифрами-бенефитами. Каркас — `SectionBasic`: ширина и фоны задаются `container`, `background` и `containerBackground`. На акцентной карточке — заголовок секции и до четырёх пунктов `items`.

### Когда использовать

Для блока с несколькими короткими метриками на лендинге.

### Анатомия

- `title` задаёт заголовок внутри карточки.
- Каждый пункт `items[]` содержит число `title`, единицу измерения `subtitle` и подпись `description`.
- `footnote` задаёт необязательную сноску под карточкой. Для блока CMS `BenefitsBanner` передай в `footnote` строку `data.description`. Ссылки и переносы можно задать HTML-разметкой.

### Примеры использования

```tsx
<SectionStats
  container='new'
  title='Облако в цифрах'
  footnote='По данным годового отчёта.'
  items={[
    { title: '99.95', subtitle: '%', description: 'Доступность сервисов' },
    { title: '150', subtitle: '+', description: 'Регионов присутствия' },
  ]}
/>
```

### Props

**SectionStatsProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `footnote` | `string` | — | Сноска под карточкой. Поддерживает HTML-разметку. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `items` | `SectionStatsItem` | — | Пункты статистики. |
| `title` | `string` | — | Заголовок секции на карточке. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionStatsItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `description` | `string` | — | Описание. |
| `subtitle` | `string \| undefined` | — | Подзаголовок пункта — единица рядом с числом, например `%`. |
| `title` | `string` | — | Заголовок пункта — отображаемое число. |

### Адаптивность

Раскладка берётся из `AdaptiveProvider`. Заголовок секции: display S на desktop, headline L на tablet, headline M на mobile. Описание пункта (`description`): body L / M / S.

## SectionContentList

Список с необязательным заголовком, изображением или видео.

Секция показывает список пунктов с описаниями. Если передать `media`, рядом со списком появится изображение или видео. Без медиа список занимает всю ширину секции.

### Когда использовать

- Перечень возможностей или сервисов с короткими пояснениями и ссылками.

Когда **не** нужен:

- Пункты переключают иллюстрацию:
  - используйте `SectionContentTabs`.
- Нужен только абзац текста рядом с медиа:
  - используйте `SectionContent`.

### Анатомия

- `title` и `description` задают общий заголовок и описание секции над списком.
- `items` содержит пункты списка. В каждом пункте `title` задаёт текст заголовка, а `titleLink` делает его ссылкой. Например, `{ title: 'Каталог', titleLink: { href: '/products' } }`.
- В `description` пункта можно передать строку HTML или `ReactNode`. Компонент `RichText` очищает HTML перед выводом. React-элементы выводятся как есть.
- `media` задаёт изображение или видео.

#### Media.type

- `image` — изображение с обязательным `alt`.
- `video` — видео с обложкой `poster`, события `onPlay` и `onError`.

Поля — как у **SectionContent**.

#### MediaPosition (default `left`)

- `left` — медиа слева, список справа.
- `right` — медиа справа, список слева.

На tablet и mobile медиа всегда под списком.

#### Container (обязательный)

- `new` — целевая геометрия макета.
- `old` — совместимость со страницами до редизайна.

#### Фоны

- `background` — внешний слой во всю ширину экрана: тема и заливка.
- `containerBackground` — блок по ширине `container`: тема и заливка (default — подложка `neutralBackground`).

Значения и сценарии — в разделе «Фоны» **SectionBasic**.

#### Тег заголовка пункта (default `h3`)

`itemTitleTag` задаёт уровень заголовков пунктов в иерархии страницы. Например, если список расположен сразу под `h1`, передайте `itemTitleTag="h2"`.

### Примеры использования

#### Описание с разметкой

description пункта — HTML: ссылки и выделение; пункт без описания

```tsx
import { SectionContentList } from '@ds/site-section';

import { POSTER } from '../mediaFixtures';

export function ContentListRichText() {
  return (
    <SectionContentList
      container='new'
      items={[
        { title: 'Виртуальные машины', description: 'Конфигурации под любую нагрузку с <b>оплатой по факту</b>.' },
        { title: 'Сеть', description: 'Балансировщики, VPN и <a href="#network">частные сети</a>.' },
        { title: 'Поддержка' },
      ]}
      media={{ type: 'image', src: POSTER, alt: 'Панель управления облачной инфраструктурой' }}
    />
  );
}
```

### Props

**SectionContentListProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `itemTitleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | `h3` | Тег заголовков пунктов списка. По умолчанию `h3`. |
| `items` | `SectionContentListItem` | — | Пункты списка. |
| `media` | `SectionMediaContent` \| `VideoPlayerProps` | — | Изображение или видео 16:9 рядом с текстом. |
| `mediaPosition` | `"left"` \| `"right"` | `left` | Сторона медиа на desktop. На tablet и mobile медиа всегда под текстом. |
| `onError` | `(() => void)` | — | Вызывается при ошибке загрузки или воспроизведения видео. |
| `onPlay` | `(() => void)` | — | Вызывается один раз при начале воспроизведения. При смене src может вызваться снова. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | — | Тег заголовка. |
| `titleType` | `"centered"` \| `"descriptionRight"` \| `"descriptionUnderTitle"` \| `"small"` | — | Раскладка заголовка. |

##### Related types

- `MediaPosition` = `"left"` \| `"right"`

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionContentListItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Описание пункта. Строка — HTML из CMS: рендерится через `RichText` из `@ds/site-rich-text`, который очищает <br/> разметку от XSS. `ReactNode` рендерится как есть. |
| `title` | `string` | — | Заголовок пункта: простой текст, HTML не разбирается. Тег — `itemTitleTag` секции. |
| `titleLink` | `DataTestIdProps` | — | Делает заголовок пункта ссылкой. |

- `SectionMediaContent` = `(Pick<SiteImageProps, "loading" | "src" | "alt"> & { type: typeof MEDIA_TYPE.Image; preserveAspectRatio?: boolean; }) | (VideoPlayerProps & { type: typeof MEDIA_TYPE.Video; })`

### Смотри также

- **SectionContent** — абзац текста рядом с медиа.
- **SectionContentTabs** — вкладки, медиа у каждой вкладки своё.
### Адаптивность

Раскладка читается из `AdaptiveProvider` (`@ds/adaptive`). Расположение медиа и ширина колонки — как у `SectionContent`.

| Раскладка                 | Заголовок пункта | Описание пункта | Шаг между пунктами |
| ------------------------- | ---------------- | --------------- | ------------------ |
| `desktop`, `desktopSmall` | headline l       | body l          | 32 px              |
| `tablet`                  | headline s       | body m          | 24 px              |
| `mobile`                  | title l          | body m          | 24 px              |

Между заголовком и описанием пункта — 12 px. Если есть медиа, ширина описания ограничена 480 px. Отступ между абзацами составляет 8 px на desktop и 7 px на tablet и mobile.

## SectionProducts

Секция продуктов с категориями, выделенным продуктом, тарифами и акцентной карточкой.

Секция на основе `SectionBasic`. Принимает категории продуктов, выделенную карточку с произвольным содержимым и акцентную карточку перехода.

#### Продукты и тарифы

```tsx
import { EvolutionComputeSVG, ManagedPostgreSqlSVG } from '@ds/icons/services';
import { ProductStatsColumn, SectionProducts, SectionProductsCategory } from '@ds/site-section';

const CATEGORIES: SectionProductsCategory[] = [
  {
    value: 'popular',
    label: 'Популярное',
    items: [
      {
        id: 'postgresql',
        title: 'Managed PostgreSQL',
        description: 'Управляемая база данных',
        icon: <ManagedPostgreSqlSVG />,
        href: '/products/managed-postgresql',
      },
    ],
    featured: {
      title: 'Виртуальные машины',
      description: 'Вычислительные ресурсы под вашу нагрузку',
      icon: <EvolutionComputeSVG />,
      href: '/products/evolution-compute',
      contentTitle: 'Доступные тарифы:',
      content: (
        <ProductStatsColumn
          price='1 774,81 ₽'
          period='В месяц с НДС'
          load='Средняя нагрузка'
          resources={[
            { label: '4 GB RAM', value: 60 },
            { label: '2 vCPU', value: 20 },
          ]}
        />
      ),
    },
  },
];

export function Products() {
  return (
    <SectionProducts
      container='new'
      title='Продукты Cloud.ru'
      description='Облачные сервисы для ваших задач'
      categories={CATEGORIES}
      promo={{ title: 'Все продукты', compactTitle: 'Все продукты', href: '/products' }}
    />
  );
}
```

### Props

**SectionProductsProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `categories` | `SectionProductsCategory` | — | Категории продуктов в порядке отображения вкладок. Каждая категория содержит обычные карточки и может содержать большую. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultValue` | `string` | — | Категория, выбранная при первом показе, если не задан value. По умолчанию выбирается первая доступная категория. |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `emptyState` | `ReactNode` | — | Содержимое вместо пустого списка продуктов. Если не задано, показывается текст «Ничего не найдено» на выбранном языке. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `onChange` | `((value: string) => void)` | — | Вызывается при выборе другой категории. Получает её value. |
| `promo` | `SectionProductsPromo` | — | Акцентная карточка: рядом с большой карточкой продукта на компьютере и под продуктами на планшете и телефоне. |
| `showTabs` | `boolean` | `true` | Показывает вкладки категорий. По умолчанию true. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | `h2` | Тег заголовка. |
| `value` | `string` | — | Значение выбранной категории. Передавайте вместе с onChange, если выбором управляет родительский компонент. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionProduct**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string \| undefined` | — | Описание продукта. На компьютере у кликабельной карточки раскрывается при наведении или фокусе. |
| `disabled` | `boolean \| undefined` | — | Запрещает переход по ссылке и вызов onClick. |
| `href` | `string \| undefined` | — | Адрес страницы продукта. |
| `icon` | `SectionProductIcon` | — | Иконка или изображение продукта, например `<CloudSVG />`. Должна принимать className и size. |
| `id` | `string` | — | Уникальный идентификатор продукта. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Вызывается при клике по карточке продукта. |
| `target` | `string \| undefined` | — | Где открыть ссылку. Например, _blank — в новой вкладке. |
| `title` | `string` | — | Название продукта. |

**SectionProductsCategory**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `disabled` | `boolean \| undefined` | — | Отключает выбор категории. |
| `featured` | `SectionProductsFeatured` | — | Большая карточка продукта с дополнительным содержимым под описанием. |
| `items` | `SectionProduct` | — | Карточки продуктов в порядке отображения. |
| `label` | `string` | — | Название категории на вкладке. |
| `value` | `string` | — | Уникальное значение категории. Используется в value, defaultValue и onChange секции. |

**SectionProductsFeatured**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Содержимое под описанием продукта: например, тарифы, форма или таблица. |
| `contentTitle` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Подпись над content, например «Доступные тарифы». Показывается только вместе с content. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string \| undefined` | — | Описание под названием продукта на большой карточке. |
| `href` | `string \| undefined` | — | Адрес страницы продукта. Ссылкой становится только его название. |
| `icon` | `SectionProductIcon` | — | Иконка или изображение продукта, например `<CloudSVG />`. Должна принимать className и size. |
| `target` | `string \| undefined` | — | Где открыть ссылку. Например, _blank — в новой вкладке. |
| `title` | `string` | — | Название продукта на большой карточке. |

**SectionProductsPromo**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `caption` | `string \| undefined` | — | Подпись над заголовком. Показывается на компьютере. |
| `compactTitle` | `string \| undefined` | — | Короткий заголовок для планшета и телефона. Если не задан, используется title. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — | Запрещает переход по ссылке и вызов onClick. |
| `href` | `string \| undefined` | — | Адрес страницы, на которую ведёт акцентная карточка. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Вызывается при клике по акцентной карточке. |
| `target` | `string \| undefined` | — | Где открыть ссылку. Например, _blank — в новой вкладке. |
| `title` | `string` | — | Заголовок акцентной карточки. |
| `value` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Крупное число или другой React-элемент вверху карточки. Показывается на компьютере. |

### Figma

Названия и описания обычных карточек ограничены двумя строками. На desktop описание раскрывается при наведении или фокусе без изменения высоты карточки.
### Данные и выбор категории

`categories` — массив категорий с `value`, `label`, `items` и необязательным `featured`. Карточки продуктов получают название, описание, иконку, ссылку или обработчик нажатия. `disabled` отключает категорию или карточку.

`value` / `onChange` управляют выбранной категорией снаружи. `defaultValue` задаёт начальную категорию без внешнего управления. Если категория недоступна или удалена, отображается первая доступная. Без внешнего управления этот выбор сохраняется и после обновления списка; автоматическая замена категории не вызывает `onChange`. `showTabs={false}` скрывает вкладки. Поиск, загрузка данных и маршрутизация остаются у потребителя.

### Произвольное содержимое

`featured.content` принимает `ReactNode`: тарифные карточки, форму, таблицу, кнопку конфигуратора или другой компонент. `featured.contentTitle` задаёт необязательную подпись. Внутри `ProductFeaturedCard` нет сетки тарифов и автоматической подписи «Доступные тарифы»: содержимое и его раскладку полностью задаёт потребитель.

При смене категории содержимое выделенной карточки создаётся заново: введённые значения формы не переходят к другому продукту. Вложенный заголовок получает следующий уровень после `titleTag` секции. Панель продуктов доступна по Tab, включая категории со статическими карточками или пустым содержимым.

`ProductStatsColumn` экспортируется из `@ds/site-section` для самостоятельного использования. Его пропсы и адаптивность описаны на отдельной странице.

### Адаптивность

| Раскладка              | Продукты     | Выделенный продукт                                            | Акцентная карточка            |
| ---------------------- | ------------ | ------------------------------------------------------------- | ----------------------------- |
| desktop / desktopSmall | Три колонки  | Две колонки рядом с акцентной карточкой; без неё — вся ширина | Слева от выделенного продукта |
| tablet                 | Три колонки  | Вся ширина; содержимое занимает всю доступную ширину          | Внизу на всю ширину           |
| mobile                 | Одна колонка | Содержимое занимает всю ширину                                | Внизу на всю ширину           |

Вкладки переносятся на desktop и прокручиваются горизонтально на tablet/mobile. Описание обычной карточки на desktop раскрывается при наведении и фокусе, на tablet/mobile видно постоянно. У неинтерактивной карточки описание доступно во всех раскладках.

Высоты карточек заданы как минимальные: длинный текст, дополнительные ресурсы и произвольные тарифы увеличивают секцию. Тема и типографика наследуются из системы оформления; продуктовые карточки используют тёмную тему макета.

Акцентная карточка переиспользует `CtaAccentCard` из `@ds/site-cta-accent-card`. Её размеры, варианты и состояния доступны в отдельном разделе Storybook.

## ProductStatsColumn

Самостоятельная растягиваемая тарифная карточка с ценой, нагрузкой и сегментированными шкалами ресурсов.

Компонент из пакета `@ds/site-section`. Занимает доступную ширину контейнера и может растягиваться по высоте в flex/grid-раскладках. Наследует тему ближайшего провайдера; подходит для светлого и тёмного фона.

#### Тарифная карточка

```tsx
import { ProductStatsColumn } from '@ds/site-section';

export function Tariff() {
  return (
    <div style={{ width: '100%', maxWidth: 400 }}>
      <ProductStatsColumn
        price='1 774,81 ₽'
        period='В месяц с НДС'
        load='Средняя нагрузка'
        resources={[
          { label: '4 GB RAM', value: 60 },
          { label: 'До 10% vCPU', value: 20 },
          { label: '2 vCPU', value: 20 },
          { label: '30 GB NVMe', value: 80 },
        ]}
      />
    </div>
  );
}
```

### Props

**ProductStatsColumnProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Содержимое под ресурсами, например кнопка выбора тарифа или пояснение. |
| `className` | `string` | — | CSS-класс карточки тарифа. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `load` | `string` | — | Уровень нагрузки, например «Средняя нагрузка». Показывается в нейтральном теге. |
| `period` | `string` | — | Подпись после цены, например «В месяц с НДС». |
| `price` | `ReactNode` | — | Готовый текст цены или React-элемент. Например, «1 774,81 ₽»; компонент не форматирует значение. |
| `resources` | `ProductTariffResource` | `[]` | Ресурсы с подписями и шкалами заполнения. Если список пуст, блок ресурсов не показывается. |

##### Related types

**ProductTariffResource**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Название и объём ресурса над шкалой, например «4 GB RAM». |
| `segments` | `number \| undefined` | — | Из скольких сегментов состоит шкала: от 1 до 20. По умолчанию 5. Дробное значение округляется вниз. |
| `value` | `number` | — | Заполнение шкалы в процентах, от 0 до 100. Значения вне диапазона ограничиваются. |

### Содержимое

- `price` принимает `ReactNode`; формат цены и валюты задаёт потребитель.
- `period` принимает текст подписи после цены.
- `load` принимает текст уровня нагрузки, который отображается нейтральным тегом.
- `resources` содержит подписи и заполнение шкал в процентах. `segments` задаёт количество сегментов: по умолчанию 5, допустимо от 1 до 20. Заполнение ограничивается диапазоном 0–100, нечисловое значение трактуется как 0.
- `children` добавляет произвольное содержимое после ресурсов: кнопку, ссылку, подсказку.

В `SectionProducts` готовые карточки передаются через `categories[].featured.content`. Также можно размещать `ProductStatsColumn` в любой собственной сетке.

### Адаптивность и доступность

Раскладка определяется `layoutType` из `AdaptiveProvider`: на tablet ресурсы расположены в одну колонку, на desktop и mobile — в две. Отступы также учитывают `layoutType`. Минимальная высота — 220px на desktop, 270px на tablet и 200px на mobile. Карточка растягивается по контейнеру и растёт по содержимому; длинные подписи переносятся.

В плотности comfort цена использует 20/28px на desktop и 18/28px на tablet/mobile, период — 14/20px, подписи ресурсов — 16/24px. Типографика наследует платформу и плотность темы. Цена и длинные подписи переносятся при нехватке места.

Шкалы имеют роль `meter`, подпись ресурса и числовое значение. Карточка не добавляется в последовательность Tab; интерактивные элементы можно передать через пропсы.

## SectionContentTabs

Секция сайта со вкладками. Вкладка может содержать текст, изображение или видео.

Вкладки `TabsSegmented` из `@ds/site-tabs-segmented` и кнопка. В общей панели отображаются текст и медиа выбранной вкладки. Кнопка, `mediaPosition` и раскладка — как у **SectionContent**.

### Когда использовать

- Несколько сценариев одного продукта, каждый со своим описанием, иллюстрацией или видео.

Когда **не** нужен:

- Иллюстрация общая для всех пунктов:
  - используйте `SectionContentList`.
- Вкладки переключают содержимое всей секции (карточки, каталог):
  - используйте `SectionBasic` с `tabBarItems`.

### Анатомия

- Необязательный заголовок `title` отображается над вкладками.
- Каждый элемент `items` задаёт вкладку и её содержимое.
  - `value`, `label`, `disabled`, `onClick`, `data-test-id` — как у вкладки `TabsSegmented`.
  - `media` — необязательное изображение или видео.
  - `caption` — подпись под медиа или самостоятельный текст вкладки. Заголовок задаётся в `caption.title`. Каждая HTML-строка из `caption.descriptions` обрабатывается отдельно через `RichText` в порядке следования.
  - `caption.link` — ссылка под описаниями. В `label` передаётся текст ссылки, в `href` — адрес.
  - `onPlay` вызывается при запуске видео. Если он не задан, используется обработчик секции.
- Кнопка — `button`, под вкладками.
- Панель `role="tabpanel"` подписана названием выбранной вкладки. Вкладки ссылаются на панель через `aria-controls`, а активная вкладка дополнительно ссылается на `caption` через `aria-describedby`. При смене вкладки плеер создаётся заново.

Чтобы подписать группу вкладок, передайте секции `aria-label` или `aria-labelledby`.

#### Выбор вкладки

- Без `value` выбор хранится внутри секции. Изначально — `defaultValue` или первая доступная вкладка.
- С `value` и `onChange` выбор управляется снаружи, например из параметра URL `?tab=data`.

Если выбранная вкладка отсутствует или недоступна, открывается первая доступная. При перестановке пунктов секция сохраняет выбор по `value`. При пустом `items` отображается контейнер секции с заданным заголовком.

#### MediaPosition (default `left`)

- `left` — медиа слева, вкладки справа.
- `right` — медиа справа, вкладки слева.

На tablet и mobile медиа всегда под вкладками.

#### Media.type

- `image` — изображение с обязательным `alt`.
- `video` — видео с обложкой `poster`, события `onPlay` и `onError`.

Поля — как у **SectionContent**.

#### Button

Кнопка `filled` / `primary` размера `l` под вкладками (Figma `showButton`). С `href` рендерится как `<a>`. Без `button` кнопки нет. Ширина по содержимому на всех раскладках.

#### Container (обязательный)

- `new` — целевая геометрия макета.
- `old` — совместимость со страницами до редизайна.

#### Фоны

- `background` — внешний слой во всю ширину экрана: тема и заливка.
- `containerBackground` — блок по ширине `container`: тема и заливка (default — подложка `neutralBackground`).

Значения и сценарии — в разделе «Фоны» **SectionBasic**.

### Примеры использования

#### Медиа у каждой вкладки

items[].media: изображение и видео

```tsx
import { SectionContentTabs } from '@ds/site-section';

import { POSTER, VIDEO } from '../mediaFixtures';

export function ContentTabs() {
  return (
    <SectionContentTabs
      container='new'
      items={[
        {
          value: 'infrastructure',
          label: 'Создание инфраструктуры',
          media: { type: 'image', src: POSTER, alt: 'Панель управления инфраструктурой' },
        },
        { value: 'data', label: 'Данные', media: { type: 'video', ...VIDEO } },
        {
          value: 'ai',
          label: 'Искусственный интеллект',
          media: { type: 'image', src: POSTER, alt: 'Сервисы искусственного интеллекта' },
        },
      ]}
      button={{ label: 'Подробнее', href: '#details' }}
    />
  );
}
```

#### Вкладка снаружи

value и onChange

```tsx
import { SectionContentTabs } from '@ds/site-section';
import { useState } from 'react';

import { POSTER, VIDEO } from '../mediaFixtures';

export function ContentTabsControlled() {
  const [tab, setTab] = useState('data');

  return (
    <SectionContentTabs
      container='new'
      items={[
        {
          value: 'infrastructure',
          label: 'Создание инфраструктуры',
          media: { type: 'image', src: POSTER, alt: 'Панель управления инфраструктурой' },
        },
        { value: 'data', label: 'Данные', media: { type: 'video', ...VIDEO } },
      ]}
      value={tab}
      onChange={setTab}
    />
  );
}
```

### Props

**SectionContentTabsProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `button` | `SectionContentButton` | — | Кнопка действия под текстом (Figma `showButton`). |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultValue` | `string` | — | Изначально выбранная вкладка (uncontrolled). По умолчанию — первая доступная. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `items` | `SectionContentTab` | — | Если выбранной вкладки нет или она недоступна, открывается первая доступная. <br/> При пустом списке вкладки, панель и кнопка не отображаются. |
| `mediaPosition` | `"left"` \| `"right"` | `left` | Сторона медиа на desktop. На tablet и mobile медиа всегда под текстом. |
| `onChange` | `((value: string) => void)` | — | Колбэк выбора вкладки: значение `value` выбранного элемента `items`. |
| `onError` | `(() => void)` | — | Вызывается при ошибке загрузки или воспроизведения видео. |
| `onPlay` | `(() => void)` | — | Вызывается один раз при начале воспроизведения. При смене src может вызваться снова. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `value` | `string` | — | Выбранная вкладка (controlled). |

##### Related types

- `MediaPosition` = `"left"` \| `"right"`

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionContentButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Ссылка. Если задана, кнопка рендерится как `<a>`. |
| `label` | `string` | — | Текст кнопки. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Колбэк клика. |

**SectionContentTab**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `caption` | `SectionContentTabCaption` | — | Подпись под медиа или самостоятельное содержимое вкладки, например текст и ссылка. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — | Вкладка недоступна для выбора. |
| `label` | `string` | — | Подпись вкладки. Поддерживает строчное форматирование HTML и переносы `<br>`. |
| `media` | `SectionMediaContent` \| `VideoPlayerProps` | — | Изображение или видео выбранной вкладки. |
| `onClick` | `((event: MouseEvent<HTMLButtonElement>) => void) \| undefined` | — | Колбэк клика по вкладке. |
| `onPlay` | `(() => void) \| undefined` | — | Обработчик запуска видео этой вкладки. По умолчанию используется обработчик секции. |
| `value` | `string` | — | Значение вкладки. |

**SectionContentTabCaption**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `descriptions` | `string[] \| undefined` | — | Описания в порядке отображения. Каждая HTML-строка обрабатывается отдельно через `RichText`. |
| `link` | `{ label: string; href: string; } \| undefined` | — | Ссылка после описаний. |
| `title` | `string \| undefined` | — | Заголовок подписи под медиа. |

- `SectionMediaContent` = `(Pick<SiteImageProps, "loading" | "src" | "alt"> & { type: typeof MEDIA_TYPE.Image; preserveAspectRatio?: boolean; }) | (VideoPlayerProps & { type: typeof MEDIA_TYPE.Video; })`

### Смотри также

- **SectionContent** — абзац текста рядом с медиа.
- **SectionContentList** — список пунктов рядом с медиа.
### Адаптивность

Раскладка читается из `AdaptiveProvider` (`@ds/adaptive`). Расположение медиа — как у `SectionContent`. Отличия:

- На desktop и desktopSmall вкладки размера `l` образуют вертикальную колонку шириной 280 px. Стрелки вверх и вниз перемещают фокус.
- На tablet и mobile вкладки размера `m` образуют горизонтальный ряд. Если вкладки занимают больше доступной ширины, ряд прокручивается. Стрелки влево и вправо перемещают фокус.
- Ширина кнопки определяется её содержимым.

## SectionTariffs

Адаптивная секция тарифов с управляемым выбором продукта и каруселью карточек.

Секция создаёт карточки выбранного продукта из массива данных. Она отвечает за карточки, раскладку, вкладки и карусель. Запросы, расчёты, аналитика и переходы остаются у потребителя.

### Когда использовать

Для тарифов продукта или сравнения конфигураций нескольких продуктов. Внутренняя CardPredefined собирает карточку CardTariff с промо-тегом, подсказкой и действиями.

### Анатомия

Заголовок, вкладки продуктов, необязательный блок filters, карусель cards и disclaimer. Horizontal размещает вкладки над карточками. Vertical на desktop показывает боковое меню шириной 280 px; на остальных раскладках вкладки остаются горизонтальными. Карточки вертикальной композиции тёмные, как в макете.

### Props

**SectionTariffsProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `cards` | `SectionTariffsCard` | — | Данные карточек выбранного продукта. Для каждого объекта секция создаёт CardPredefined; цены и параметры готовятся снаружи. |
| `carouselState` | `{ page: number; onChange(page: number): void; }` | — | Управление страницей карусели снаружи. При смене продукта потребитель может сбросить page в 0. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | `section-tariffs` | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `disclaimer` | `ReactNode` | — | Пояснение под тарифами, а при боковой навигации — под вкладками. |
| `emptyState` | `ReactNode` | — | Содержимое вместо карусели, если cards пуст. |
| `filters` | `ReactNode` | — | Элементы над тарифами при горизонтальной навигации, например выбор периода расчёта. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `navigation` | `"horizontal"` \| `"vertical"` | `horizontal` | Расположение вкладок. vertical — боковое меню на desktop; на остальных раскладках используется горизонтальный ряд. |
| `onTabBarChange` | `((value: string) => void)` | — | Вызывается при выборе продукта. Обновление cards выполняется снаружи. |
| `tabBarItems` | `VerticalTabsSegmentedItem` | `[]` | Вкладки продуктов с иконками. В боковом меню можно добавить описание и ссылку через link. |
| `tabBarValue` | `string` | — | Значение выбранного продукта. Карточки этого продукта передаются в cards. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | `h2` | Тег заголовка. |

##### Related types

**CardPredefinedButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — | Отключена |
| `label` | `string` | — | Текст основной кнопки. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Вызывается при нажатии кнопки или ссылки. Переходы и аналитика остаются у потребителя. |

**CardPredefinedPromoTag**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"primary"` \| `"red"` \| `"violet"` \| `"yellow"` | — | Внешний вид |
| `label` | `string` | — | Текст промо-тега, например «4 000 бонусных рублей». |
| `tooltip` | `QuestionTooltipProps` | — | Содержимое подсказки и доступное имя кнопки «?». Без значения подсказка не выводится. |

**CardTariffOption**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `checked` | `boolean` | — | Включена ли опция в выбранную конфигурацию. |
| `disabled` | `boolean \| undefined` | — | Блокирует переключение опции. |
| `label` | `string` | — | Подпись флажка, например «Добавить IP-адрес». |
| `onChange` | `((checked: boolean) => void) \| undefined` | — | Передаёт новое состояние опции при переключении. |

**CardTariffParameter**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Название характеристики, например «Объём RAM». |
| `value` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Значение характеристики с единицей измерения, если она нужна. |

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionTariffsCard**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `aiButton` | `ButtonFilledAiProps` | — | Кнопка ИИ-помощника под основной. Текст по умолчанию берётся из локали ButtonFilledAi. |
| `backgroundImage` | `string \| undefined` | — | Адрес декоративной фоновой картинки для promo. Без картинки выводится подложка из макета. |
| `button` | `CardPredefinedButton` | — | Основная кнопка. Для promo залитая, для остальных вариантов — контурная. С href выводится ссылка. |
| `children` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Содержимое после параметров, например пояснение или дополнительные поля. |
| `className` | `string \| undefined` | — | CSS-класс карточки. Ширина определяется родительским контейнером. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Описание продукта или нагрузки. |
| `id` | `string` | — | Уникальный идентификатор карточки. Сохраняйте его при обновлении цены и опций. |
| `keepParametersVisible` | `boolean \| undefined` | — | Оставляет значения параметров видимыми, пока загружается цена. |
| `loading` | `boolean \| undefined` | — | Показывает индикаторы загрузки вместо цены и значений параметров. Элементы управления недоступны. |
| `oldPrice` | `string \| undefined` | — | Цена до скидки с валютой. Отображается зачёркнутой справа от текущей цены. |
| `option` | `CardTariffOption` | — | Дополнительная опция тарифа. Состояние хранится у потребителя. |
| `parameters` | `CardTariffParameter` | — | Массив характеристик тарифа в порядке отображения. |
| `period` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Подпись под ценой, например «в месяц с НДС». |
| `price` | `string \| undefined` | — | Готовая цена с валютой. Форматирование и расчёты выполняются снаружи. |
| `promoTag` | `CardPredefinedPromoTag` \| `PromoTagOwnProps` | — | Настройки промо-тега. По умолчанию используется синее декоративное оформление. |
| `title` | `string \| undefined` | — | Название продукта или текст промопредложения. |
| `type` | `"basic"` \| `"detailed"` \| `"promo"` | — | Содержимое карточки: basic — описание продукта, detailed — тариф, promo — предложение собрать конфигурацию. |

### Данные и логика

Сохраняйте объекты прежнего TariffPlans в интеграционном слое. Ключи planId, productType, data, planStatus и price с priceHourNds/priceDayNds/priceMonthNds не зависят от UI.

Пример в demos/tariffs разделён на конфигурации configs/ по продуктам, типы types.ts, чистые адаптеры adapters.ts, реестр продуктов products.ts и композицию TariffsDemo.tsx. Это демонстрационные данные. Они не подменяют действующие тарифы frontend и не обращаются к серверу.

Для интеграции передавайте tabBarValue и onTabBarChange, а в cards — массив объектов SectionTariffsCard. У каждого объекта должен быть уникальный id; остальные поля задают содержимое карточки. Секция создаёт CardPredefined внутри, готовые React-элементы в cards не принимаются.

```tsx
import { SectionTariffs, SectionTariffsCard } from '@ds/site-section';

const cards: SectionTariffsCard[] = [
  {
    id: 'compute-small',
    type: 'detailed',
    price: '641,23 ₽',
    period: 'в месяц с НДС',
    parameters: [{ label: 'Объём RAM', value: '1 ГБ' }],
    promoTag: {
      label: '4 000 бонусных рублей',
      tooltip: { tip: 'Бонусы для тестирования облачных сервисов' },
    },
    button: { label: 'Подключить', href: '/console' },
  },
];

<SectionTariffs container='new' cards={cards} />;
```

Варианты карточки: basic — название и описание продукта, detailed — цена и параметры, promo — промопредложение. Для фоновой картинки promo передайте backgroundImage.

Промо-тег задаётся объектом promoTag с текстом label и необязательной подсказкой tooltip. Основная кнопка настраивается через button, кнопка ИИ-помощника — через aiButton. В них можно передать label, href, target, disabled и onClick. С href основная кнопка становится ссылкой. Без объекта соответствующий элемент не выводится. Карточка сама задаёт оформление, размеры и расположение этих элементов; во время loading кнопки недоступны.

При горизонтальной навигации в `filters` можно передать переключатель периода. Период и опции контролируйте снаружи. При обновлении цены или опций сохраняйте `id` карточки. В примере Compute опция «Добавить IP-адрес» обновляет `plan.data.networkIsNeeded` и цену. Обработчик `onConnect(plan)` получает выбранную конфигурацию. Адаптер S3 выводит тип хранилища, объём и квоты PUT/POST. При нулевой цене тарифа `free-tier` он показывает подпись «Free tier» без периода.

#### Лендинг Kubernetes

У промотарифа Kubernetes своя конфигурация. Передайте цену со скидкой в `price`, а прежнюю цену в `oldPrice`. В примере рядом с ценой 297,60 ₽ показаны зачёркнутые 744 ₽. Кнопка «Подключить» открывает форму консультации, в том числе при ошибке загрузки цены.

### Загрузка

`loading` задаётся у отдельной карточки в `cards`. При `true` скелетоны заменяют цену и значения всех параметров, даже если данные уже заполнены. Подписи параметров, период, описание и бонусная метка остаются видимыми. Кнопки и дополнительная опция недоступны до завершения загрузки.

У карточки `type='detailed'` скелетон цены показывается и до получения `price`. Пока значения параметров неизвестны, можно передать их подписи с `value: undefined`. После ответа достаточно обновить данные и установить `loading: false`; запросы и выбор момента загрузки остаются снаружи.

Вкладки необязательны: без `tabBarItems` секция показывает только карточки, переданные через `cards`. В горизонтальном ряду видны названия продуктов. В боковом меню у выбранного продукта дополнительно видны описание и ссылка из `tabBarItems[].link`.

### Адаптивность

Источник раскладки — AdaptiveProvider. Одновременно отображаются 4 карточки на desktop, 3 на desktopSmall, 2 на tablet и 1 на mobile. При боковом меню desktop отображаются 3 карточки. Остальные доступны через карусель. Тема секции наследуется и может быть задана через стандартные background/containerBackground.

## SectionBenefits

Секция преимуществ с адаптивной сеткой карточек и необязательными вкладками.

Секция преимуществ объединяет заголовок, описание, вкладки и сетку карточек `CardFeature`.

### Примеры использования

#### Выбор категории преимуществ

```tsx
import { PresentSVG } from '@ds/icons/interface/web';
import { SectionBenefits, SectionBenefitsItem } from '@ds/site-section';
import { useState } from 'react';

const TABS = [
  { value: 'infrastructure', label: 'Инфраструктура' },
  { value: 'support', label: 'Поддержка' },
];

const ITEMS: Record<string, SectionBenefitsItem[]> = {
  infrastructure: [
    {
      id: 'trial',
      icon: PresentSVG,
      title: 'Попробуйте бесплатно',
      description: 'Проверьте, как сервис подходит вашему проекту, перед подключением.',
      tag: { label: 'Бесплатно', appearance: 'blue' },
    },
    {
      id: 'regions',
      leading: 'number',
      number: 3,
      title: 'Зоны доступности',
      tag: { label: 'Инфраструктура' },
    },
    {
      id: 'scale',
      leading: 'none',
      title: 'Рост вместе с проектом',
      description: 'Добавляйте ресурсы по мере роста нагрузки.',
      tags: [{ label: 'IaaS' }, { label: 'PaaS' }],
    },
  ],
  support: [
    { id: 'manager', title: 'Помощь экспертов', description: 'Специалисты помогут выбрать и настроить сервисы.' },
  ],
};

export function Benefits() {
  const [value, setValue] = useState(TABS[0].value);

  return (
    <SectionBenefits
      container='new'
      title='Преимущества'
      description='Что вы получаете, выбирая наш продукт'
      items={ITEMS[value]}
      columns={3}
      layoutPresets={{ mobile: { columns: 2 } }}
      tabBarItems={TABS}
      tabBarValue={value}
      onTabBarChange={setValue}
    />
  );
}
```

### Props

**SectionBenefitsProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"filled"` \| `"plain"` | `filled` | Оформление всех карточек. По умолчанию filled с тёмной подложкой. Карточки plain используют тему контейнера. |
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `buttons` | `SectionMoreButton` | — | Действия внизу секции. Кнопки идут в порядке массива и переносятся на узких экранах. |
| `className` | `string` | — | CSS-класс корня. |
| `columns` | `"1"` \| `"2"` \| `"3"` \| `"4"` | — | Количество колонок на desktop и desktopSmall, по умолчанию 3. Допускаются значения от 1 до 4. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultTabBarValue` | `string` | — | Вкладка, выбранная при первом показе без tabBarValue. По умолчанию — первая доступная вкладка. |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `emptyState` | `ReactNode` | — | Содержимое вместо пустой сетки. По умолчанию — «Ничего не найдено» на выбранном языке. |
| `footnote` | `string` | — | Сноска под карточками перед кнопками. Поддерживает HTML. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `items` | `SectionBenefitsItem` | — | Массив `SectionBenefitsItem[]` в порядке отображения. Каждый элемент содержит id и содержимое CardFeature. |
| `layoutPresets` | `SectionBenefitsLayoutPresets` | — | Количество колонок для отдельных раскладок. На tablet и mobile доступны 1 и 2, по умолчанию 2 и 1 соответственно. |
| `moreButton` | `SectionMoreButton` | — | Кнопка «Показать еще» в футере. |
| `onTabBarChange` | `((value: string) => void)` | — | Получает value при выборе вкладки пользователем или автоматической замене недоступной вкладки. Родитель обновляет items. |
| `tabBarItems` | `TabsSegmentedItem` | — | Вкладки над карточками. Каждая содержит label и уникальное value. Без списка вкладки не отображаются. |
| `tabBarValue` | `string` | — | Выбранная вкладка. Используется вместе с onTabBarChange, если выбором управляет родительский компонент. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | — | Тег заголовка. |
| `titleType` | `"centered"` \| `"descriptionRight"` \| `"descriptionUnderTitle"` \| `"small"` | — | Раскладка заголовка. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionBenefitsColumns` = `"1"` \| `"2"` \| `"3"` \| `"4"`

- `SectionBenefitsItem` = `CardFeatureContentProps & { id: string; }`

**SectionBenefitsLayoutPresets**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `desktop` | `SectionBenefitsColumns` | — |  |
| `desktopSmall` | `SectionBenefitsColumns` | — |  |
| `mobile` | `{ columns: 1 \| 2; } \| undefined` | — |  |
| `tablet` | `{ columns: 1 \| 2; } \| undefined` | — |  |

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionMoreButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | CSS-класс кнопки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Ссылка. Если задана, кнопка рендерится как `<a>`. |
| `label` | `string \| undefined` | — | Текст кнопки. По умолчанию — «Показать еще» из локали пакета. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Колбэк клика. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть ссылку. Применяется при заданном `href`. |

### Данные и вкладки

`items` задаёт порядок карточек. У каждого элемента есть стабильный `id` и заголовок `title`.

| Карточка | Настройка |
| --- | --- |
| Информационная | `icon` над заголовком и необязательная угловая метка `tag` |
| Числовая | `leading="number"`, обязательное `number` и необязательная угловая метка `tag` |
| Продуктовая | `leading="none"` и список `tags` под описанием |
| Базовая | `appearance="plain"` у секции. Вся сетка использует тему контейнера и карточки без подложки |

Метка `tag` принимает `label`, `appearance` и `roleAppearance` из `PromoTag`. В списке `tags` видны первые два тега с непустой подписью. `href` делает карточку ссылкой. Карточка с одним `onClick` работает как кнопка. `disabled` отключает действие карточки.

Передайте в `items[].description` обычный текст или HTML-строку из CMS. Карточка очищает HTML через `RichText` и сохраняет ссылки и списки. Для карточки со ссылками внутри описания опустите `href` и `onClick` самой карточки.

Вкладки необязательны. `tabBarItems` задаёт их подписи и значения, `defaultTabBarValue` — начальный выбор. Для внешнего управления используются `tabBarValue` и `onTabBarChange`. Компонент сообщает о выборе, а потребитель передаёт нужный массив `items`. Запросов, фильтрации данных и маршрутизации внутри секции нет. При удалении или отключении выбранной вкладки в неуправляемом режиме секция выбирает первую доступную и вызывает `onTabBarChange` с её значением.

Под карточками можно вывести сноску `footnote` с HTML-разметкой и список действий `buttons`. Для каждой ссылки задайте `label`, `href` и при необходимости `target`. Секция выводит сноску перед действиями. Кнопки сохраняют порядок и переносятся на узком экране.

При пустом `items` выводится `emptyState` или текст «Ничего не найдено» из локали пакета. Для загрузки или ошибки в `emptyState` можно передать соответствующий элемент. `moreButton` добавляет кнопку внизу секции; решение о загрузке или раскрытии следующих карточек принимает потребитель.

### Адаптивность и тема

| Раскладка | Колонки по умолчанию | Допустимые значения | Вкладки |
| --- | --- | --- | --- |
| desktop / desktopSmall | 3 | 1–4 | Переносятся на следующую строку |
| tablet | 2 | 1–2 | Прокручиваются горизонтально |
| mobile | 1 | 1–2 | Прокручиваются горизонтально |

`columns` принимает числа `1 | 2 | 3 | 4` для desktop и desktopSmall. В `layoutPresets` можно переопределить любую раскладку. Например, `layoutPresets={{ mobile: { columns: 2 } }}` размещает карточки в две колонки на телефоне. Ширина экрана для каждой раскладки задаётся в `AdaptiveProvider`.

По умолчанию у карточек тёмная подложка и расстояние 2 px между ними. В режиме `appearance="plain"` расстояние составляет 32 px на desktop и desktopSmall, 16 px на tablet и mobile. Высота карточек в одной строке выравнивается по самой высокой карточке. У вкладок размер `l` на всех раскладках.

`background` и `containerBackground` настраивают фон и тему секции так же, как в `SectionBasic`. Карточки наследуют плотность, платформу и бренд.

## SectionPersonalManager

Секция с персональным менеджером, преимуществами сопровождения и действием для консультации.

Секция на основе `SectionBasic`: карточка менеджера, список преимуществ и существующая `CtaAccentCard` для перехода к консультации.

#### Персональный менеджер

```tsx
import { UsersSVG } from '@ds/icons/interface/product';
import { CloudArrowSVG, RoundUserStarSVG } from '@ds/icons/interface/web';
import { SectionPersonalManager, SectionPersonalManagerItem, SectionPersonalManagerProps } from '@ds/site-section';

import managerImage from '../assets/personal-manager.webp?url';

export const MANAGER: SectionPersonalManagerProps['manager'] = {
  title: 'Техническая поддержка',
  description: 'Проведем бесплатную консультацию по вашему проекту, ответим на вопросы и подберем лучшее решение',
  tags: ['Настройка сервисов', 'Проблемы с доступом', 'Производительность', 'Биллинг и оплата', 'Безопасность'],
  image: { src: managerImage, alt: '' },
};

export const ITEMS: SectionPersonalManagerItem[] = [
  { id: 'experts', icon: UsersSVG, content: '2 000+ экспертов в области IT, кибербезопасности и AI' },
  {
    id: 'migration',
    icon: CloudArrowSVG,
    content: 'Проверенные методологии и лучшие практики миграции в облако',
  },
  {
    id: 'manager',
    icon: RoundUserStarSVG,
    content: 'Персональный менеджер для сопровождения ваших задач',
    priority: true,
  },
];

export const PROMO: SectionPersonalManagerProps['promo'] = {
  title: 'Получить консультацию',
  compactTitle: 'Получить консультацию',
  value: '24/7',
  href: '/consultation',
};

export function PersonalManager() {
  return <SectionPersonalManager container='new' manager={MANAGER} items={ITEMS} promo={PROMO} />;
}
```

### Props

**SectionPersonalManagerProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `items` | `SectionPersonalManagerItem` | — | Массив `SectionPersonalManagerItem[]` в порядке отображения. Если список пуст или не задан, карточки преимуществ не показываются. |
| `manager` | `SectionPersonalManagerInfo` | — | Данные большой карточки менеджера: заголовок, описание, темы консультации и изображение. |
| `promo` | `SectionPersonalManagerPromo` | — | Акцентная карточка со ссылкой или кнопкой консультации. Если не задана, не показывается. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | `h2` | Тег заголовка. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionPersonalManagerInfo**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `description` | `string \| undefined` | — | Текст под заголовком карточки, например описание помощи менеджера. |
| `image` | `SiteImageProps` | — | Изображение менеджера. Доступны поля `src`, `alt`, `loading` и `onError` из `SiteImageProps`. Передайте пустой alt, если изображение декоративное и не требует описания. |
| `tags` | `string[] \| undefined` | — | Темы консультации, которые показываются тегами. Если список пуст или не задан, теги не показываются. |
| `title` | `string` | — | Заголовок карточки менеджера. |

**SectionPersonalManagerItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string` | — | Текст на карточке преимущества. |
| `icon` | `IconImage` \| `IconSource` | — | Иконка преимущества размером 40 пикселей. Принимает JSX, компонент иконки, URL или объект с src и alt. |
| `id` | `string` | — | Уникальный идентификатор преимущества. |
| `priority` | `boolean \| undefined` | — | Показывает это преимущество перед остальными на телефоне. На других экранах сохраняется порядок из items. |

**SectionPersonalManagerPromo**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `caption` | `string \| undefined` | — | Подпись над заголовком. Показывается только в размерах l и xl. |
| `compactTitle` | `string \| undefined` | — | Короткий заголовок для размеров xs, s и m. Если не задан, используется title. |
| `disabled` | `boolean \| undefined` | — | Запрещает переход по ссылке и вызов onClick. |
| `href` | `string \| undefined` | — | Адрес страницы, на которую ведёт вся карточка. Без href карточка с onClick работает как кнопка. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Вызывается при клике по карточке. Переход по ссылке можно отменить через event.preventDefault(). |
| `target` | `string \| undefined` | — | Где открыть ссылку. Например, _blank — в новой вкладке. |
| `title` | `string` | — | Заголовок карточки. |
| `value` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Крупное число или другой React-элемент вверху карточки. Показывается только в размерах l и xl. |

### Содержимое

`manager` задаёт заголовок карточки, описание, теги и изображение. Заголовок менеджера на один уровень ниже заголовка секции. Если у секции нет заголовка, карточка использует сам `titleTag` (по умолчанию `h2`). Описание выводится абзацем, теги — через `Tag`, изображение — через `SiteImage`. `manager.image` принимает поля `src`, `alt`, `loading` и `onError` из `SiteImageProps`.

`items` принимает массив `SectionPersonalManagerItem[]`. У каждого преимущества есть уникальный `id`, текст `content` и необязательная иконка. В `icon` можно передать JSX, компонент иконки, URL или объект `{ src, alt }`. `priority` переносит выбранное преимущество в начало списка на мобильном экране.

`promo` принимает содержимое и действие `CtaAccentCard`: ссылку `href` или обработчик `onClick(event)`. Обработчик получает событие исходной ссылки или кнопки и может отменить переход через `event.preventDefault()`. `disabled` отключает действие.

Без `promo` карточка консультации скрыта. Пустой `items` скрывает преимущества, пустой `manager.tags` — теги. Без `manager.image` карточка использует всю ширину для текста. Загрузка данных остаётся у потребителя; `manager.image.onError` позволяет обработать ошибку изображения.

### Адаптивность

Раскладка наследуется из `AdaptiveProvider`; отдельного пропса `layoutType` нет. Тема внешней секции и её отступы настраиваются через пропсы `SectionBasic`. Карточки менеджера и преимуществ используют тёмную тему макета, CTA — акцент текущего бренда.

| Раскладка    | Карточка менеджера        | Преимущества                                   | CTA                |
| ------------ | ------------------------- | ---------------------------------------------- | ------------------ |
| desktop      | Фото справа               | Три колонки, иконка рядом с текстом            | Справа, размер `l` |
| desktopSmall | Фото справа               | Три колонки, иконка над текстом                | Внизу, размер `m`  |
| tablet       | Фото справа               | Три колонки, иконка над текстом                | Внизу, размер `xs` |
| mobile       | Фото под текстом и тегами | Одна колонка, сначала элементы с `priority`    | Внизу, размер `xs` |

Размеры CTA передаются через `layoutPresets` существующего компонента. Длинные тексты увеличивают высоту карточек.

## SectionCardsBenefitsPromo

Секция преимуществ с промокарточками.

Секция преимуществ по макету `sectionCardsBenefitsPromo`: заголовок и сетка карточек с иконками. На desktop и tablet — три колонки с зазором 2px, на mobile — одна колонка.

#### Преимущества

```tsx
import { AiAssistantSVG, CloudChartSVG, ShieldDatacenterSVG } from '@ds/icons/interface/web';
import { SectionCardsBenefitsPromo } from '@ds/site-section';

const ITEMS = [
  {
    icon: AiAssistantSVG,
    title: 'Персональный ИИ-помощник',
    description: 'Поможет с повседневными задачами в облаке',
    link: '#assistant',
  },
  {
    icon: CloudChartSVG,
    title: '130+ сервисов',
    description: 'От размещения сайта до запуска ML-моделей',
    link: '#services',
  },
  {
    icon: ShieldDatacenterSVG,
    title: 'Защищенные ЦОД',
    description: 'Надёжная инфраструктура для ваших данных',
    link: '#security',
  },
];

export function SectionCardsBenefitsPromoDemo() {
  return <SectionCardsBenefitsPromo title='Почему нас выбирают' items={ITEMS} />;
}
```

### Props

**SectionCardsBenefitsPromoProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `buttons` | `SectionMoreButton` | — | Действия внизу секции. Кнопки идут в порядке массива и переносятся на узких экранах. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции. По умолчанию new. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `defaultTabBarValue` | `string` | — | Изначально выбранная вкладка (uncontrolled). |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `filterItems` | `CustomOptionProps` \| `DroplistAdaptiveProps` \| `DroplistListProps` \| `DroplistMobileSlots` \| `EmptyState` \| `FieldSelectDecoratorProps` \| `FieldSelectProps` \| `PublicListContextType` \| `ScrollProps` \| `SelectionState` | — | Поля-фильтры под вкладками. Рендерятся как `FieldSelect` размера `l`. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `itemTitleTag` | `"h3"` \| `"h4"` \| `"h5"` \| `"h6"` | `h3` | HTML-тег заголовков карточек. По умолчанию h3. |
| `items` | `SectionCardsBenefitsPromoItem` | — | Карточки в порядке отображения. При пустом списке сетка скрыта. |
| `moreButton` | `SectionMoreButton` | — | Кнопка «Показать еще» в футере. |
| `onTabBarChange` | `((value: string) => void)` | — | Колбэк выбора вкладки: значение `value` выбранного элемента `tabBarItems`. |
| `pagination` | `PaginationProps` | — | Пагинация в футере. |
| `tabBarItems` | `TabsSegmentedItem` | — | Вкладки под заголовком. Без `tabBarValue` / `defaultTabBarValue` изначально выбрана первая доступная. |
| `tabBarValue` | `string` | — | Выбранная вкладка (controlled), например из параметра URL `?tab=ai`. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | — | Тег заголовка. |
| `titleType` | `"centered"` \| `"descriptionRight"` \| `"descriptionUnderTitle"` \| `"small"` | — | Раскладка заголовка. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

**SectionCardsBenefitsPromoItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `string \| undefined` | — | Адрес фонового изображения, которое появляется при наведении или фокусе. Если не задан, используется стандартный узор. |
| `className` | `string \| undefined` | — | CSS-класс карточки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Текст под заголовком с поддержкой HTML и ссылок. У статичных карточек виден сразу. У карточек с действием на компьютере раскрывается при наведении или фокусе, на планшете и телефоне виден сразу. |
| `disabled` | `boolean \| undefined` | — | Запрещает переход по ссылкам и вызов onClick. |
| `icon` | `IconImage` \| `IconSource` | — | Иконка карточки. Принимает JSX, компонент иконки, URL или объект изображения с полями src и alt. |
| `link` | `string \| undefined` | — | Адрес страницы, на которую ведёт карточка. Ссылки внутри description работают отдельно. |
| `onClick` | `((event: MouseEvent<HTMLDivElement \| HTMLAnchorElement>) => void) \| undefined` | — | Вызывается при клике по карточке или её основной ссылке. Ссылки внутри description его не вызывают. Переход можно отменить через event.preventDefault(). |
| `title` | `string` | — | Заголовок карточки. |

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionMoreButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | CSS-класс кнопки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Ссылка. Если задана, кнопка рендерится как `<a>`. |
| `label` | `string \| undefined` | — | Текст кнопки. По умолчанию — «Показать еще» из локали пакета. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Колбэк клика. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть ссылку. Применяется при заданном `href`. |

### Замена прежнего компонента

Замените импорт из `src/components/SectionCardsBenefitsPromo` на `@ds/site-section`. Пропсы `title`, `id`, `items` и поля карточек `icon`, `title`, `description`, `link`, `background`, `onClick` сохраняются. Обязателен только `items`.

`icon` принимает React-элемент, компонент иконки, URL или объект изображения с полями `src` и `alt`. Компоненты иконок, использовавшиеся во frontend, можно передавать без изменений. Строковые имена из локального реестра frontend нужно разрешать в иконку в приложении; UI-пакет не зависит от его реестра.

Передайте прежний `subtitle` в `description` секции. По умолчанию подпись выводится под заголовком. Поле `items[].description` поддерживает HTML-разметку, в том числе ссылки. `link` задаёт переход по карточке; ссылки внутри описания работают независимо. `onClick` установлен на основной ссылке при наличии `link`, иначе — на карточке. Обработчик получает React `MouseEvent`: `currentTarget` — ссылка или карточка соответственно, `preventDefault()` отменяет переход. Для карточки с onClick без ссылки поддерживаются Enter и пробел. Статичная карточка без действия не включается в Tab-порядок. Аналитика и маршрутизация остаются в приложении.

На странице «О компании» прежняя обёртка сама добавляла обработчик к карточкам со ссылкой. При замене обёртки передайте обработчик через `items[].onClick`. Хук приложения отправит событие `analytics.clicks` с прежним идентификатором карточки и вызовет `router.push` для внутреннего перехода. Ссылки на телефон и почту в описании сохранят своё действие.

```tsx
'use client';

import { SectionCardsBenefitsPromo, type SectionCardsBenefitsPromoProps } from '@ds/site-section';
import { useGetLinkClickHandler } from 'src/hooks/useGetLinkClickHandler';

export function AboutBenefits({ items, ...props }: SectionCardsBenefitsPromoProps) {
  const getLinkClickHandler = useGetLinkClickHandler();
  const cards = items.map(item => {
    if (!item.link || item.onClick) return item;

    return {
      ...item,
      onClick: getLinkClickHandler(item.link, {
        clickContent: 'card',
        clickZoneCategory: 'site-body',
        uniqueId: `benefits-card-promo-${item.title}`,
      }),
    };
  });

  return <SectionCardsBenefitsPromo {...props} items={cards} />;
}
```

Добавлен необязательный `moreButton` в формате `SectionBasic`: `label`, `href`, `onClick`, `data-test-id`. Без него кнопка не отображается; список не обрезается автоматически.

### Типографика и компоненты

Каркас — `SectionBasic`, заголовочный блок — `SectionTitle`, кнопка футера — `Button`, изображения — `SiteImage`. Типографика названия и описания карточки задаётся в SCSS через `composite-var`; HTML описания очищается через `RichText`. Заголовок секции по умолчанию использует `h2`, заголовки карточек — `h3`. Для вложенной секции задайте уровни через `titleTag` и `itemTitleTag`.

Поддерживаются `className`, `data-*` и ARIA-атрибуты секции и элементов `items`. `disabled` отключает действие карточки и ссылки в описании. Текст описания доступен скринридеру. `icon` поддерживает компоненты memo/forwardRef и иконки внутри Fragment.

На desktop заголовок карточки использует `thin/headline/s`, описание — `thin/body/m` (16/24 при плотности comfort). На tablet/mobile — `thin/title/l` и `thin/body/m`. Размеры следуют платформе и плотности темы.

### Раскладка и тема

Компонент получает `layoutType` из `AdaptiveProvider`, новые обязательные пропсы не добавляются. В прежнем компоненте на tablet было две колонки, в новом макете — три. На desktop и desktopSmall обычная высота карточки — 312 px. Если заголовку нужно больше места, карточка растёт по высоте. Длинное описание можно прокрутить внутри карточки. На tablet и mobile высота зависит от содержимого.

Внешний фон секции следует цветовой схеме страницы. По умолчанию контейнер с заголовком, карточками и кнопкой использует тёмную схему. Её можно изменить через `containerBackground.theme`. Плотность наследуется от страницы.

### Состояния карточек

У статичных карточек описание видно сразу на всех экранах. У карточек со ссылкой или обработчиком на desktop описание появляется при наведении или фокусе с клавиатуры, на tablet и mobile видно постоянно. Скрытое описание доступно скринридеру, а основная ссылка связана с ним через `aria-describedby`. Паттерн, иконка и заголовок плавно меняются через SCSS. В `background` можно передать собственный паттерн; без него используется ячейка паттерна из Figma в цветах текущей темы. Фокус обведён акцентной рамкой, при нажатии появляется слой состояния. Фоновое изображение выводится через `SiteImage`.

## SectionLeading

Секция достижений с иллюстрациями, заголовками карточек и сноской.

Секция достижений по макету `sectionLeading`: иллюстрации, заголовки карточек и сноска. На desktop и tablet карточки расположены в три колонки, на mobile — последовательно.

#### Достижения компании

```tsx
import { CONTAINER, SECTION_COLORS, SectionLeading } from '@ds/site-section';

import ai from '../assets/leading/ai.png?url';
import iaas from '../assets/leading/iaas.png?url';
import paas from '../assets/leading/paas.png?url';

const ITEMS = [
  { value: '№1', label: 'на рынке AI', description: 'CNews Analytics, 2023', image: ai },
  { value: '№1', label: 'по темпам роста IaaS', description: 'iKS-Consulting, 2024', image: iaas },
  { value: '№1', label: 'в сегменте PaaS', description: 'iKS-Consulting, 2024', image: paas },
];

export function SectionLeadingDemo() {
  return (
    <SectionLeading
      container={CONTAINER.New}
      title='Cloud.ru — ведущий провайдер облачных и AI-технологий'
      backgroundColor={SECTION_COLORS.NeutralBackground}
      items={ITEMS}
      footerDescription='По данным исследований рынка облачных и AI-сервисов.'
    />
  );
}
```

### Props

**SectionLeadingProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `backgroundColor` | `"graphite-accent-default"` \| `"neutral-background"` \| `"neutral-background1-level"` | `neutral-background1-level` | Фон секции. Нейтральные варианты следуют теме страницы, graphite-accent-default задаёт тёмную тему. По умолчанию neutral-background1-level. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `footerDescription` | `string` | — | Сноска под карточками, например название источника исследования. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `itemTitleTag` | `"h3"` \| `"h4"` \| `"h5"` \| `"h6"` | `h3` | HTML-тег заголовков карточек. По умолчанию h3. |
| `items` | `CardLeadingItem` | — | Массив `CardLeadingItem[]` в порядке отображения. Секция показывает первые три карточки. При пустом массиве карточки скрыты. |
| `moreButton` | `SectionMoreButton` | — | Кнопка «Показать еще» в футере. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | — | Тег заголовка. |
| `titleType` | `"centered"` \| `"descriptionRight"` \| `"descriptionUnderTitle"` \| `"small"` | — | Раскладка заголовка. |

##### Related types

**CardLeadingItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Пояснение под заголовком карточки, например название исследования. |
| `image` | `string` | — | Адрес иллюстрации достижения. Изображение сохраняет пропорции и считается декоративным. |
| `label` | `string` | — | Подпись после значения, например «на рынке AI». |
| `value` | `string` | — | Значение достижения, например «№1» или «15». Выводится перед label; пустая строка оставляет в заголовке только label. |

- `SectionColor` = `"graphite-accent-default"` \| `"neutral-background"` \| `"neutral-background1-level"`

- `SectionContainer` = `"new"` \| `"old"`

**SectionMoreButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string \| undefined` | — | CSS-класс кнопки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Ссылка. Если задана, кнопка рендерится как `<a>`. |
| `label` | `string \| undefined` | — | Текст кнопки. По умолчанию — «Показать еще» из локали пакета. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Колбэк клика. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть ссылку. Применяется при заданном `href`. |

### Замена прежнего компонента

При переходе с `@cloud-ru/uikit-product-site-section` импортируйте `SectionLeading` и `SectionLeadingProps` из `@ds/site-section`. Формат обязательного пропа `items` сохраняется. Уберите проп `layoutType`. Секция получает раскладку из общего `AdaptiveProvider`.

Обязательно укажите контейнер. Для новой сетки передайте `container='new'`, для страниц с прежней шириной контента и отступами — `container='old'`.

На широких экранах описание по умолчанию располагается справа от заголовка. Чтобы вывести его под заголовком на всех экранах, передайте `titleType='descriptionUnderTitle'`.

Чтобы разместить кнопку под сноской на фоне секции, передайте `moreButton` с текстом `label` и идентификатором `data-test-id`. Для перехода на другую страницу укажите `href`. Обработчик `onClick` работает и у ссылки, и у обычной кнопки.

`items` принимает массив `CardLeadingItem[]`. Поля карточки — `value`, `label`, `description`, `image`, `data-test-id` и ARIA-атрибуты. `value` и `label` объединяются в заголовок карточки, `description` выводится под ним; `image` — URL иллюстрации. Для заголовка без значения можно передать `value: ''`.

При переносе добавьте нужный текст из `subtitle` в `description` и уберите `titleSectionSize`. Размер заголовка зависит от раскладки. Проп `titleTag` принимает значения от `h1` до `h4`. По умолчанию `SectionBasic` выводит заголовок уровня `h2`.

`backgroundColor` поддерживает `neutral-background1-level`, `neutral-background` и `graphite-accent-default`. По умолчанию используется `neutral-background1-level`, как в прежнем компоненте. В примере Figma выбран `neutral-background`. `graphite-accent-default` задаёт тёмную тему секции.

### Тема

Фон секции, заголовочный блок и сноска наследуют `colorScheme` из общего `RootThemeProvider` или ближайшего `ChildThemeProvider`. Ряд карточек всегда использует `dark`, как в Figma: переключение темы страницы не меняет фон и текст карточек. Значение `backgroundColor='graphite-accent-default'` задаёт тёмную тему всей секции.

### Адаптивность

Раскладка определяется общим `AdaptiveProvider` через `useAdaptiveLayout()`. При изменении контекста секция и её содержимое обновляются вместе. Для принудительной раскладки поддерево можно обернуть в `AdaptiveProvider`; платформа темы задаётся согласованно через провайдер темы. Подробнее — [модель адаптивности](/snack-v2/patterns/adaptive/).

Секция показывает первые три элемента `items`: на desktop и tablet — в ряд, на mobile — вертикально. Карусели и автоматического переключения нет; пропс `autoSwipe` прежнего компонента не поддерживается. В VisualMatrix для tablet задана плотность `compact`, для desktop и mobile — `comfort`.

Высоты карточек минимальные, длинные заголовки и описания увеличивают их. Изображения сохраняют пропорции. Данные доступны при серверном рендеринге без ожидания измерения контейнера.

### Типографика и компоненты

Заголовок и описание выводит `SectionBasic`. На десктопе описание расположено справа от заголовка, на планшете и телефоне — под ним. Оба поля поддерживают HTML через `RichText`.

Заголовки карточек по умолчанию используют `h3`. Для вложенной секции укажите уровень через `itemTitleTag`. Иллюстрации выводит `SiteImage`.

В макете основной заголовок использует `thin/display/m` на desktop, `thin/headline/l` на tablet и `thin/headline/m` на mobile. Заголовки карточек — `thin/headline/l` на desktop и `thin/title/l` на tablet/mobile. Подпись карточки — `thin/body/l`, сноска — `thin/body/s`. Численные размеры зависят от платформы и плотности темы.

## SectionPartners

Секция с историями партнёров. По логотипу посетитель выбирает цитату, изображение и ссылку на кейс.

Посетитель выбирает логотип партнёра, чтобы увидеть его цитату и изображение. Из выбранной истории можно перейти к полному кейсу. Ссылка на все кейсы общая для секции.

### Примеры использования

#### Выбор истории партнёра

```tsx
import { SectionPartners } from '@ds/site-section';
import { useState } from 'react';

import { ALL_CASES_LINK, PARTNERS } from '../../stories/SectionPartners/fixtures';

export function Partners() {
  const [partner, setPartner] = useState(PARTNERS[0].value);

  return (
    <SectionPartners
      container='new'
      title='Истории партнёров'
      items={PARTNERS}
      value={partner}
      onChange={setPartner}
      allCasesLink={ALL_CASES_LINK}
    />
  );
}
```

### Props

**SectionPartnersProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `allCasesLink` | `{ title: string; href: string; target?: string; }` | — | Акцентная ссылка на страницу со всеми кейсами. |
| `autoPlayInterval` | `number` | `6000` | Интервал смены кейсов в миллисекундах. По умолчанию 6000. Значение 0 отключает автопоказ. |
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | `section-partners` | Идентификатор для поиска элемента в автотестах. |
| `defaultValue` | `string` | — | Изначально выбранный кейс. По умолчанию показывается первый в списке. |
| `description` | `string` | — | Описание. Строка может содержать HTML-разметку. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `items` | `SectionPartnersItem` | — | Кейсы в порядке показа. При пустом списке остаются заголовок и ссылка на все кейсы. |
| `onChange` | `((value: string) => void)` | — | Получает идентификатор нового кейса при ручном или автоматическом переходе. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | — | Тег заголовка. |
| `value` | `string` | — | Выбранный кейс, если выбором управляет родитель. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

**SectionPartnersItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `caseLink` | `{ href: string; target?: string; } \| undefined` | — | Ссылка «Смотреть кейс» под цитатой. Подпись зависит от языка интерфейса. |
| `image` | `SiteImageProps` | — | Иллюстрация кейса. Для декоративного изображения передайте пустой alt. |
| `logo` | `SiteImageProps` | — | Логотип на тёмном фоне. В alt передайте название партнёра для кнопки выбора. |
| `quote` | `string` | — | Цитата партнёра до 150 видимых символов с пробелами. Тег `<mark>` выделяет фрагмент акцентным цветом. |
| `value` | `string` | — | Уникальный идентификатор кейса для выбора по логотипу. |

### Содержимое

Передайте истории в порядке показа через `items`. Для каждой истории задайте поля `SectionPartnersItem`.

- `value` — уникальный идентификатор партнёра.
- `logo` — логотип для тёмного фона. В `logo.alt` укажите название партнёра, чтобы его можно было выбрать с помощью программы экранного доступа.
- `image` — иллюстрация истории с адресом `src` и текстовым описанием `alt`. Для декоративной иллюстрации передайте пустую строку в `alt`.
- `quote` — цитата до 150 видимых символов с пробелами. Оберните фрагмент в `<mark>…</mark>`, чтобы выделить его зелёным в теме сайта. В карточке видно до шести строк.
- `caseLink` — необязательная ссылка на полный кейс. Подпись зависит от языка интерфейса. В русской локали кнопка показывает «Смотреть кейс».

```ts
import type { SectionPartnersItem } from '@ds/site-section';

const partner: SectionPartnersItem = {
  value: 'sever',
  logo: { src: '/partners/sever/logo.svg', alt: 'Север' },
  image: { src: '/partners/sever/warehouse.webp', alt: 'Распределительный центр компании «Север»' },
  quote: 'Теперь склад получает заказы из всех магазинов <mark>в одной системе</mark>.',
  caseLink: { href: '/cases/sever' },
};
```

Для перехода к списку кейсов передайте `allCasesLink` с адресом `href` и подписью `title`. При пустом `items` секция показывает заданные заголовок, описание и ссылку на все кейсы.

Ширина и отступы зависят от `container`. Для страницы после редизайна используйте `new`, для совместимости с прежней сеткой — `old`. Размеры для каждой раскладки приведены в документации **SectionBasic**.

### Выбор партнёра

По умолчанию секция показывает первого партнёра. Чтобы открыть другую историю при первом показе, передайте её `value` в `defaultValue`. Если выбранного партнёра хранит родительский компонент, передайте его идентификатор в `value`. При ручном и автоматическом переходе `onChange` получает идентификатор следующего партнёра.

Секция автоматически переходит к следующей истории каждые шесть секунд. Автопоказ приостанавливается, пока указатель мыши или клавиатурный фокус находится в блоке с кейсами. Когда оба покидают блок, автопоказ продолжается. При включённой системной настройке уменьшения движения посетитель переключает истории вручную по логотипам.

`autoPlayInterval` задаёт интервал в миллисекундах. Значение `0` отключает автоматическое переключение.

### Адаптивность

На десктопе цитата и изображение стоят рядом. Под ними в одном ряду расположены логотипы и ссылка на все кейсы. На планшете ссылка переходит под логотипы. На телефоне изображение располагается над цитатой, а логотипы занимают до трёх колонок.

## SectionRelationsCarousel

Карусель связанных мероприятий, статей и курсов для страниц сайта.

Разместите секцию в конце статьи или на странице продукта, чтобы читатель мог открыть другие материалы по теме.

### Демо

#### Материалы по теме

```tsx
import { SectionRelationsCarousel, SectionRelationsCarouselItem } from '@ds/site-section';

import ai from '../assets/leading/ai.png?url';
import iaas from '../assets/leading/iaas.png?url';
import paas from '../assets/leading/paas.png?url';

export const RELATIONS_ITEMS: SectionRelationsCarouselItem[] = [
  {
    id: 'cloud-conference',
    type: 'eventUpcoming',
    title: 'Облачная инфраструктура для бизнеса',
    meta: 'Конференция · Онлайн',
    date: '20 июля',
    dateHint: 'через 3 дня',
    participantsCount: 95,
    href: '/events/cloud-conference',
    image: { src: iaas, alt: '' },
  },
  {
    id: 'deploy-webinar',
    type: 'eventPast',
    title: 'Как развернуть приложение в облаке',
    meta: 'Вебинар · Онлайн',
    hasRecording: true,
    href: '/events/deploy-webinar',
    image: { src: paas, alt: '' },
  },
  {
    id: 'ai-model',
    type: 'blog',
    title: 'Как выбрать модель для ИИ-помощника',
    meta: 'Блог · 8 минут',
    href: '/blog/ai-model',
    target: '_blank',
    image: { src: ai, alt: '' },
  },
  {
    id: 'cloud-basics',
    type: 'course',
    title: 'Основы облачных вычислений',
    meta: 'Курс · 4 часа',
    href: '/education/cloud-basics',
    target: '_blank',
    image: { src: iaas, alt: '' },
  },
  {
    id: 'cloud-certification',
    type: 'course',
    title: 'Облачный инженер',
    meta: 'Сертификация',
    actionLabel: 'Подробнее о сертификации',
    href: '/education/cloud-certification',
    target: '_blank',
    image: { src: paas, alt: '' },
  },
];

export function SectionRelationsCarouselDemo() {
  return <SectionRelationsCarousel container='new' title='Материалы по теме' items={RELATIONS_ITEMS} />;
}
```

### Примеры использования

Передайте материалы в `items` в порядке показа. У каждого материала есть уникальный `id` и пропсы `CardRelation` из `@ds/site-cards`. В одном списке можно сочетать предстоящее мероприятие (`eventUpcoming`), прошедшее мероприятие (`eventPast`), статью (`blog`) и курс (`course`).

На компьютере видно три карточки, на планшете две, на телефоне одну. Стрелки на компьютере, индикаторы страниц и свайп переключают по одной карточке. Когда все материалы помещаются, секция скрывает навигацию. Передайте `loading`, пока загружаются материалы. Если `items` пуст, секция сохранит заголовок и покажет скелетоны по числу видимых карточек. При обновлении уже заполненного списка карточки останутся доступны. Когда загрузка завершена и список пуст, секция скрывается вместе с заголовком.

### Props

**SectionRelationsCarouselProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | — | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | `section-relations-carousel` | Идентификатор для поиска элемента в автотестах. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `items` | `SectionRelationsCarouselItem` | — | Материалы в порядке показа. После загрузки пустой массив скрывает секцию. |
| `loading` | `boolean` | `false` | Показывает скелетоны до появления первых материалов. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | `h2` | Тег заголовка. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

- `SectionRelationsCarouselItem` = `CardRelationProps & { id: string; }`

## SectionCaseCarousel

Карусель кейсов клиентов с логотипами, отраслями и ссылками на проекты.

Разместите карусель на странице продукта, чтобы показать, какие задачи с ним решили клиенты. Вся карточка ведёт на страницу кейса.

### Примеры использования

#### Кейсы клиентов

```tsx
import { CASE_CAROUSEL_TEST_IDS, SectionCaseCarousel, SectionCaseCarouselItem } from '@ds/site-section';

function logo(name: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 136 48">
    <text x="0" y="35" fill="${color}" font-family="Arial,sans-serif" font-size="30" font-weight="bold">${name}</text>
  </svg>`;
  return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, alt: name };
}

export const CASE_ITEMS = [
  {
    id: 'sever',
    logo: logo('Север', '#3864ca'),
    categories: ['Розничная торговля'],
    title: 'Как сеть магазинов <mark>вдвое ускорила</mark> обработку заказов',
    href: '#case-sever',
  },
  {
    id: 'orbita',
    logo: logo('Орбита', '#7453be'),
    categories: ['Транспорт', 'Логистика'],
    title: 'Как служба доставки перенесла маршруты в облако и <mark>сократила расходы на 30%</mark>',
    href: '#case-orbita',
  },
  {
    id: 'takt',
    logo: logo('Такт', '#007c76'),
    categories: ['Образование'],
    title: 'Как онлайн-школа провела экзамен для <mark>50 тысяч учеников</mark>',
    href: '#case-takt',
  },
  {
    id: 'liniya',
    logo: logo('Линия', '#bb4d33'),
    categories: ['Промышленность'],
    title: 'Как завод перенёс в облако систему контроля качества',
    href: '#case-liniya',
  },
  {
    id: 'spektr',
    logo: logo('Спектр', '#396999'),
    categories: ['Медицина'],
    title: 'Как сеть клиник объединила <mark>120 филиалов</mark> в одной системе',
    href: '#case-spektr',
  },
].map(item => ({ ...item, 'data-test-id': `case-${item.id}` })) satisfies SectionCaseCarouselItem[];

export function SectionCaseCarouselDemo() {
  return (
    <SectionCaseCarousel
      container='new'
      title='Кейсы клиентов'
      items={CASE_ITEMS}
      data-test-id={CASE_CAROUSEL_TEST_IDS.root}
    />
  );
}
```

Передайте кейсы в `items` в порядке показа. Для каждого `SectionCaseCarouselItem` задайте уникальный `id`, логотип `logo`, заголовок `title` и адрес `href`.

- В `logo.alt` укажите название компании. Если название уже есть в заголовке, передайте пустую строку.
- Подготовьте логотип для светлого фона. На всех устройствах логотип сохраняет пропорции и занимает до 48 пикселей по высоте.
- В `categories` передайте названия отраслей. Карточка разделяет их точкой. Если отраслей нет, строка скрывается.
- В `title` выделите результат проекта тегом `<mark>…</mark>`. Карточка удаляет остальные теги и атрибуты.
- Для аналитики или перехода через маршрутизатор передайте обработчик `onClick`. Он получает событие ссылки.

Пока идёт первая загрузка, передайте `loading` и пустой список. Секция покажет заголовок и скелетоны. При обновлении данных можно оставить загруженные карточки в `items`. Когда загрузка завершена и список пуст, секция скрывается.

Карточки остаются светлыми в любой теме. По умолчанию сквозь прозрачную подложку виден фон секции `background`. Для отдельного фона блока передайте `containerBackground`.

### Props

**SectionCaseCarouselProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `SectionBackground` | — | Внешний слой фона во всю ширину экрана (Figma `sectionBackground`): тема и заливка. |
| `className` | `string` | — | CSS-класс корня. |
| `container` | `"new"` \| `"old"` | — | Ширина и отступы секции: `new` — целевой вид, `old` — совместимость со страницами до редизайна. <br/> Временная настройка на период редизайна, задаётся явно. |
| `containerBackground` | `SectionContainerBackground` | `{   type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg,   fill: SECTION_BACKGROUND_FILL.Transparent, } as const` | Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема блока и всего содержимого и заливка — <br/> подложка, картинка или акцентный цвет. Тема не задана — тема внешнего слоя. |
| `data-test-id` | `string` | `section-case-carousel` | Идентификатор для поиска элемента в автотестах. |
| `id` | `string` | — | HTML-атрибут `id` секции — якорь для навигации по странице. |
| `items` | `SectionCaseCarouselItem` | — | Кейсы в порядке показа. После загрузки пустой список скрывает секцию. |
| `loading` | `boolean` | `false` | Показывает скелетоны до загрузки первых кейсов. При обновлении сохраняет карточки на экране. |
| `title` | `string` | — | Заголовок. Строка может содержать строчную HTML-разметку (`a`, `strong`, `em`, `br`). |
| `titleTag` | `"h1"` \| `"h2"` \| `"h3"` \| `"h4"` | `h2` | Тег заголовка. |

##### Related types

**SectionBackground**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fill` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | — | Заливка. По умолчанию `neutralBackground`. |
| `theme` | `ThemeAppearance` | — | Тема слоя. Не задана — тема страницы. |

- `SectionBackgroundFill` = `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"`

**SectionCaseCarouselItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `categories` | `string[] \| undefined` | — | Отрасли компании в порядке показа. Пустые значения пропускаются. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string` | — | Адрес страницы кейса. |
| `id` | `string` | — | Уникальный идентификатор кейса, например slug. |
| `logo` | `SiteImageProps` | — | Логотип компании. Если название уже есть в заголовке, передайте пустой alt. |
| `onClick` | `MouseEventHandler<HTMLAnchorElement> \| undefined` | — | Обработчик нажатия на карточку. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть кейс. По умолчанию ссылка открывается в текущей вкладке. |
| `title` | `string` | — | Заголовок кейса. Выделите результат проекта тегом `<mark>`. |

- `SectionContainer` = `"new"` \| `"old"`

- `SectionContainerBackground` = `SectionContainerFill & { theme?: Partial<ThemeAppearance>; }`

### Адаптивность

На компьютере видны три карточки, на планшете две, на телефоне одна. Стрелки на компьютере, индикаторы страниц и свайп переключают по одной карточке. Если все кейсы помещаются, секция скрывает навигацию.

Ширину и отступы задаёт **SectionBasic**. Для новой сетки передайте `container="new"`, для прежней — `container="old"`.
