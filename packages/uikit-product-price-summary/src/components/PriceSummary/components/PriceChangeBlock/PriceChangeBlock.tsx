import { SIZE, Typography, VARIANT } from '@ds/typography';
import cn from 'classnames';

import { TEST_IDS } from '../../../../constants';
import { formatCurrency, formatPriceChange, getPriceChangeAppearance } from '../../../../helpers';
import { priceSummaryLocale } from '../../../../locale';
import { PriceChangeDetails } from '../../../../types';
import { SummaryTooltip } from '../SummaryTooltip';
import styles from './styles.module.scss';

export type PriceDetailsBlockProps = {
  basePrice?: number;
  basePriceLabel?: string;
  priceChange?: PriceChangeDetails;
};

export function PriceDetailsBlock({ basePrice, basePriceLabel, priceChange }: PriceDetailsBlockProps) {
  const { t } = priceSummaryLocale.useTranslations();

  if (basePrice === undefined && !priceChange) {
    return null;
  }

  return (
    <div>
      {basePrice !== undefined && (
        <div className={styles.priceDetailsRow}>
          <Typography data-test-id={TEST_IDS.discountBlockTypography} variant={VARIANT.body} size={SIZE.s} as='div'>
            {basePriceLabel ?? t(priceChange ? 'defaultConfiguration' : 'basePrice')}
          </Typography>
          <Typography
            data-test-id={TEST_IDS.discountBlockPriceCellTypography}
            variant={VARIANT.body}
            size={SIZE.s}
            as='div'
            className={styles.priceDetailsValue}
          >
            {formatCurrency(basePrice)}
          </Typography>
        </div>
      )}
      {priceChange && (
        <div
          className={cn(styles.priceDetailsRow, styles.priceChangeRow)}
          data-appearance={getPriceChangeAppearance(priceChange.value)}
        >
          <div className={styles.label}>
            <Typography
              data-test-id={TEST_IDS.discountBlockPriceChangeLabelTypography}
              variant={VARIANT.body}
              size={SIZE.s}
            >
              {t('priceChange')}
            </Typography>
            <SummaryTooltip
              tip={priceChange.tooltip ?? t('priceChangeTooltip')}
              label={t('priceChange')}
              dataTestId={TEST_IDS.discountBlockPriceChangeTooltip}
            />
          </div>
          <Typography
            data-test-id={TEST_IDS.discountBlockPriceChangeValueTypography}
            variant={VARIANT.label}
            size={SIZE.m}
            as='div'
            className={styles.priceDetailsValue}
          >
            {formatPriceChange(priceChange)}
          </Typography>
        </div>
      )}
    </div>
  );
}
