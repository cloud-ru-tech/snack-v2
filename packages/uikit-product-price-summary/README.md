# Price summary

`@ds/uikit-product-price-summary` — Блоки итоговой цены для checkout и конфигураторов — полный PriceSummary и компактный PriceSummarySmall.

Пакет `@ds/uikit-product-price-summary` показывает итоговую стоимость заказа, скидки, детализацию позиций и состояния загрузки и ошибки.

## Установка

```bash
pnpm add @ds/uikit-product-price-summary
```

```ts
import { PRICE_PERIOD, PriceSummary, PriceSummarySmall } from '@ds/uikit-product-price-summary'
```

## Состав пакета

- **PriceSummary** показывает итог, переключатель периода, скидки, оплату за время и тарифы за объём.
- **PriceSummarySmall** — компактный итог (`size=small` в Figma): метка, сумма, опциональная function-ссылка.

## Когда какой использовать

- Для боковой панели или checkout с периодом, скидками и раскрываемой детализацией используйте `PriceSummary`.
- Для компактной строки «Итого» без аккордеона и выбора периода используйте `PriceSummarySmall`.
- Для выбора периода отдельно от блока цены используйте **`ButtonDropdown`**.

## PriceSummary

Расчёт стоимости с детализацией оплаты за время и тарифами за объём.

Компонент показывает предварительную стоимость ресурсов и тарифы оплаты за объём.

- **Ресурс** (`kind: 'entity'`) представляет SKU: виртуальную машину, хранилище, AI-модель и т. п. У ресурса могут быть параметры и скидка.
- **Параметр** описывает характеристику или часть цены ресурса. У параметров нет собственных SKU, доступности и покрытия грантами.
- Продукт рассчитывает и передаёт цены, скидки и итог. Компонент форматирует данные и не выполняет запросы.

### Когда использовать

- На странице заказа или в конфигураторе, где покупателю нужна расшифровка расчёта.
- В форме, где вместе с оплатой за время нужно показать тарифы за трафик, запросы или другой объём потребления.

### Примеры использования

#### Расчёт с покрытием грантами

Для заполнения покрытия грантами и доступности из результата расчёта передайте `calculatePriceData` и `id` ресурсов. Компонент сам выполняет сопоставление. Для фиксированных ресурсов, которых нет в результате расчёта, продукт может задать `coveredByGrants` непосредственно у ресурса в `invoice` или `usageInvoice`.

```tsx
import {
  CalculatePriceData,
  InvoiceDetails,
  PRICE_PERIOD,
  PricePeriod,
  PriceSummary,
} from '@ds/uikit-product-price-summary';
import { useState } from 'react';

const invoice: InvoiceDetails[] = [
  {
    title: 'Вычислительные ресурсы',
    items: [
      {
        kind: 'entity',
        id: 'sku-1',
        label: 'Виртуальная машина',
        quantity: 1,
        price: 2700,
        discount: { label: 'Скидка на ресурс', value: 300, percent: 10 },
        parameters: [
          { kind: 'parameter', label: '2 vCPU', price: 1800 },
          { kind: 'parameter', label: '4 ГБ RAM', price: 900 },
        ],
      },
      {
        kind: 'entity',
        id: 'sku-2',
        label: 'Диск',
        quantity: 1,
        price: 900,
        parameters: [
          {
            kind: 'parameter',
            label: 'SSD, 100 ГБ',
            price: 900,
            discount: { label: 'Скидка на параметр', value: 100, percent: 10 },
          },
        ],
      },
    ],
  },
];

const calculatePriceData: CalculatePriceData = {
  skuResults: [
    { skuId: 'sku-1', skuAvailability: true, coveredByGrants: true },
    { skuId: 'sku-2', skuAvailability: true, coveredByGrants: false },
  ],
};

export function ExampleSummary() {
  const [period, setPeriod] = useState<PricePeriod>(PRICE_PERIOD.Month);

  return (
    <PriceSummary
      period={period}
      onPeriodChanged={setPeriod}
      invoice={invoice}
      calculatePriceData={calculatePriceData}
      basePrice={4000}
      value={3600}
    />
  );
}
```

