# BannerPrimary

`@ds/site-banner` — Баннеры сайта — промо-блок с заголовком, описанием, кнопками, медиа и тегом «Реклама». BannerPrimary — крупный баннер с тегами.

Промо-блок страницы сайта. Пакет содержит три баннера с общей анатомией:

- `BannerPrimary` — крупный: теги, заголовок, описание, до двух кнопок и медиа.
- `BannerSecondary` — средний: как `BannerPrimary`, без тегов.
- `BannerTertiary` — компактный: медиа, заголовок, описание и одна кнопка в строку.

Тип баннера выбирается компонентом: передать теги в `BannerSecondary` или вторую кнопку в `BannerTertiary` нельзя на уровне типов.

## Когда использовать

- Промо продукта или акции на лендинге и в каталоге.
- Рекламный блок с маркировкой erid — тег «Реклама» с подсказкой.

Когда **не** нужен:

- Уведомление о состоянии системы:
  - используйте `@ds/alert`.
- Типовая секция с заголовком и контентом:
  - используйте `@ds/site-section`.

## Анатомия

Блоки, каждый рендерится только при наличии данных:

- У `BannerPrimary` массив `tags` задаёт теги над заголовком. Поле `label` задаёт подпись, а `tip` добавляет кнопку «?» с подсказкой. Если задана только подсказка, в теге видна одна кнопка «?». Баннер пропускает теги, у которых оба поля пусты.
- Заголовок `title` выводится как `h2`. Для текста из CMS допустима строчная разметка, например `strong`, `em`, `a` и `br`. Абзацы и списки помещайте в `description`. Оба поля обрабатывает `RichText` из `@ds/site-rich-text`.
- Действия задаются через `buttons` у `BannerPrimary` и `BannerSecondary` или через `button` у `BannerTertiary`.
  - Первая кнопка использует `filled`, вторая — `outline`. У каждого действия должна быть непустая подпись `label`.
  - Для перехода задайте `href`. Поддерживаются относительные адреса и схемы `http`, `https`, `mailto`, `tel`. По умолчанию ссылка открывается в текущем окне. При `target="_blank"` кнопка добавляет `rel="noopener noreferrer"`.
  - При пустом или неподдерживаемом адресе баннер показывает кнопку, если передан `onClick`. Иначе действие скрыто.
- Декоративное изображение `img` (`alt=""`) кадрируется по центру. На desktop у `BannerPrimary` и `BannerSecondary` рамка справа сужается вместе с баннером. Её базовая пропорция — 16:10, а при длинном тексте она растягивается по высоте строки до 364 px. На tablet и mobile рамка сохраняет пропорцию 16:10. Её максимальная ширина на tablet — 454 и 352 px соответственно, на mobile — 582 px.
- Тег «Реклама» появляется в правом верхнем углу при наличии содержимого `erid.tip`. Название тега берётся из локали пакета. Сведения о рекламодателе доступны при наведении и фокусе с клавиатуры.

### Appearance (default `decor`)

- `decor` — подложка из набора `backgroundPredefined`, задаётся `background`.
- `brand` — акцентный цвет бренда.
- `dark` — тёмная тема в поддереве баннера: цвета текста, кнопок и тегов берутся из неё.

### Background (default `neutralBackground`)

Действует только при `appearance='decor'`. Значения — `BACKGROUND_PREDEFINED_FILL` из `@ds/materials`:

- `neutralBackground` — нейтральный фон страницы.
- `neutralBackground1Level` — светлая нейтральная подложка.
- Цветные подложки:
  - `primaryBackground`;
  - `redBackground`;
  - `orangeBackground`;
  - `yellowBackground`;
  - `greenBackground`;
  - `blueBackground`;
  - `violetBackground`;
  - `pinkBackground`.
- Прозрачные подложки:
  - `transparent`;
  - `decorTransparent`.

## Установка

```bash
pnpm add @ds/site-banner
```

```ts
import { BannerPrimary, BannerSecondary, BannerTertiary } from '@ds/site-banner';
```

## Примеры использования

### Теги

tags с подсказкой

```tsx
import { BannerPrimary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function WithTags() {
  return (
    <BannerPrimary
      title='Облачные сервисы для бизнеса'
      description='Инфраструктура, данные и AI в одном облаке.'
      img={bannerImage}
      tags={[
        { label: 'Акция действует до 31.12.2026' },
        {
          label: 'Только для юрлиц и ИП',
          appearance: 'violet',
          tip: 'Для организаций и индивидуальных предпринимателей',
        },
      ]}
      buttons={[
        { label: 'Подключить', href: '#' },
        { label: 'Узнать больше', href: '#' },
      ]}
    />
  );
}
```

### Appearance

decor, brand и dark

