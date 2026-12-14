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