При расчёте `price` ресурсов и параметров, а также итогового `value` нужно учитывать скидки. В примере цена до скидок — `4000`, скидки — `400`, итог — `3600`. Поле `discount` используется для отображения расшифровки. Компонент не вычитает скидку из переданных цен повторно.

#### Со скидкой

Базовая цена и строки скидок.

```tsx
import { PRICE_PERIOD } from '@ds/uikit-product-price-summary';

import styles from '../demoSurface.module.scss';
import { PriceSummaryControlled } from '../PriceSummaryControlled';

export function WithDiscount() {
  return (
    <div className={styles.surface}>
      <PriceSummaryControlled
        value={10800}
        period={PRICE_PERIOD.Month}
        periodOptions={[PRICE_PERIOD.Month]}
        basePrice={12000}
        discount={{
          discounts: [{ value: 1200, percent: 10, label: 'Промоскидка', valueFormat: 'percent' }],
        }}
      />
    </div>
  );
}
```

#### С детализацией заказа

Оплата за время и тарифы за объём.

```tsx
import { PRICE_PERIOD } from '@ds/uikit-product-price-summary';

import styles from '../demoSurface.module.scss';
import { PriceSummaryControlled } from '../PriceSummaryControlled';

export function WithInvoice() {
  return (
    <div className={styles.surface}>
      <PriceSummaryControlled
        value={10800}
        period={PRICE_PERIOD.Month}
        periodOptions={[PRICE_PERIOD.Hour, PRICE_PERIOD.Month]}
        invoice={[
          {
            title: 'Вычислительные ресурсы',
            items: [
              {
                kind: 'entity',
                label: 'Сервер',
                price: 10800,
                quantity: 1,
                parameters: [{ kind: 'parameter', label: '2 vCPU на сервер' }],
              },
            ],
          },
        ]}
        usageInvoice={[
          {
            title: 'Трафик',
            items: [
              {
                kind: 'entity',
                label: 'Исходящий трафик',
                price: 1.17,
                unit: '1 ГБ',
                parameters: [{ kind: 'limit', label: 'Бесплатно до 100 ГБ в месяц' }],
              },
            ],
          },
        ]}
      />
    </div>
  );
}
```

### Props

**PriceSummaryProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `basePrice` | `number` | — | Базовая стоимость до изменения конфигурации. |
| `basePriceLabel` | `string` | — | Подпись базовой стоимости. |
| `calculatePriceData` | `CalculatePriceData` | — | Детали расчёта для сопоставления доступности и покрытия SKU. |
| `className` | `string` | — | Дополнительный класс корневого контейнера. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `dataError` | `boolean` | — |  |
| `discount` | `DiscountDetails` | — | Применённые скидки. |
| `docsLink` | `{ href?: string; text?: string; } \| undefined` | — | Ссылка на описание тарифов и цен. |
| `freeTier` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `hintAppearance` | `"default"` \| `"systemError"` \| `"userError"` \| `"warning"` | — |  |
| `hintLink` | `{ href?: string; text: string; }` | — |  |
| `hintTooltipText` | `ReactNode` | — |  |
| `invoice` | `InvoiceDetails` | — | Входные позиции с оплатой за время. |
| `invoiceExpandedDefault` | `boolean` | `true` | Начальное состояние секции оплаты за время. |
| `invoiceTooltip` | `ReactNode` | — | Подсказка к блоку оплаты за время. |
| `loading` | `boolean` | — |  |
| `onFreeTierClick` | `(() => void)` | — |  |
| `onPeriodChanged` | `(period: PricePeriod) => void` | — |  |
| `onRetry` | `(() => void)` | — |  |
| `period` | `"day"` \| `"hour"` \| `"minute"` \| `"month"` \| `"year"` | — |  |
| `periodOptions` | `PricePeriod` | — |  |
| `priceChange` | `PriceChangeDetails` | — | Изменение стоимости относительно исходной конфигурации. |
| `promoBadge` | `PromoTagOwnProps` \| `PromoTagProps` | — |  |
| `scalingHint` | `string` | — | Текст под итогом для масштаба. |
| `showHintLink` | `boolean` | — |  |
| `showHintTooltip` | `boolean` | `false` |  |
| `titleTooltip` | `ReactNode` | — |  |
| `totalSumType` | `"equal"` \| `"from"` \| `"to"` | — | Вид префикса итоговой суммы. |
| `usageExpandedDefault` | `boolean` | `false` | Начальное состояние секции оплаты за объём. |
| `usageFooter` | `ReactNode` | — | Дополнительный контент в конце блока оплаты за объём. |
| `usageInvoice` | `InvoiceDetails` | — | Входные позиции с оплатой за объём. |
| `usageTooltip` | `ReactNode` | — | Подсказка к блоку оплаты за объём. |
| `value` | `TotalValueRange` | — | Итоговая стоимость или диапазон. |
| `valueDelta` | `PriceDeltaDetails` | — | Изменение итоговой суммы. |

