import { APPEARANCE } from '@ds/promo-tag';
import {
  DiscountItem,
  PRICE_PERIOD,
  PriceDeltaDetails,
  PriceSummary,
  type PriceSummaryProps,
} from '@ds/uikit-product-price-summary';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { PLAYGROUND_DEFAULT_ARGS } from './constants';
import { PriceSummaryFigmaSurface, PriceSummaryStory } from './PriceSummaryStory';
import { TEST_IDS } from './testIds';

type StoryProps = PriceSummaryProps & {
  totalValueRangeMin: number;
  totalValueRangeMax: number;
  showPriceChange: boolean;
  priceChangeValue: number;
  priceChangePercentage?: number;
  priceChangeTooltip?: string;
  showValueDelta: boolean;
  deltaType: PriceDeltaDetails['type'];
  deltaValue: number;
  discountLabel: string;
  discountFormat: NonNullable<DiscountItem['valueFormat']> | 'none';
  discountValue: number;
  discountPercent: number;
  discountTooltip?: string;
  showPromoBadge: boolean;
  promoBadgeLabel: string;
  promoBadgeAppearance: NonNullable<PriceSummaryProps['promoBadge']>['appearance'];
  showDocsLink: boolean;
  docsLinkText?: string;
  docsLinkHref: string;
  hintLinkText: string;
  hintLinkHref: string;
  showInvoice: boolean;
  showUsageInvoice: boolean;
  grantCoverage: 'all' | 'none' | 'mixed' | 'hidden';
};

const [defaultDiscount] = PLAYGROUND_DEFAULT_ARGS.discount.discounts;
const hidden = { table: { disable: true } };

function storyControl(name: string, control: 'number' | 'text' | 'boolean' | 'select', when?: keyof StoryProps) {
  return {
    name: `[Story]: ${name}`,
    control,
    ...(when && { if: { arg: when, truthy: true } }),
  };
}

function getSummaryProps({
  totalValueRangeMin,
  totalValueRangeMax,
  value,
  showPriceChange,
  priceChangeValue,
  priceChangePercentage,
  priceChangeTooltip,
  showValueDelta,
  deltaType,
  deltaValue,
  discountLabel,
  discountFormat,
  discountValue,
  discountPercent,
  discountTooltip,
  showPromoBadge,
  promoBadgeLabel,
  promoBadgeAppearance,
  showDocsLink,
  docsLinkText,
  docsLinkHref,
  hintLinkText,
  hintLinkHref,
  showInvoice,
  showUsageInvoice,
  grantCoverage,
  invoice,
  usageInvoice,
  calculatePriceData,
  ...args
}: StoryProps): PriceSummaryProps {
  const skuResults = calculatePriceData?.skuResults.map((sku, index) => ({
    ...sku,
    coveredByGrants: grantCoverage === 'all' || (grantCoverage === 'mixed' && index % 2 === 0),
  }));

  return {
    ...args,
    value: totalValueRangeMax > totalValueRangeMin ? { min: totalValueRangeMin, max: totalValueRangeMax } : value,
    priceChange: showPriceChange
      ? { value: priceChangeValue, percentage: priceChangePercentage, tooltip: priceChangeTooltip || undefined }
      : undefined,
    valueDelta: showValueDelta ? { type: deltaType, value: deltaValue } : undefined,
    discount:
      discountFormat !== 'none'
        ? {
            discounts: [
              {
                label: discountLabel,
                valueFormat: discountFormat,
                value: discountValue ?? defaultDiscount.value,
                percent: discountPercent,
                tooltip: discountTooltip,
              },
            ],
          }
        : undefined,
    promoBadge: showPromoBadge ? { label: promoBadgeLabel, appearance: promoBadgeAppearance } : undefined,
    docsLink: showDocsLink ? { text: docsLinkText, href: docsLinkHref } : undefined,
    hintLink: args.showHintLink ? { text: hintLinkText, href: hintLinkHref } : undefined,
    invoice: showInvoice ? invoice : undefined,
    usageInvoice: showUsageInvoice ? usageInvoice : undefined,
    calculatePriceData: grantCoverage !== 'hidden' && skuResults ? { skuResults } : undefined,
  };
}

