import { TEST_IDS as ACCORDION_TEST_IDS } from '@ds/accordion';
import { segmentTestId } from '@ds/segment-control';
import { PRICE_PERIOD, PriceSummary } from '@ds/uikit-product-price-summary';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { DEFAULT_INVOICE, PLAYGROUND_DEFAULT_ARGS } from '../constants';
import { PriceSummaryFigmaSurface, PriceSummaryStory } from '../PriceSummaryStory';
import { TEST_IDS } from '../testIds';

const meta: Meta<typeof PriceSummary> = {
  title: 'Uikit Product/PriceSummary/PriceSummary/Tests/Interaction',
  component: PriceSummary,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof PriceSummary>;

const onPeriodChanged = fn();

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: () => (
    <DemoPage>
      <DemoPanel>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>Аккордеон деталей заказа и смена периода.</DemoHint>
        <DemoActions align='center'>
          <PriceSummaryFigmaSurface>
            <PriceSummaryStory
              {...PLAYGROUND_DEFAULT_ARGS}
              invoice={DEFAULT_INVOICE}
              usageInvoice={DEFAULT_INVOICE}
              invoiceExpandedDefault={false}
              usageExpandedDefault={false}
              period={PRICE_PERIOD.Month}
              periodOptions={[PRICE_PERIOD.Month, PRICE_PERIOD.Year]}
              onPeriodChanged={onPeriodChanged}
              data-test-id={TEST_IDS.priceSummary}
            />
          </PriceSummaryFigmaSurface>
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement, step }) => {
    onPeriodChanged.mockClear();
    const canvas = within(canvasElement);

    await step('accordion: expand order details', async () => {
      const root = canvas.getByTestId(TEST_IDS.priceSummary);
      const orderDetails = within(root).getByTestId(TEST_IDS.orderDetails);

      await userEvent.click(within(orderDetails).getByTestId(ACCORDION_TEST_IDS.chevron));
      await waitFor(() => expect(within(root).getByTestId(TEST_IDS.orderDetailsContent)).toBeVisible());

      const usageDetails = within(root).getByTestId(TEST_IDS.usageDetails);
      await userEvent.click(within(usageDetails).getByTestId(ACCORDION_TEST_IDS.chevron));
      await waitFor(() => expect(within(root).getByTestId(TEST_IDS.usageDetailsContent)).toBeVisible());
      await expect(within(root).getAllByTestId(TEST_IDS.orderDetails)).toHaveLength(1);
      await expect(within(root).getAllByTestId(TEST_IDS.usageDetails)).toHaveLength(1);
    });

    await step('period segment: select year', async () => {
      const root = canvas.getByTestId(TEST_IDS.priceSummary);
      const option = await waitFor(() => within(root).getByTestId(segmentTestId(PRICE_PERIOD.Year)));
      await userEvent.click(option);
      await waitFor(() => expect(option).toHaveAttribute('aria-checked', 'true'));

      await expect(onPeriodChanged).toHaveBeenCalledWith(PRICE_PERIOD.Year);
      await waitFor(() => expect(within(root).getByTestId(TEST_IDS.periodSegmentControl)).toBeVisible());
    });

    await step('root remains visible', async () => {
      await expect(canvas.getByTestId(TEST_IDS.priceSummary)).toBeVisible();
    });
  },
};