##### Related types

- `AppearanceState` = `"default"` \| `"systemError"` \| `"userError"` \| `"warning"`

**CalculatePriceData**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `allow` | `boolean \| undefined` | — |  |
| `skuResults` | `SkuPriceResult` | — |  |

**DiscountDetails**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `discounts` | `DiscountItem` | — |  |
| `price` | `number \| undefined` | — |  |

**EntityInvoiceItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `coveredByGrants` | `boolean \| undefined` | — |  |
| `discount` | `DiscountItem` | — |  |
| `hidePrice` | `boolean \| undefined` | — |  |
| `id` | `string \| undefined` | — |  |
| `kind` | `"entity"` | — |  |
| `label` | `string` | — |  |
| `labelMaxLines` | `number \| undefined` | — |  |
| `labelTooltip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — |  |
| `parameters` | `DiscountInvoiceItem` \| `InvoiceParameterItem` \| `InvoiceRowProps` \| `PriceInvoiceItem` | — |  |
| `price` | `number \| undefined` | — |  |
| `priceColor` | `"changed"` \| `"default"` | — |  |
| `quantity` | `string \| number \| undefined` | — |  |
| `unit` | `string \| undefined` | — |  |

**InvoiceDetails**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `EntityInvoiceItem` \| `InvoiceRowProps` \| `PriceInvoiceItem` | — |  |
| `subtitle` | `string \| undefined` | — |  |
| `title` | `string` | — |  |

**InvoiceRowProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `hidePrice` | `boolean \| undefined` | — |  |
| `labelMaxLines` | `number \| undefined` | — |  |
| `labelTooltip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — |  |
| `price` | `number \| undefined` | — |  |
| `priceColor` | `"changed"` \| `"default"` | — |  |
| `quantity` | `string \| number \| undefined` | — |  |
| `unit` | `string \| undefined` | — |  |

**PriceChangeDetails**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `percentage` | `number \| undefined` | — |  |
| `tooltip` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — |  |
| `value` | `number` | — | Signed difference between the current and previous price. <br/> A positive value increases the cost, a negative value is a discount. |

**PriceDeltaDetails**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `"decreased"` \| `"increased"` | — |  |
| `value` | `number` | — |  |

**PriceInvoiceItem**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `discount` | `DiscountItem` | — |  |
| `label` | `string` | — |  |

- `PricePeriod` = `"day"` \| `"hour"` \| `"minute"` \| `"month"` \| `"year"`

**SkuPriceResult**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `coveredByGrants` | `boolean \| undefined` | — |  |
| `resourceSpecCode` | `string \| undefined` | — |  |
| `resourceSpecCodeId` | `string \| undefined` | — |  |
| `skuAvailability` | `boolean \| undefined` | — |  |
| `skuCode` | `string \| undefined` | — |  |
| `skuId` | `string \| undefined` | — |  |

- `TotalSumType` = `"equal"` \| `"from"` \| `"to"`

**TotalValueRange**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `max` | `number` | — |  |
| `min` | `number` | — |  |

