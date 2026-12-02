# NavBar

`@ds/site-navbar` — Якорная навигация по разделам страницы.

Панель ссылок на разделы текущей страницы. На странице продукта она ведёт к возможностям сервиса, стоимости и ответам на вопросы.

## Анатомия

Передайте в `items` список разделов. У каждого пункта есть подпись `label` и уникальный `id`, совпадающий с HTML-идентификатором целевого раздела. Браузер переходит к разделу по якорной ссылке. Необязательная иконка `icon` располагается справа от подписи. Пункт с `disabled: true` остаётся видимым и пропускается при переходе клавишей Tab.

По умолчанию панель выделяет первый доступный пункт, затем — выбранный пользователем. Для другого начального выбора передайте `defaultActiveId`. Для управления выбором со страницы передайте `activeId` и обновляйте его в ответ на действия пользователя. `onItemClick` получает идентификатор раздела и событие ссылки.

Включите `sticky`, чтобы панель оставалась в поле зрения при прокрутке страницы. Если сверху закреплена шапка, передайте её высоту в пикселях через `topOffset` и задайте целевым разделам `scroll-margin-top` с учётом высоты шапки и панели.

Например, для закреплённой шапки высотой 64 px:

```tsx
<NavBar items={items} sticky topOffset={64} />
```

## Установка

```bash
pnpm add @ds/site-navbar
```

```ts
import { NavBar } from '@ds/site-navbar'
```

## Примеры использования

### Навигация по странице продукта

```tsx
import { NavBar } from '@ds/site-navbar';

export const productSections = [
  { id: 'compute-features', label: 'Возможности' },
  { id: 'compute-prices', label: 'Стоимость' },
  { id: 'compute-faq', label: 'Вопросы и ответы' },
];

export function ProductSections() {
  return (
    <>
      <NavBar items={productSections} aria-label='Разделы Evolution Compute' />
      <section id='compute-features'>
        <h3>Возможности</h3>
        <p>Создавайте виртуальные машины нужной конфигурации.</p>
      </section>
      <section id='compute-prices'>
        <h3>Стоимость</h3>
        <p>Расходы зависят от конфигурации и времени работы машины.</p>
      </section>
      <section id='compute-faq'>
        <h3>Вопросы и ответы</h3>
        <p>Параметры виртуальной машины можно изменить в личном кабинете.</p>
      </section>
    </>
  );
}
```

## Props

**NavBarProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `activeId` | `string` | — | Идентификатор текущего раздела в управляемом режиме. |
| `className` | `string` | — | CSS-класс панели. |
| `data-test-id` | `string` | `nav-bar` | Идентификатор для поиска элемента в автотестах. |
| `defaultActiveId` | `string` | — | Начальный раздел. По умолчанию выбран первый доступный пункт. |
| `items` | `NavBarItem` | — | Разделы страницы в порядке отображения. |
| `onItemClick` | `((id: string, event: MouseEvent<HTMLAnchorElement, MouseEvent>) => void)` | — | Обработчик выбора. Для собственной прокрутки вызови event.preventDefault(). |
| `sticky` | `boolean` | `false` | Закреплять панель после прокрутки мимо её исходного положения. |
| `topOffset` | `number` | `0` | Расстояние в пикселях от верхнего края окна до закреплённой панели. |

#### Related types

**NavBarItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `disabled` | `boolean \| undefined` | — | Запретить переход к разделу. |
| `icon` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Иконка после названия. |
| `id` | `string` | — | HTML-идентификатор раздела без символа #. |
| `label` | `string` | — | Название раздела. |

## Адаптивность

На компьютере, планшете и телефоне пункты остаются в одну строку. Если они занимают больше доступной ширины, ряд можно прокрутить горизонтально. Цвета зависят от темы страницы.
