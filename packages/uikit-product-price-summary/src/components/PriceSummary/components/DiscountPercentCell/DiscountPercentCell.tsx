import { SIZE, Typography, VARIANT } from '@ds/typography';

import { formatNumber } from '@cloud-ru/ft-formatters';

import { TEST_IDS } from '../../../../constants';
import { priceSummaryLocale } from '../../../../locale';
import { DiscountItem } from '../../../../types';
import { SummaryTooltip } from '../SummaryTooltip';
import styles from './styles.module.scss';

export type DiscountPercentCellProps = {
  discount: DiscountItem;
};

function getDiscountLabel(discount: DiscountItem, defaultLabel: string): string {
  if (discount.label !== undefined) {
    return discount.label;
  }

  if (discount.percent === undefined || discount.valueFormat === 'percent') {
    return defaultLabel;
  }

  const percent = formatNumber(-Math.abs(discount.percent));

  return `${defaultLabel} ${percent}%`;
}

export function DiscountPercentCell({ discount }: DiscountPercentCellProps) {
  const { t } = priceSummaryLocale.useTranslations();
  const label = getDiscountLabel(discount, t('discount'));

  return (
    <div className={styles.percentCell}>
      <Typography
        data-test-id={TEST_IDS.discountPercent(discount['data-test-id'])}
        variant={VARIANT.body}
        size={SIZE.s}
      >
        {label}
      </Typography>
      {discount.tooltip && (
        <SummaryTooltip
          tip={discount.tooltip}
          label={label}
          dataTestId={TEST_IDS.discountTooltip(discount['data-test-id'])}
        />
      )}
    </div>
  );
}
