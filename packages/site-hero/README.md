# Hero

`@ds/site-hero` — Первый экран страницы с заголовком, действиями и навигацией.

Первый экран продуктовой страницы, каталога или раздела поддержки. Для текстового первого экрана достаточно передать `title`.

## Когда использовать

На странице продукта Hero показывает название сервиса, иллюстрацию и действия. На обзорной странице он знакомит с разделом и может содержать ссылки на его части.

## Анатомия

### Раскладка

| `layout` | Содержимое |
| --- | --- |
| `split` (по умолчанию) | Текст слева, изображение справа. На планшете и телефоне изображение переходит под действия. |
| `centered` | Надзаголовок, заголовок, описание и действия выровнены по центру. Хлебные крошки у левого края. |

На планшете и телефоне кнопки занимают всю доступную ширину. Раскладку устройства задаёт `AdaptiveProvider` из `@ds/adaptive`. Размеры шрифтов, крошек и кнопок зависят также от платформы и плотности ближайшего провайдера темы.

### Изображение

В `split` пропс `media` принимает `src`, `alt` и `aspectRatio`. По умолчанию изображение занимает рамку 16:10. Для квадрата указывается `aspectRatio: 'square'`. Для декоративной иллюстрации подходит пустой `alt`.

### Заголовок, теги и действия

`title` выводится как заголовок страницы `h1`. Над ним расположен `subtitle`, под ним — `description`. Строки с HTML проходят через `RichText`. Для заголовка подходит строчная разметка, например `strong`, `em` и `br`.

В `tags` можно передать несколько компонентов `PromoTag` в одном фрагменте. При нехватке ширины теги переходят на следующую строку.

В `primaryAction` и `secondaryAction` поле `href` создаёт ссылку, а `onClick` задаёт обработчик. Для недоступного действия используется `disabled`.

Действия и хлебные крошки поддерживают относительные адреса, якоря и ссылки со схемами `https:`, `http:`, `mailto:` и `tel:`. При недопустимом адресе действие отключается, а крошка отображается обычным текстом.

Передай в `navBar` настройки компонента `NavBar` из `@ds/site-navbar`. Каждый пункт в `items` содержит подпись `label` и `id` раздела страницы. Для начального выбора задай `defaultActiveId`, для управляемого — `activeId`. Чтобы панель оставалась видна при прокрутке, включи `sticky`. Если у страницы есть фиксированная шапка, укажи её высоту в пикселях через `topOffset`. Hero также принимает в `navBar` собственную панель как React-элемент.

### Фон и тема

`background` задаёт фон внешней секции, `contentBackground` — фон блока с содержимым. Оба принимают CSS-значение свойства `background`, в том числе цвет, градиент или изображение. В `centered` по умолчанию используется тёмная тема содержимого. На светлом фоне можно передать `colorScheme='light'`.

## Установка

```bash
pnpm add @ds/site-hero
```

```ts
import { Hero } from '@ds/site-hero'
```

## Примеры использования

### Продукт с иллюстрацией

```tsx
import { Hero } from '@ds/site-hero';

export function Product() {
  return (
    <Hero
      title='Evolution Compute'
      description='Виртуальные машины для приложений и сервисов.'
      media={{
        src: 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp',
        alt: 'Панель управления виртуальными машинами',
        aspectRatio: '16/10',
      }}
      primaryAction={{ label: 'Подключить', href: 'https://console.cloud.ru/' }}
      secondaryAction={{ label: 'Документация', href: 'https://cloud.ru/docs/' }}
    />
  );
}
```

### Страница поддержки

```tsx
import { Hero } from '@ds/site-hero';

export function Support() {
  return (
    <Hero
      layout='centered'
      subtitle='Техническая поддержка'
      title='Наша забота о вас 24/7'
      description='Решение вашей проблемы — всегда в приоритете. Ответим на все вопросы, объясним, как легко и быстро настроить продукты.'
      breadcrumbs={[
        { id: 'home', label: 'Главная', href: 'https://cloud.ru/' },
        { id: 'support', label: 'Поддержка' },
      ]}
      primaryAction={{ label: 'Связаться с поддержкой', href: 'https://cloud.ru/support' }}
    />
  );
}
```

### Каталог с навигацией

```tsx
import { Hero } from '@ds/site-hero';

export function Catalog() {
  return (
    <>
      <Hero
        title='Сервисы'
        description='Облачная инфраструктура и сервисы для разработки.'
        navBar={{
          'aria-label': 'Разделы каталога',
          items: [
            { id: 'catalog-compute', label: 'Вычисления' },
            { id: 'catalog-storage', label: 'Хранение' },
          ],
          defaultActiveId: 'catalog-compute',
        }}
      />
      <h2 id='catalog-compute'>Вычисления</h2>
      <p>Виртуальные машины и контейнеры.</p>
      <h2 id='catalog-storage'>Хранение</h2>
      <p>Объектное и блочное хранилища.</p>
    </>
  );
}
```

## Props

**HeroProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `Background<string \| number>` | — | CSS-фон секции на всю ширину страницы. |
| `breadcrumbs` | `Item` | — | Путь к текущей странице. Последний пункт обозначает текущую страницу. |
| `className` | `string` | — | CSS-класс секции. |
| `colorScheme` | `"dark"` \| `"light"` | — | Тема контента. По умолчанию centered использует тёмную тему, split наследует тему страницы. |
| `contentBackground` | `Background<string \| number>` | — | CSS-фон внутри полей секции, например цвет или изображение с позицией и размером. |
| `data-test-id` | `string` | `hero` | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание под заголовком. Поддерживает HTML-разметку. |
| `id` | `string` | — | HTML-идентификатор секции. |
| `layout` | `"centered"` \| `"split"` | `split` | Раскладка первого экрана. По умолчанию `split`. |
| `media` | `HeroMedia` | — | Иллюстрация рядом с текстом на desktop и под действиями на tablet и mobile. |
| `navBar` | `NavBarProps` | — | Настройки NavBar со ссылками на разделы страницы или собственная панель навигации. |
| `primaryAction` | `HeroAction` | — | Основное действие. |
| `secondaryAction` | `HeroAction` | — | Вторичное действие. Может использоваться отдельно. |
| `subtitle` | `string` | — | Надзаголовок со строчной HTML-разметкой. |
| `tags` | `ReactNode` | — | Теги перед заголовочным блоком, например несколько элементов PromoTag. |
| `title` | `string` | — | Заголовок страницы (h1). Поддерживает строчную HTML-разметку. |

#### Related types

**HeroAction**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — | Отключить действие и исключить его из порядка обхода клавишей Tab. |
| `href` | `string \| undefined` | — | Адрес перехода. Без него действие отображается кнопкой. |
| `icon` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Иконка перед подписью. |
| `label` | `string` | — | Подпись действия. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Обработчик нажатия на кнопку или ссылку. |
| `target` | `string \| undefined` | — | Цель ссылки, например `_blank`. |

- `HeroAspectRatio` = `"16/10"` \| `"square"`

**HeroMedia**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `alt` | `string` | — | Описание изображения. Для декоративной иллюстрации передайте пустую строку. |
| `aspectRatio` | `"16/10"` \| `"square"` | — | Пропорции контейнера. По умолчанию `16/10`. |
| `src` | `string` | — | Адрес изображения. |
