import { SIZE, Typography, VARIANT } from '@ds/typography';

import { TEST_IDS } from '../../../../constants';
import { formatDiscountValue } from '../../../../helpers';
import { DiscountDetails } from '../../../../types';
import { DiscountPercentCell } from '../DiscountPercentCell';
import styles from './styles.module.scss';

export type DiscountBlockProps = {
  value: DiscountDetails;
};

export function DiscountBlock({ value }: DiscountBlockProps) {
  return (
    <div className={styles.discounts}>
      {value.discounts.map((discount, index) => (
        <div key={discount['data-test-id'] ?? index} className={styles.discountGrid}>
          <DiscountPercentCell discount={discount} />
          <Typography
            data-test-id={TEST_IDS.discountAmount(discount['data-test-id'])}
            variant={VARIANT.label}
            size={SIZE.m}
            as='div'
            className={styles.discountCell}
          >
            {formatDiscountValue(discount)}
          </Typography>
        </div>
      ))}
    </div>
  );
}