### Секции и шапка

- `invoice` содержит ресурсы оплаты за время, включённые в `value`. Секция развёрнута по умолчанию.
- `usageInvoice` содержит ресурсы с тарифами за единицу потребления, не включёнными в `value`. Секция свёрнута по умолчанию.

`invoiceExpandedDefault` и `usageExpandedDefault` задают начальное раскрытие секций. Подсказки заголовков можно заменить через `invoiceTooltip` и `usageTooltip`.

Шапка «Расчёт стоимости» с НДС отображается при наличии позиций в `invoice` или `usageInvoice`, включая недоступные по договору. При наличии `invoice` также показываются период, сумма и её расшифровка. Если передан только `usageInvoice`, под шапкой выводится секция оплаты за объём, без суммы и переключателя периода.

Каждый элемент `InvoiceDetails` — категория с `title` и `items`. Категория объединяет ресурсы одного типа. В `items` передаются ресурсы с `kind: 'entity'`, а параметры, лимиты и строки скидок располагаются в `parameters` своего ресурса. `subtitle` добавляет подпись к категории.

### Ресурсы, параметры и скидки

У ресурса `kind: 'entity'` задаются `label`, `id` для сопоставления с `calculatePriceData`, необязательные `quantity`, `price`, `coveredByGrants`, `discount` и `parameters`. Данные расчёта имеют приоритет над заданным покрытием. Числовой `quantity` отображается как `×N` сразу после названия. Разные конфигурации передаются отдельными ресурсами с `quantity: 1`.

В массиве `parameters` доступны три вида строк.

- `parameter` — серый текст, необязательная цена и скидка. Поля `label`, `unit`, `price`, `discount`.
- `limit` — синий текст бесплатного лимита без цены. Поле `label`.
- `discount` — отдельная строка скидки. Поле `discount`.

`unit` добавляет единицу после названия, например «Хранение, 1 ГБ» или «Входящие токены, 1 млн». Для `usageInvoice` продукт передаёт тарифы за единицу потребления. Они не пересчитываются при смене периода.

Скидку можно передать в `discount` ресурса или параметра. Для отдельной строки в `parameters` используйте `kind: 'discount'`.

```tsx
import { InvoiceParameterItem } from '@ds/uikit-product-price-summary';

const parameters: InvoiceParameterItem[] = [
  { kind: 'parameter', label: 'Хранение резервных копий', price: 450 },
  { kind: 'discount', discount: { label: 'Скидка по акции', value: 50, percent: 10 } },
];
```

Данные скидки

- `value` — размер скидки в рублях, отображается со знаком минус.
- `percent` — процент скидки для подписи.
- `label` — название скидки вместо стандартной подписи.
- `tooltip` — подсказка рядом с названием.
- `valueFormat` — `amount` выводит сумму справа, `percent` выводит процент справа. По умолчанию `amount`.

В `price` ресурса и его платных параметров нужно передавать цены с учётом применимых скидок. Компонент отображает эти цены без пересчёта и не суммирует цены параметров.

`labelTooltip` и `labelMaxLines` управляют подсказкой и сокращением названия. `hidePrice: true` скрывает цену строки.

### Период расчёта

`period` задаёт выбранный период, `onPeriodChanged` сообщает об изменении. Продукт управляет выбором и передаёт цены для нового периода.

`periodOptions` задаёт состав и порядок сегментов. По умолчанию это `[PRICE_PERIOD.Hour, PRICE_PERIOD.Month]`. Можно передать `[PRICE_PERIOD.Minute, PRICE_PERIOD.Month]`, `[PRICE_PERIOD.Month, PRICE_PERIOD.Year]` и другие сочетания `PRICE_PERIOD`. Выбранный `period` должен входить в массив. Пустой массив или один период скрывает переключатель.

Начальный период выбирает продукт через `period`, например час для AI Factory и Container Apps, месяц для остальных сервисов.

### Итоговая сумма и расшифровка

`value` принимает число или диапазон `{ min: number; max: number }`.