```tsx
import { BannerSecondary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function Appearances() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <BannerSecondary
        appearance='decor'
        title='Decor'
        description='Подложка из набора backgroundPredefined.'
        img={bannerImage}
        buttons={[{ label: 'Подключить', href: '#' }]}
      />
      <BannerSecondary
        appearance='brand'
        title='Brand'
        description='Акцентный цвет бренда.'
        img={bannerImage}
        buttons={[{ label: 'Подключить', href: '#' }]}
      />
      <BannerSecondary
        appearance='dark'
        title='Dark'
        description='Тёмная тема в поддереве баннера.'
        img={bannerImage}
        buttons={[{ label: 'Подключить', href: '#' }]}
      />
    </div>
  );
}
```

### Подложка

background='violetBackground'

```tsx
import { BannerSecondary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function BackgroundFill() {
  return (
    <BannerSecondary
      appearance='decor'
      background='violetBackground'
      title='Курсы и сертификации'
      description='Фиолетовая подложка из набора backgroundPredefined.'
      img={bannerImage}
      buttons={[{ label: 'Подробнее', href: '#' }]}
    />
  );
}
```

### Тег «Реклама»

erid

```tsx
import { BannerSecondary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function WithErid() {
  return (
    <BannerSecondary
      title='Рекламный баннер'
      description='Тег «Реклама» в правом верхнем углу, подсказка — по наведению и фокусу.'
      img={bannerImage}
      erid={{ tip: 'ООО «Облако», erid: 2SDnjdLmZ1k' }}
      buttons={[{ label: 'Подробнее', href: '#' }]}
    />
  );
}
```

### Без медиа

без img

```tsx
import { BannerSecondary } from '@ds/site-banner';

export function WithoutMedia() {
  return (
    <BannerSecondary
      title='Подписка на новости'
      description='Без img блок медиа не отображается.'
      buttons={[{ label: 'Подписаться', onClick: () => window.alert('Подписка оформлена') }]}
    />
  );
}
```

## Props

**BannerPrimaryProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"brand"` \| `"dark"` \| `"decor"` | `decor` | Оформление. |
| `background` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | `neutralBackground` | Подложка. Действует только при `appearance='decor'`. |
| `buttons` | `BannerButton` | — | Кнопки: первая — основная (filled), вторая — дополнительная (outline). |
| `className` | `string` | — | CSS-класс корня. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание. Допускает HTML-разметку из CMS. |
| `erid` | `BannerErid` | — | Тег «Реклама» с подсказкой в правом верхнем углу. |
| `id` | `string` | — | HTML-атрибут `id` корня. |
| `img` | `string` | — | Ссылка на изображение. Без него блок медиа не отображается. |
| `tags` | `BannerTag` | — | Теги над заголовком. |
| `title` | `string` | — | Заголовок. Допускает текст и строчную HTML-разметку, например `strong`, `em`, `a` и `br`. |

#### Related types

- `BannerAppearance` = `"brand"` \| `"dark"` \| `"decor"`

**BannerButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Относительная ссылка или адрес с протоколом http, https, mailto, tel. Без ссылки кнопке нужен onClick. |
| `label` | `string` | — | Текст кнопки. |
| `onClick` | `MouseEventHandler<HTMLElement> \| undefined` | — | Обработчик клика. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть ссылку. По умолчанию `_self`. При `target='_blank'` добавляется `rel='noopener noreferrer'`. |

**BannerErid**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `tip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Содержимое подсказки (рекламодатель, erid). |

**BannerTag**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"red"` \| `"violet"` \| `"yellow"` | — | Цвет тега. По умолчанию `neutral`. |
| `label` | `string \| undefined` | — | Текст тега. Можно опустить, если задана подсказка. |
| `tip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Содержимое подсказки. Кнопка «?» доступна и без подписи. |

## Адаптивность

Раскладка читается из `AdaptiveProvider` (`@ds/adaptive`), пропа `layoutType` нет. Зафиксировать раскладку для одного баннера можно только контекстом:

- вложенным `<AdaptiveProvider layoutType='desktop'>`;
- HOC `withLayoutType(BannerPrimary, 'desktop')`.

Модель целиком — в [Адаптивность — руководство](/patterns/adaptive).

| Раскладка                 | `BannerPrimary`, `BannerSecondary`                               | `BannerTertiary`                                |
| ------------------------- | ---------------------------------------------------------------- | ----------------------------------------------- |
| `desktop`, `desktopSmall` | текст и кнопки слева, справа изображение высотой до 364 px       | в строку, при нехватке места кнопка переносится |
| `tablet`                  | колонка, кнопки на всю ширину, медиа по центру                   | в строку, при нехватке места кнопка переносится |
| `mobile`                  | колонка, кнопки на всю ширину, медиа по центру шириной до 582 px | колонка, кнопка на всю ширину                   |

В десктопной раскладке `BannerSecondary` отводит тексту минимум 416 px. Если ширина контейнера меньше 480 px, изображение переходит под текст.

