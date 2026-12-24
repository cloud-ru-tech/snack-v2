# CardFeature

`@ds/site-card-feature` — Карточка возможностей и каталога с подложкой или без неё, иконкой или числом.

Переиспользуемый компонент из `@ds/site-card-feature`, соответствующий `cardFeature` в Figma. Принимает `title`, `description`, `icon`, `tag`, `tags` и параметры взаимодействия напрямую через props.

`appearance='filled'` добавляет подложку текущей темы. `appearance='plain'` показывает содержимое без подложки. Оба варианта наследуют тему окружения; при живом переключении light/dark цвета обновляются автоматически. `leading` выбирает иконку, число из `number` или отсутствие ведущего элемента. При `leading="number"` обязательно передать число в `number`, включая допустимое значение `0`. `showIcon` позволяет скрыть иконку только при `leading="icon"`. Типизация запрещает передавать иконку для `number` и `none`, а число — для `icon` и `none`.

Значения `appearance` и `leading` доступны через публичные константы `APPEARANCE` и `LEADING`. Для `appearance` доступен тип `Appearance`; допустимые сочетания `leading`, `icon` и `number` описаны в `CardFeatureProps`.

В `SectionCatalogBlock` карточка оборачивается в тёмную тему на уровне секции, как предусмотрено макетом. Это не влияет на самостоятельное использование `CardFeature`.

Иконка имеет размер 40px на desktop и 32px на tablet/mobile. Вариант с подложкой использует отступы 24px на desktop/tablet и 16px на mobile; у plain нет внутренних отступов. Теги ограничены первыми двумя видимыми элементами. В filled они размещаются в правом верхнем углу, в plain — после содержимого.

У изображения с непустым `alt` описание доступно скринридеру; декоративные иконки скрыты от дерева доступности. У статической карточки ссылки в тегах сохраняют собственное действие. Без иконки или числа над заголовком остаётся место для видимых тегов.

`tag` — отдельная метка в правом верхнем углу, соответствует слоту `+ slotTag` в Figma. Принимает `label`, `appearance` и `roleAppearance`; рендерится как `PromoTag` размера `s`, по умолчанию с декорным оформлением. Без `tag` или с пустым `label` метка не отображается. Она не создаёт отдельной остановки Tab и не перехватывает нажатие на карточку. При одновременной передаче `tag` и `tags` метка остаётся в углу, а список тегов размещается под описанием. Чтобы разместить список под текстом у карточки с подложкой без угловой метки, задайте `inlineTags`.

### CardFeature

```tsx
import { CardFeature } from '@ds/site-card-feature';

export function CardFeatureDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 400 }}>
      <CardFeature
        title='Облачные сервисы'
        description='Сервисы для запуска и развития вашего проекта'
        href='/products'
      />
    </div>
  );
}
```

**CardFeatureProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"filled"` \| `"plain"` | `filled` | Фон карточки: filled — заливка в цветах текущей темы, plain — без фона и внутренних отступов. По умолчанию filled. |
| `className` | `string` | — | CSS-класс карточки. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание под заголовком. Поддерживает обычный текст и HTML со ссылками и списками. |
| `disabled` | `boolean` | — | Запрещает переход по ссылке и вызов onClick. |
| `href` | `string` | — | Адрес страницы, на которую ведёт вся карточка. Без href карточка с onClick работает как кнопка. |
| `icon` | `CardFeatureIcon` \| `IconImage` | — | Иконка над заголовком: React-элемент, компонент иконки, адрес изображения или объект с src и alt. |
| `inlineTags` | `boolean` | `false` | Размещает список tags под текстом. В карточке plain и при наличии угловой метки tag список всегда под текстом. |
| `leading` | `"icon"` \| `"none"` \| `"number"` | `icon` | Содержимое над заголовком: icon — иконка, number — число, none — ничего. По умолчанию icon. |
| `number` | `number` | — | Число над заголовком. Обязательно при leading='number'. |
| `onClick` | `((event: MouseEvent<HTMLDivElement \| HTMLAnchorElement, MouseEvent>) => void)` | — | Вызывается при клике по карточке. Переход по ссылке можно отменить через event.preventDefault(). |
| `showIcon` | `boolean` | `true` | Показывает переданную иконку при leading='icon'. По умолчанию true. |
| `tag` | `CardFeaturePromoTag` | — | Метка в правом верхнем углу карточки: подпись и оформление PromoTag размера s. Без tag метки нет. |
| `tags` | `CardFeatureTag` | — | Теги карточки. Отображаются первые два с непустой подписью. При наличии tag список размещается под описанием. |
| `target` | `string` | — | Где открыть ссылку. Например, _blank — в новой вкладке. |
| `title` | `string` | — | Заголовок карточки. |
| `titleTag` | `"h3"` \| `"span"` | `span` | HTML-тег заголовка карточки. По умолчанию span. |

#### Related types

- `Appearance` = `"filled"` \| `"plain"`

**CardFeaturePromoTag**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"primary"` \| `"red"` \| `"violet"` \| `"yellow"` | — | Внешний вид |
| `label` | `string \| undefined` | — | Текст компонента |
| `roleAppearance` | `"accent"` \| `"decor"` | — | Роль, в которой применяется `appearance`: акцентная заливка или декоративная |

**CardFeatureTag**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `appearance` | `"blue"` \| `"green"` \| `"neutral"` \| `"orange"` \| `"pink"` \| `"primary"` \| `"red"` \| `"violet"` \| `"yellow"` | — |  |
| `className` | `string \| undefined` | — |  |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `innerRef` | `((instance: HTMLAnchorElement \| null) => void \| DO_NOT_USE_OR_YOU_WILL_BE_FIRED_CALLBACK_REF_RETURN_VALUES[keyof DO_NOT_USE_OR_YOU_WILL_BE_FIRED_CALLBACK_REF_RETURN_VALUES]) \| RefObject<HTMLAnchorElement> \| Ref<HTMLSpanElement> \| undefined` | — | Ref на корневой DOM-элемент. <br/> Используем явный проп, чтобы не зависеть от `forwardRef` и не тащить type-assertions на экспорт. <br/> Ref на реальный DOM-элемент/инстанс, который рендерится через `as`. <br/> Используем явный проп, чтобы не зависеть от `forwardRef` и не тащить type-assertions на экспорт. |
| `label` | `string` | — |  |
| `tabIndex` | `number \| undefined` | — |  |
| `tooltip` | `TooltipProps` | — | Тултип над тегом |
| `truncateVariant` | `"end"` \| `"middle"` | — | Вариант обрезания подписи, не поместившейся в тег. |

Матрица `VisualMatrix` показывает оформления и ведущие элементы во всех раскладках, варианты содержимого и недоступное состояние. `Tests/Interaction` проверяет клики, клавиатуру и ограничение числа тегов. Скриншотные тесты проверяют наведение, нажатие и фокус реальными действиями браузера.

## FeatureTags

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `decorative` | `boolean` | — | Использует декоративные цвета для тегов продуктовой карточки. |
| `inline` | `boolean` | — | Размещает теги под описанием. Используется для карточки без фона. |
| `tags` | `CardFeatureTag[]` | `[]` | Теги карточки. Отображаются первые два элемента с непустой подписью. |