- `totalSumType='equal'` отображает точную сумму.
- `totalSumType='from'` отображает «от N ₽».
- `totalSumType='to'` отображает «до N ₽».

Для диапазона выводится «N — M ₽», а `totalSumType` не применяется. Ноль отображается как `0,00 ₽`. Отсутствие `value` при наличии `invoice` отображается как «—».

Под суммой доступны

- `hint` — подпись. При наличии `usageInvoice` по умолчанию «Без учёта оплаты за объём». Пустая строка скрывает подпись.
- `scalingHint` — строка о масштабировании. Имеет приоритет над `valueDelta`.
- `valueDelta` — изменение суммы `{ value, type }`, где `type` — `increased` или `decreased`.
- `basePrice` — базовая цена. Ноль также отображается.
- `basePriceLabel` — подпись базовой цены. По умолчанию «Конфигурация по умолчанию» при `priceChange` и «Базовая цена» в остальных случаях.
- `priceChange` — изменение стоимости `{ value, percentage?, tooltip? }`.
- `discount` — общие скидки `{ discounts: DiscountItem[] }`.

Базовую цену передавайте через `basePrice`, общие скидки — через `discount.discounts`, итог с учётом скидок — через `value`.

В следующем фрагменте `invoice`, `calculatePriceData` и `setPeriod` взяты из первого примера.

```tsx
import { PRICE_PERIOD, PriceSummary } from '@ds/uikit-product-price-summary';

<PriceSummary
  period={PRICE_PERIOD.Month}
  onPeriodChanged={setPeriod}
  invoice={invoice}
  calculatePriceData={calculatePriceData}
  basePrice={4000}
  discount={{ discounts: [{ label: 'Общая скидка', value: 400, percent: 10 }] }}
  value={3600}
/>;
```

В `priceChange.value` передаётся изменение со знаком. Положительное значение выделяется красным, отрицательное оформляется как скидка. Если передан `percentage`, он выводится с тем же знаком. Например, `{ value: 5000, percentage: 10 }` отображается как «+5 000,00 ₽ (+10%)». Необходимость показа изменения определяет продукт.

`titleTooltip` заменяет подсказку заголовка. Для дополнительных состояний подписи доступны `hintAppearance`, `showHintTooltip`, `hintTooltipText`, `showHintLink` и `hintLink`.

### Покрытие грантами

`coveredByGrants` можно задать у ресурса с `kind: 'entity'` в `invoice` или `usageInvoice`, например для фиксированной позиции, которой нет в результате расчёта.

Приоритет данных

- `coveredByGrants: true` или `false` у сопоставленного SKU в `calculatePriceData.skuResults` перезаписывает значение ресурса, включая замену `true` на `false`.
- Если данные расчёта отсутствуют, SKU не найден или в его результате нет `coveredByGrants`, сохраняется значение ресурса.
- При `skuAvailability: false` ресурс переносится в блок недоступных, где метка покрытия скрыта независимо от заданного значения.

Параметры, бесплатные лимиты и строки скидок не имеют собственного покрытия и не влияют на статус ресурса.

Метка поднимается на самый высокий уровень с одинаковым известным статусом всех ресурсов: карточка → секция → категория. Если категория содержит ресурсы с разным покрытием, она разделяется на боксы по статусам. Параметры остаются со своим ресурсом. Неизвестный статус препятствует объединению; метка родителя не повторяется ниже. Для отображения меток в отдельных боксах передайте `calculatePriceData`.

При `loading` или `dataError` покрытие не отображается.

### Доступность SKU и данные расчёта

`calculatePriceData` содержит покрытие грантами и доступность SKU по данным расчётного сервиса. Данные имеют следующий формат.

```ts
type CalculatePriceData = {
  skuResults: SkuPriceResult[];
  allow?: boolean;
};

type SkuPriceResult = {
  skuId?: string;
  skuCode?: string;
  resourceSpecCode?: string;
  resourceSpecCodeId?: string;
  skuAvailability?: boolean;
  coveredByGrants?: boolean;
};
```

Чтобы связать ресурс с результатом расчёта

