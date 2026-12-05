# PromoTag

`@ds/promo-tag` — Промо-тег — цветной лейбл для маркетинговых акцентов, выделения категорий и статусных ярлыков. Опционально кликабельный.

Компактный цветной тег для маркетинговых подписей (`NEW`, `SALE`, `BETA`), категорий и акцентных меток. По умолчанию — `<div>`; при `onClick` — `<button>`; при `as='a'` или `as={Link}` — ссылка с пробросом `href` / `to`.

## Когда использовать
- Пометка карточки товара/услуги — новинка, скидка, хит.
- Цветовая категоризация в списках (темы, теги статей).
- Статусная метка, которая **не** несёт функциональной семантики (для статусов берите `Status`).

Когда **не** нужен: интерактивные chip'ы с удалением — берите `Chip`/`Tag`; функциональные статусы — берите `Status`.

## Анатомия

### Длинная подпись

Передайте `truncate={{ variant: 'end' }}`, чтобы при нехватке места показать многоточие в конце подписи. Значение `'middle'` сохраняет начало и конец. У статического тега полная подпись появляется в подсказке сверху. Положение можно изменить, например `truncate={{ variant: 'middle', tooltipPlacement: 'bottom' }}`. Кнопки и ссылки сокращают подпись без подсказки.

### Appearance
Цветовая палитра: `primary` — брендовый акцент, `neutral` — без окраски; `red`, `orange`, `yellow`, `green`, `blue`, `violet`, `pink` — декоративные категории.

### Size
`xs` — плотные ленты/карточки; `s` — дефолт; `m` — для крупных промо-блоков.

### Role appearance (default `accent`)
Роль, в которой применяется выбранный `appearance`:

- `accent` — насыщенная заливка, для главных меток (новинка, sale).
- `decor` — мягкая декоративная подложка, для категоризации и тегов.

## Установка
```bash
pnpm add @ds/promo-tag
```

```ts
import { PromoTag } from '@ds/promo-tag'
```

## Примеры использования
### Базовый тег

```tsx
import { PromoTag } from '@ds/promo-tag';

export function Basic() {
  return <PromoTag label='NEW' appearance='primary' roleAppearance='accent' />;
}
```

### Палитра

Основные цветовые appearance.

```tsx
import { PromoTag } from '@ds/promo-tag';

export function Colors() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <PromoTag label='Primary' appearance='primary' />
      <PromoTag label='Green' appearance='green' />
      <PromoTag label='Red' appearance='red' />
      <PromoTag label='Violet' appearance='violet' />
    </div>
  );
}
```

### Polymorphic

as=&apos;a&apos; с href или as={Link} с to — для react-router-dom и внешних ссылок.

```tsx
import { APPEARANCE, PromoTag, ROLE_APPEARANCE } from '@ds/promo-tag';
import { ComponentPropsWithoutRef, forwardRef } from 'react';

type MockLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { to: string };

const MockLink = forwardRef<HTMLAnchorElement, MockLinkProps>(({ to, onClick, children, ...rest }, ref) => (
  <a ref={ref} href={to} onClick={onClick} {...rest}>
    {children}
  </a>
));
MockLink.displayName = 'MockLink';

export function Polymorphic() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <PromoTag
        as='a'
        href='https://example.com'
        target='_blank'
        label='External promo'
        appearance={APPEARANCE.Blue}
        roleAppearance={ROLE_APPEARANCE.Decor}
      />
      <PromoTag
        as={MockLink}
        to='https://example.com'
        label='Preview link'
        appearance={APPEARANCE.Primary}
        roleAppearance={ROLE_APPEARANCE.Accent}
      />
    </div>
  );
}
```

## Props
**PromoTagProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `afterContent` | `ReactNode` | `null` | Контент после текста |
| `appearance` | `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"primary"` \| `"red"` \| `"violet"` \| `"yellow"` | `primary` | Внешний вид |
| `as` | `ElementType` | — | Элемент или компонент для рендера: 'button' \| 'a' \| Link из react-router-dom и т.п. |
| `beforeContent` | `ReactNode` | `null` | Контент перед текстом |
| `className` | `string` | — | CSS-класс |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `innerRef` | `PolymorphicRef` | — | Ref на реальный DOM-элемент/инстанс, который рендерится через `as`. <br/> Явный проп вместо forwardRef — как в Button и AiToolBadge. |
| `label` | `string` | — | Текст компонента |
| `onClick` | `MouseEventHandler<HTMLElement>` | — | Колбэк для обработки клика на тег |
| `roleAppearance` | `"accent"` \| `"decor"` | `accent` | Роль, в которой применяется `appearance`: акцентная заливка или декоративная |
| `size` | `"m"` \| `"s"` \| `"xs"` | `s` | Размер |
| `truncate` | `PromoTagTruncate` | — | Сокращает подпись до одной строки при нехватке места |

#### Related types

- `Appearance` = `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"primary"` \| `"red"` \| `"violet"` \| `"yellow"`

- `PolymorphicRef` = `ComponentPropsWithRef<T>["ref"]`

**PromoTagTruncate**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `tooltipPlacement` | `"bottom"` \| `"bottom-end"` \| `"bottom-start"` \| `"left"` \| `"left-end"` \| `"left-start"` \| `"right"` \| `"right-end"` \| `"right-start"` \| `"top"` \| `"top-end"` \| `"top-start"` | — | Положение подсказки с полной подписью. По умолчанию сверху |
| `variant` | `"end"` \| `"middle"` | — | Положение многоточия |

- `RoleAppearance` = `"accent"` \| `"decor"`

- `Size` = `"m"` \| `"s"` \| `"xs"`
