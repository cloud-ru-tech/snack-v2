import { SIZE, Typography, VARIANT } from '@ds/typography';

import { TEST_IDS } from '../../../../constants';
import { formatCurrency, formatDiscountValue } from '../../../../helpers';
import { priceSummaryLocale } from '../../../../locale';
import { InvoiceItem } from '../../../../types';
import { DiscountPercentCell } from '../DiscountPercentCell';
import { InvoiceItemLabelCell } from '../InvoiceItemLabelCell';
import styles from './styles.module.scss';

export type InvoiceItemBlockProps = {
  item: InvoiceItem;
  unavailable?: boolean;
};

export function InvoiceItemBlock({ item, unavailable }: InvoiceItemBlockProps) {
  const { t } = priceSummaryLocale.useTranslations();
  const isLimit = item.kind === 'limit';
  const isDiscount = item.kind === 'discount';
  const isSecondary = item.kind !== 'entity';

  if (unavailable && isDiscount) {
    return null;
  }

  function getDisplayedPrice() {
    if (unavailable && !isSecondary && !isDiscount) {
      return t('notAvailable');
    }

    if (unavailable || isLimit || isDiscount || item.hidePrice === true) {
      return undefined;
    }

    if (item.price !== undefined) {
      return formatCurrency(item.price);
    }

    return item.hidePrice === false ? t('priceNotAvailable') : undefined;
  }

  const price = getDisplayedPrice();

  return (
    <>
      <div className={styles.itemGrid} data-secondary={isSecondary || undefined} data-limit={isLimit || undefined}>
        {!isDiscount && 'label' in item && (
          <div
            className={styles.labelCell}
            data-secondary={isSecondary || undefined}
            data-kind={unavailable && !isSecondary ? 'unavailable' : item.kind}
          >
            <InvoiceItemLabelCell item={item} />
          </div>
        )}

        {price !== undefined && (
          <Typography
            data-test-id={TEST_IDS.invoiceItemBlockPriceCellTypography}
            variant={VARIANT.body}
            size={SIZE.s}
            as='div'
            className={styles.priceCell}
            data-secondary={isSecondary || undefined}
            data-price-color={item.priceColor ?? 'default'}
            data-kind={unavailable && !isSecondary ? 'unavailable' : item.kind}
          >
            {price}
          </Typography>
        )}

        {item.discount && !isLimit && !unavailable && (
          <>
            <div className={styles.percentCell} data-secondary={isSecondary || undefined}>
              <DiscountPercentCell discount={item.discount} />
            </div>

            <Typography
              data-test-id={TEST_IDS.invoiceItemBlockDiscountCellTypography}
              variant={VARIANT.body}
              size={SIZE.s}
              as='div'
              className={styles.discountCell}
            >
              {formatDiscountValue(item.discount)}
            </Typography>
          </>
        )}
      </div>
      {item.kind === 'entity' &&
        item.parameters?.map((parameter, index) => (
          <InvoiceItemBlock key={index} item={parameter} unavailable={unavailable} />
        ))}
    </>
  );
}