1. Передайте результат расчёта в `calculatePriceData`.
2. Добавьте `id` ресурсу с `kind: 'entity'` в `invoice` или `usageInvoice`.
3. Значение `id` должно совпадать с `skuId`, `skuCode`, `resourceSpecCode` или `resourceSpecCodeId` из `skuResults`.

Параметрам `id` не передаётся. В сопоставленном результате `skuAvailability` определяет доступность по договору, а заданный `coveredByGrants` перезаписывает покрытие доступного ресурса. Компонент сам применяет эти признаки. Поле `allow` в отображении не используется.

Если данные расчёта отсутствуют, `skuResults` пуст или `id` не найден, сохраняется заданное у ресурса покрытие. Недоступность по договору компонент определяет только из `calculatePriceData`.

#### Недоступные позиции

Ресурс, для которого в `calculatePriceData.skuResults` указано `skuAvailability: false`, удаляется из исходной категории и переносится вместе с параметрами в первый блок «Недоступно по договору» своей секции. Заголовок блока отображается красным тегом. Цены, скидки и метки покрытия внутри блока скрываются.

Недоступные ресурсы из всех категорий одной секции объединяются в один блок. В оплате за время и в оплате за объём такие блоки формируются независимо. Категория, в которой не осталось доступных ресурсов, удаляется из обычной детализации.

```tsx
import { PRICE_PERIOD, PriceSummary } from '@ds/uikit-product-price-summary';

<PriceSummary
  period={PRICE_PERIOD.Month}
  onPeriodChanged={setPeriod}
  value={200}
  invoice={[
    {
      title: 'Вычислительные ресурсы',
      items: [
        { id: 'sku-1', kind: 'entity', label: 'Первый ресурс', quantity: 1, price: 100 },
        { id: 'sku-2', kind: 'entity', label: 'Второй ресурс', quantity: 1, price: 100 },
        { id: 'sku-3', kind: 'entity', label: 'Третий ресурс', quantity: 1, price: 100 },
      ],
    },
  ]}
  calculatePriceData={{
    skuResults: [
      { skuCode: 'sku-1', skuAvailability: true, coveredByGrants: true },
      { skuCode: 'sku-2', skuAvailability: true, coveredByGrants: false },
      { skuCode: 'sku-3', skuAvailability: false },
    ],
  }}
/>;
```

В этом примере `sku-1` помечается как покрытый грантом, `sku-2` — как не покрытый, а `sku-3` переносится в блок «Недоступно по договору» без цены. Итог для доступной конфигурации (`200`) передаёт продукт. Компонент не вычитает стоимость недоступного ресурса из `value`.

### Промо и free tier

Порядок тегов — покрытие грантами, промо и Free tier. `promoBadge` задаёт промо-тег.

`freeTier: true` показывает один общий синий тег «Free tier» вверху карточки, включая вариант только с `usageInvoice`. Тег также отображается при наличии параметра `kind: 'limit'`. `onFreeTierClick` задаёт действие по нажатию. У категорий и ресурсов этого признака нет.

### Размеры, ссылка и состояния

Карточка занимает высоту по содержимому до `640px`. При превышении высоты нижняя часть прокручивается, шапка остаётся неподвижной внутри карточки. Это поведение сохраняется и при одном `usageInvoice`.

`docsLink: { href, text? }` добавляет ссылку внизу карточки. По умолчанию её текст — «Подробнее о тарифах и ценах». `usageFooter` добавляет контент в конце секции оплаты за объём.

`loading` показывает загрузку, `dataError` — ошибку получения данных, `onRetry` добавляет повторную попытку.

### Адаптивность

`PriceSummary` занимает ширину родительского контейнера. В мобильной раскладке подсказки у заголовков открываются по нажатию. Раскладку можно задать через `AdaptiveProvider` из `@ds/adaptive`.

#### Мобильная версия

Подсказки открываются по нажатию.

