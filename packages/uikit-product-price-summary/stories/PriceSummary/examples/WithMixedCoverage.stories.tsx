import { PRICE_PERIOD, PriceSummary } from '@ds/uikit-product-price-summary';
import { Meta, StoryObj } from '@storybook/react';

import { DemoActions, DemoPage, DemoPanel } from '#storybook/components';

import { PriceSummaryFigmaSurface, PriceSummaryStory } from '../PriceSummaryStory';
import { TEST_IDS } from '../testIds';

const meta: Meta<typeof PriceSummary> = {
  title: 'Uikit Product/PriceSummary/PriceSummary/Examples/WithMixedCoverage',
  component: PriceSummary,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof PriceSummary>;

export const WithMixedCoverage: Story = {
  tags: ['dev', 'test'],
  args: {
    'data-test-id': TEST_IDS.priceSummary,
    value: 2160,
    period: PRICE_PERIOD.Month,
    periodOptions: [PRICE_PERIOD.Month],
    invoice: [
      {
        title: 'Вычислительные ресурсы',
        items: [
          { kind: 'entity', id: 'server', label: 'Сервер', quantity: 1, price: 960 },
          { kind: 'entity', id: 'gpu', label: 'GPU NVIDIA V100', quantity: 1, price: 1200 },
        ],
      },
    ],
    usageInvoice: [
      {
        title: 'Трафик',
        items: [{ kind: 'entity', id: 'traffic', label: 'Исходящий трафик', price: 1.17, unit: '1 ГБ' }],
      },
    ],
    usageExpandedDefault: true,
    calculatePriceData: {
      skuResults: [
        { skuId: 'server', coveredByGrants: true },
        { skuId: 'gpu', coveredByGrants: false },
        { skuId: 'traffic', coveredByGrants: true },
      ],
    },
  },
  render: args => (
    <DemoPage>
      <DemoPanel>
        <DemoActions align='center'>
          <PriceSummaryFigmaSurface>
            <PriceSummaryStory {...args} />
          </PriceSummaryFigmaSurface>
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
};