const meta: Meta<StoryProps> = {
  title: 'Uikit Product/PriceSummary/PriceSummary',
  component: PriceSummary,
  parameters: { layout: 'fullscreen' },
  args: {
    ...PLAYGROUND_DEFAULT_ARGS,
    totalValueRangeMin: 0,
    totalValueRangeMax: 0,
    showPriceChange: true,
    priceChangeValue: PLAYGROUND_DEFAULT_ARGS.priceChange.value,
    showValueDelta: false,
    deltaType: 'increased',
    deltaValue: PLAYGROUND_DEFAULT_ARGS.priceChange.value,
    discountLabel: defaultDiscount.label,
    discountFormat: defaultDiscount.valueFormat,
    discountValue: defaultDiscount.value,
    discountPercent: defaultDiscount.percent,
    showPromoBadge: false,
    promoBadgeLabel: 'Акция',
    promoBadgeAppearance: APPEARANCE.Green,
    showDocsLink: true,
    docsLinkHref: PLAYGROUND_DEFAULT_ARGS.docsLink.href,
    showHintLink: false,
    hintLinkText: 'Подробнее',
    hintLinkHref: PLAYGROUND_DEFAULT_ARGS.docsLink.href,
    showInvoice: true,
    showUsageInvoice: true,
    grantCoverage: 'all',
    onRetry: fn(),
    'data-test-id': TEST_IDS.priceSummary,
  },
  argTypes: {
    value: { control: 'number' },
    totalValueRangeMin: storyControl('total value range min', 'number'),
    totalValueRangeMax: storyControl('total value range max', 'number'),
    periodOptions: { control: 'multi-select', options: Object.values(PRICE_PERIOD) },
    priceChange: hidden,
    showPriceChange: storyControl('show priceChange', 'boolean'),
    priceChangeValue: storyControl('priceChange.value', 'number', 'showPriceChange'),
    priceChangePercentage: storyControl('priceChange.percentage', 'number', 'showPriceChange'),
    priceChangeTooltip: storyControl('priceChange.tooltip', 'text', 'showPriceChange'),
    valueDelta: hidden,
    showValueDelta: storyControl('show valueDelta', 'boolean'),
    deltaType: {
      ...storyControl('valueDelta.type', 'select', 'showValueDelta'),
      options: ['increased', 'decreased'],
    },
    deltaValue: storyControl('valueDelta.value', 'number', 'showValueDelta'),
    discount: hidden,
    discountFormat: {
      ...storyControl('discount.valueFormat', 'select'),
      options: ['none', 'amount', 'percent'],
    },
    discountLabel: { ...storyControl('discount.label', 'text'), if: { arg: 'discountFormat', neq: 'none' } },
    discountValue: { ...storyControl('discount.value', 'number'), if: { arg: 'discountFormat', eq: 'amount' } },
    discountPercent: { ...storyControl('discount.percent', 'number'), if: { arg: 'discountFormat', eq: 'percent' } },
    discountTooltip: { ...storyControl('discount.tooltip', 'text'), if: { arg: 'discountFormat', neq: 'none' } },
    promoBadge: hidden,
    showPromoBadge: storyControl('show promoBadge', 'boolean'),
    promoBadgeLabel: storyControl('promoBadge.label', 'text', 'showPromoBadge'),
    promoBadgeAppearance: {
      ...storyControl('promoBadge.appearance', 'select', 'showPromoBadge'),
      options: Object.values(APPEARANCE),
    },
    docsLink: hidden,
    showDocsLink: storyControl('show docsLink', 'boolean'),
    docsLinkText: storyControl('docsLink.text', 'text', 'showDocsLink'),
    docsLinkHref: storyControl('docsLink.href', 'text', 'showDocsLink'),
    hintLink: hidden,
    hintLinkText: storyControl('hintLink.text', 'text', 'showHintLink'),
    hintLinkHref: storyControl('hintLink.href', 'text', 'showHintLink'),
    hintTooltipText: { control: 'text', if: { arg: 'showHintTooltip', truthy: true } },
    titleTooltip: { control: 'text' },
    invoiceTooltip: { control: 'text', if: { arg: 'showInvoice', truthy: true } },
    usageTooltip: { control: 'text', if: { arg: 'showUsageInvoice', truthy: true } },
    usageFooter: { control: 'text', if: { arg: 'showUsageInvoice', truthy: true } },
    calculatePriceData: hidden,
    grantCoverage: {
      ...storyControl('grant coverage', 'select'),
      options: ['all', 'none', 'mixed', 'hidden'],
    },
    invoice: hidden,
    usageInvoice: hidden,
    showInvoice: storyControl('show invoice', 'boolean'),
    showUsageInvoice: storyControl('show usageInvoice', 'boolean'),
    loading: { control: 'boolean' },
    dataError: { control: 'boolean' },
    invoiceExpandedDefault: { control: 'boolean' },
    usageExpandedDefault: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  render: args => (
    <DemoPage>
      <DemoPanel>
        <DemoTitle>Playground</DemoTitle>
        <DemoHint>
          Расчёт стоимости AI-агента с оплатой за время, тарифами за объём, изменением стоимости и скидкой. Для
          диапазона задайте в контролах [Story] верхнюю границу больше нижней. Например, от 0 до 100. Чтобы вернуться к
          value, установите обе границы в 0.
        </DemoHint>
        <DemoActions align='center'>
          <PriceSummaryFigmaSurface>
            <PriceSummaryStory {...getSummaryProps(args)} />
          </PriceSummaryFigmaSurface>
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(TEST_IDS.priceSummary)).toBeVisible();
  },
};