```tsx
import { AdaptiveProvider, LAYOUT_TYPE } from '@ds/adaptive';
import { PRICE_PERIOD } from '@ds/uikit-product-price-summary';

import { PriceSummaryControlled } from '../PriceSummaryControlled';

export function MobileLayout() {
  return (
    <div style={{ maxWidth: 360 }}>
      <AdaptiveProvider layoutType={LAYOUT_TYPE.Mobile}>
        <PriceSummaryControlled
          value={10800}
          period={PRICE_PERIOD.Month}
          periodOptions={[PRICE_PERIOD.Hour, PRICE_PERIOD.Month]}
          basePrice={12000}
          discount={{
            discounts: [{ value: 1200, percent: 10, valueFormat: 'percent' }],
          }}
          hint='Итоговая сумма с учётом скидки'
          showHintTooltip
          hintTooltipText='Итоговая сумма с учётом скидки за выбранный период.'
        />
      </AdaptiveProvider>
    </div>
  );
}
```

Подробнее о модели адаптивности — [Адаптивность — паттерн](/patterns/adaptive).

## PriceSummarySmall

Компактный блок итога с ссылкой на стоимость.

Компактный вариант Figma `price-summary-small`: метка «Итого», сумма и опциональная function-ссылка. Без выбора периода, скидок и аккордеона invoice.

### Демо

{/* client:only — @cloud-ru/ft-formatters не для SSR */}

### Когда использовать

- Узкая колонка или карточка, где нужен только итог и ссылка «Стоимость» / «Подробнее».
- Состояния `loading` и `dataError` с `onRetry` — как у полного `PriceSummary`, но без детализации.

Когда **не** подходит:

- Нужен период, скидки или раскрываемый заказ — **`PriceSummary`**.

### Анатомия

#### Заголовок

Текст `total` из locale («Итого»).

#### Сумма

`Typography` headline + `formatCurrency(value)`.

#### docsLink

Опциональная `Button` `view='function'` со ссылкой (`docsLink.href`, `docsLink.text` или locale `costLink`).

#### ContentBlock

Те же `loading` / `dataError` / `onRetry`, что и у `PriceSummary`.

### Примеры использования

{/* client:only — @cloud-ru/ft-formatters не для SSR */}

#### Итог со ссылкой

Итог и ссылка на стоимость.

```tsx
import { PriceSummarySmall } from '@ds/uikit-product-price-summary';

import { FIGMA_SHOWCASE_SMALL_ARGS } from '../stories/PriceSummarySmall/constants';
import styles from './demoSurface.module.scss';

export function PriceSummarySmallDemo() {
  return (
    <div className={styles.surface}>
      <PriceSummarySmall {...FIGMA_SHOWCASE_SMALL_ARGS} />
    </div>
  );
}
```

#### Загрузка

Состояние loading — skeleton вместо суммы.

```tsx
import { PriceSummarySmall } from '@ds/uikit-product-price-summary';

import styles from '../demoSurface.module.scss';

export function SmallLoading() {
  return (
    <div className={styles.surface}>
      <PriceSummarySmall value={undefined} loading />
    </div>
  );
}
```

#### Ошибка данных

dataError с onRetry: повторный запрос показывает loading и затем сумму.

```tsx
import { PriceSummarySmall } from '@ds/uikit-product-price-summary';
import { useState } from 'react';

import styles from '../demoSurface.module.scss';

export function SmallError() {
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState(true);

  const handleRetry = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setDataError(false);
    }, 800);
  };

  return (
    <div className={styles.surface}>
      <PriceSummarySmall value={10800} loading={loading} dataError={dataError} onRetry={handleRetry} />
    </div>
  );
}
```

### Props

**PriceSummarySmallProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | — | Дополнительный класс корневого контейнера. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `dataError` | `boolean` | — |  |
| `docsLink` | `{ href?: string; label?: string; } \| undefined` | — | Function-ссылка внизу блока. |
| `hintTooltipText` | `ReactNode` | — | Контент подсказки для иконки рядом с итоговой суммой. |
| `loading` | `boolean` | — |  |
| `onRetry` | `(() => void)` | — |  |
| `value` | `number` | `0` | Итоговая сумма. |
