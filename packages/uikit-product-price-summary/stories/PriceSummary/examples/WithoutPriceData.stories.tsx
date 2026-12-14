import { PRICE_PERIOD, PriceSummary } from '@ds/uikit-product-price-summary';
import { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';

import { DemoActions, DemoPage, DemoPanel } from '#storybook/components';

import { PriceSummaryFigmaSurface, PriceSummaryStory } from '../PriceSummaryStory';
import { TEST_IDS } from '../testIds';

const meta: Meta<typeof PriceSummary> = {
  title: 'Uikit Product/PriceSummary/PriceSummary/Examples/WithoutPriceData',
  component: PriceSummary,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof PriceSummary>;

export const WithoutPriceData: Story = {
  tags: ['dev', 'test'],
  args: {
    period: PRICE_PERIOD.Month,
    onRetry: fn(),
    'data-test-id': TEST_IDS.priceSummary,
  },
  render: args => (
    <DemoPage>
      <DemoPanel>
        <DemoActions align='center'>
          <PriceSummaryFigmaSurface>
            <PriceSummaryStory {...args} loading />
          </PriceSummaryFigmaSurface>
          <PriceSummaryFigmaSurface>
            <PriceSummaryStory {...args} dataError />
          </PriceSummaryFigmaSurface>
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
};
