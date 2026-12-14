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
