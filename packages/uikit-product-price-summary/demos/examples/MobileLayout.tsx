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