Роли типографики заголовка и описания зависят от типа баннера и раскладки; размеры ролей задают токены платформы.

| Раскладка                 | `BannerPrimary`     | `BannerSecondary`   | `BannerTertiary` |
| ------------------------- | ------------------- | ------------------- | ---------------- |
| `desktop`, `desktopSmall` | headline L + body L | headline S + body M | title L + body S |
| `tablet`                  | headline L + body L | headline M + body M | title L + body S |
| `mobile`                  | headline M + body M | headline S + body M | title L + body S |

## BannerSecondary

Средний баннер сайта — заголовок, описание, до двух кнопок, медиа и тег «Реклама». Без тегов.

Средний баннер. Анатомия, `appearance`, `background` и адаптивность — как у `BannerPrimary`, без тегов. Отступы меньше, медиа ниже.

### Props

**BannerSecondaryProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"brand"` \| `"dark"` \| `"decor"` | `decor` | Оформление. |
| `background` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | `neutralBackground` | Подложка. Действует только при `appearance='decor'`. |
| `buttons` | `BannerButton` | — | Кнопки: первая — основная (filled), вторая — дополнительная (outline). |
| `className` | `string` | — | CSS-класс корня. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание. Допускает HTML-разметку из CMS. |
| `erid` | `BannerErid` | — | Тег «Реклама» с подсказкой в правом верхнем углу. |
| `id` | `string` | — | HTML-атрибут `id` корня. |
| `img` | `string` | — | Ссылка на изображение. Без него блок медиа не отображается. |
| `title` | `string` | — | Заголовок. Допускает текст и строчную HTML-разметку, например `strong`, `em`, `a` и `br`. |

##### Related types

- `BannerAppearance` = `"brand"` \| `"dark"` \| `"decor"`

**BannerButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Относительная ссылка или адрес с протоколом http, https, mailto, tel. Без ссылки кнопке нужен onClick. |
| `label` | `string` | — | Текст кнопки. |
| `onClick` | `MouseEventHandler<HTMLElement> \| undefined` | — | Обработчик клика. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть ссылку. По умолчанию `_self`. При `target='_blank'` добавляется `rel='noopener noreferrer'`. |

**BannerErid**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `tip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Содержимое подсказки (рекламодатель, erid). |

## BannerTertiary

Компактный баннер сайта — медиа, заголовок, описание и одна кнопка в строку.

Компактный баннер с изображением высотой 64 px и пропорциями 16:10, заголовком, описанием и одной кнопкой размера `m`. На desktop и tablet блоки идут в строку. Если ширины мало, кнопка переносится на следующую строку. На mobile блоки выстраиваются в колонку, кнопка занимает всю ширину. Оформление и тег «Реклама» задаются так же, как у `BannerPrimary`.

### Примеры использования

#### Компактный баннер

img, title, description и button

```tsx
import { BannerTertiary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function Tertiary() {
  return (
    <BannerTertiary
      title='Вебинар по Kubernetes'
      description='12 декабря, онлайн'
      img={bannerImage}
      button={{ label: 'Записаться', href: '#' }}
    />
  );
}
```

### Props

**BannerTertiaryProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"brand"` \| `"dark"` \| `"decor"` | `decor` | Оформление. |
| `background` | `"blueBackground"` \| `"decorTransparent"` \| `"greenBackground"` \| `"neutralBackground"` \| `"neutralBackground1Level"` \| `"orangeBackground"` \| `"pinkBackground"` \| `"primaryBackground"` \| `"redBackground"` \| `"transparent"` \| `"violetBackground"` \| `"yellowBackground"` | `neutralBackground` | Подложка. Действует только при `appearance='decor'`. |
| `button` | `BannerButton` | — | Кнопка действия. |
| `className` | `string` | — | CSS-класс корня. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание. Допускает HTML-разметку из CMS. |
| `erid` | `BannerErid` | — | Тег «Реклама» с подсказкой в правом верхнем углу. |
| `id` | `string` | — | HTML-атрибут `id` корня. |
| `img` | `string` | — | Ссылка на изображение. Без него блок медиа не отображается. |
| `title` | `string` | — | Заголовок. Допускает текст и строчную HTML-разметку, например `strong`, `em`, `a` и `br`. |

##### Related types

- `BannerAppearance` = `"brand"` \| `"dark"` \| `"decor"`

**BannerButton**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `href` | `string \| undefined` | — | Относительная ссылка или адрес с протоколом http, https, mailto, tel. Без ссылки кнопке нужен onClick. |
| `label` | `string` | — | Текст кнопки. |
| `onClick` | `MouseEventHandler<HTMLElement> \| undefined` | — | Обработчик клика. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Где открыть ссылку. По умолчанию `_self`. При `target='_blank'` добавляется `rel='noopener noreferrer'`. |

**BannerErid**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `tip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Содержимое подсказки (рекламодатель, erid). |
