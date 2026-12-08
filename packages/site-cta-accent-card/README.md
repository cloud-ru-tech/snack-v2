# CtaAccentCard

`@ds/site-cta-accent-card` — Акцентная карточка перехода с пятью размерами и состояниями взаимодействия.

Переиспользуемая акцентная карточка из `@ds/site-cta-accent-card`, соответствующая `ctaAccentCard` в Figma. Поддерживает размеры `xs`, `s`, `m`, `l`, `xl`. Размер адаптируется через `CTA_ACCENT_CARD_LAYOUT_PRESETS`: `xl` на desktop, `l` на desktopSmall, `m` на tablet, `s` на mobile.

Для этой карточки `size` входит в адаптивные пресеты: между раскладками меняется не только масштаб, но и состав содержимого — крупное значение и подпись показаны в `l`/`xl`, компактная ссылка используется в `xs`/`s`/`m`. Это согласованное для `CtaAccentCard` исключение из общего правила о неизменном `size`.

`size` задаёт базовый размер на desktop. Для переопределения размера в конкретной раскладке передайте `layoutPresets`, например `layoutPresets={{ mobile: { size: 'xs' } }}`.

В размерах `l` и `xl` отображаются `value`, `caption` и `title`. Компактные размеры используют `compactTitle` или `title`. Высоты минимальные: карточка растягивается по контейнеру и растёт при длинном содержимом.

Ссылка задаётся через `href`, кнопка — через `onClick`. Hover, нажатие и фокус оформляются в SCSS; переход цвета занимает 200ms. При reduced-motion анимация отключается.

### CtaAccentCard

```tsx
import { CtaAccentCard } from '@ds/site-cta-accent-card';

export function CtaAccentCardDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 400 }}>
      <CtaAccentCard
        title='Все продукты'
        compactTitle='Все продукты'
        caption='Облачная платформа'
        value='99'
        href='/products'
      />
    </div>
  );
}
```

**CtaAccentCardProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `caption` | `string` | — | Подпись над заголовком. Показывается только в размерах l и xl. |
| `className` | `string` | — | CSS-класс карточки. |
| `compactTitle` | `string` | — | Короткий заголовок для размеров xs, s и m. Если не задан, используется title. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean` | — | Запрещает переход по ссылке и вызов onClick. |
| `href` | `string` | — | Адрес страницы, на которую ведёт вся карточка. Без href карточка с onClick работает как кнопка. |
| `layoutPresets` | `CtaAccentCardLayoutDefaults` \| `LayoutPresets` | — | Размеры карточки для отдельных типов экрана. Пресет выбранного экрана имеет приоритет над size и стандартными настройками. |
| `onClick` | `((event: MouseEvent<HTMLElement, MouseEvent>) => void)` | — | Вызывается при клике по карточке. Переход по ссылке можно отменить через event.preventDefault(). |
| `size` | `"l"` \| `"m"` \| `"s"` \| `"xl"` \| `"xs"` | — | Базовый размер на desktop, по умолчанию xl. На остальных экранах используются layoutPresets: l для desktopSmall, m для tablet и s для mobile. |
| `target` | `string` | — | Где открыть ссылку. Например, _blank — в новой вкладке. |
| `title` | `string` | — | Заголовок карточки. |
| `value` | `ReactNode` | — | Крупное число или другой React-элемент вверху карточки. Показывается только в размерах l и xl. |

#### Related types

**CtaAccentCardLayoutDefaults**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"l"` \| `"m"` \| `"s"` \| `"xl"` \| `"xs"` | — |  |

Матрица `VisualMatrix` показывает пять размеров. Скриншотные тесты проверяют default, hover, pressed и focus реальными действиями браузера. Тема и плотность переключаются в тулбаре Storybook.

## ArrowLink

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — |  |
| `size` | `"24"` \| `"48"` | — |  |
