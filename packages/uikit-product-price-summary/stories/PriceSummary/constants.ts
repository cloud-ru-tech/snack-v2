import { DiscountDetails, InvoiceDetails, PRICE_PERIOD, type PriceSummaryProps } from '@ds/uikit-product-price-summary';

const SMALL_SHOWCASE_PRICE = 9_999_999.99;

const SHOWCASE_INVOICE: InvoiceDetails[] = [
  {
    title: 'Вычислительные ресурсы',
    items: [
      {
        kind: 'entity',
        id: 'ai-agent',
        label: 'Экземпляр агента',
        price: 1.92,
        quantity: 1,
        parameters: [
          { kind: 'parameter', label: '1 vCPU на экземпляр' },
          { kind: 'parameter', label: '2 ГБ RAM на экземпляр' },
        ],
      },
    ],
  },
];

const SHOWCASE_USAGE_INVOICE: InvoiceDetails[] = [
  {
    title: 'AI-модели',
    items: [
      {
        kind: 'entity',
        id: 'tokens',
        label: 'GigaChat3.5-432B-A28B-Reasoning',
        parameters: [
          { kind: 'parameter', label: 'Входящие токены', unit: '1 млн', price: 96.22 },
          { kind: 'parameter', label: 'Исходящие токены', unit: '1 млн', price: 288.6 },
        ],
      },
    ],
  },
  {
    title: 'Хранение данных',
    items: [
      {
        kind: 'entity',
        id: 'storage',
        label: 'Хранение',
        unit: '1 ГБ',
        price: 1.84,
        parameters: [{ kind: 'limit', label: 'Бесплатно до 15 ГБ в месяц' }],
      },
    ],
  },
  {
    title: 'Запросы и операции',
    items: [
      {
        kind: 'entity',
        id: 'read-requests',
        label: 'GET, HEAD',
        unit: '1000 шт.',
        price: 0.03,
        parameters: [{ kind: 'limit', label: 'Бесплатно до 1 млн в месяц' }],
      },
      {
        kind: 'entity',
        id: 'write-requests',
        label: 'LIST, POST, PUT',
        unit: '1000 шт.',
        price: 0.11,
        parameters: [{ kind: 'limit', label: 'Бесплатно до 100 тыс. в месяц' }],
      },
      { kind: 'entity', id: 'delete-requests', label: 'DELETE', unit: '1000 шт.', price: 0 },
    ],
  },
  {
    title: 'Трафик',
    items: [
      {
        kind: 'entity',
        id: 'outgoing-traffic',
        label: 'Исходящий трафик',
        unit: '1 ГБ',
        price: 1.17,
        parameters: [{ kind: 'limit', label: 'Бесплатно до 10 ТБ в месяц' }],
      },
      { kind: 'entity', id: 'incoming-traffic', label: 'Входящий трафик', unit: '1 ГБ', price: 0 },
    ],
  },
];

export const FIGMA_SHOWCASE_ARGS = {
  value: 1.92,
  totalSumType: 'to',
  period: PRICE_PERIOD.Month,
  periodOptions: [PRICE_PERIOD.Hour, PRICE_PERIOD.Month],
  loading: false,
  dataError: false,
  invoiceExpandedDefault: true,
  basePrice: 1.6,
  priceChange: { value: 0.51 },
  discount: {
    discounts: [{ value: 0.19, percent: 9, label: 'Скидка', valueFormat: 'percent' }],
  },
  invoice: SHOWCASE_INVOICE,
  usageInvoice: SHOWCASE_USAGE_INVOICE,
  freeTier: true,
  calculatePriceData: {
    skuResults: [...SHOWCASE_INVOICE, ...SHOWCASE_USAGE_INVOICE].flatMap(({ items }) =>
      items.map(item => ({
        skuId: 'id' in item ? item.id : undefined,
        coveredByGrants: true,
      })),
    ),
  },
  docsLink: {
    href: 'https://example.com',
  },
} satisfies Omit<PriceSummaryProps, 'onPeriodChanged'>;

export const FIGMA_SHOWCASE_SMALL_ARGS = {
  value: SMALL_SHOWCASE_PRICE,
  loading: false,
  dataError: false,
  docsLink: {
    href: 'https://example.com',
    text: 'Подробнее о стоимости',
  },
} as const;

export const DEFAULT_PERIOD_OPTIONS = [PRICE_PERIOD.Month, PRICE_PERIOD.Year, PRICE_PERIOD.Day] as const;

export const DEFAULT_DISCOUNT: DiscountDetails = {
  discounts: [{ value: 0.21, percent: 10, label: 'Промоскидка', valueFormat: 'percent', tooltip: 'Скидка по акции' }],
};

export const DEFAULT_INVOICE: InvoiceDetails[] = [
  {
    title: 'Вычислительные ресурсы',
    items: [
      {
        kind: 'entity',
        id: 'server',
        label: 'Сервер',
        price: 1.52,
        quantity: 2,
        parameters: [
          { kind: 'parameter', label: '1 vCPU на сервер' },
          { kind: 'parameter', label: '2 ГБ RAM на сервер' },
          { kind: 'discount', discount: { value: 0.19, percent: 10, valueFormat: 'percent' } },
        ],
      },
    ],
  },
  {
    title: 'Хранение',
    items: [{ kind: 'entity', id: 'ssd', label: 'Диск SSD', price: 0.4, quantity: 1 }],
  },
];

export const PLAYGROUND_DEFAULT_ARGS = {
  ...FIGMA_SHOWCASE_ARGS,
  periodOptions: [...FIGMA_SHOWCASE_ARGS.periodOptions],
};
