import { SIZE, Typography, VARIANT } from '@ds/typography';

import { TEST_IDS } from '../../../../constants';
import { formatCurrency, formatQuantity } from '../../../../helpers';
import { priceSummaryLocale } from '../../../../locale';
import { InvoiceDetails } from '../../../../types';
import { CoveredByGrantLabel } from '../CoveredByGrantLabel';
import { Divider } from '../Divider';
import { InvoiceItemBlock } from '../InvoiceItemBlock';
import styles from './styles.module.scss';

export type InvoiceDetailsBlockProps = {
  invoice: InvoiceDetails;
};

export function InvoiceDetailsBlock({ invoice }: InvoiceDetailsBlockProps) {
  const { t } = priceSummaryLocale.useTranslations();

  const primaryItems = invoice.items.filter(item => item.primary);
  const firstValue = primaryItems[0]?.coveredByGrant;
  const allSameValue = primaryItems.length > 0 && primaryItems.every(item => item.coveredByGrant === firstValue);

  const showBlockLabel = allSameValue && firstValue !== undefined;
  const showItemLabels = !showBlockLabel;

  return (
    <div className={styles.main}>
      {showBlockLabel && <CoveredByGrantLabel covered={firstValue} />}

      {invoice.title && (
        <div className={styles.head}>
          <div className={styles.header}>
            <Typography data-test-id={TEST_IDS.invoiceTitle} variant={VARIANT.label} size={SIZE.s}>
              {invoice.title}
            </Typography>
            {invoice.quantity && (
              <Typography data-test-id={TEST_IDS.invoiceQuantity} variant={VARIANT.label} size={SIZE.s}>
                {formatQuantity(invoice.quantity)}
              </Typography>
            )}
          </div>

          <Divider />
        </div>
      )}

      {invoice.items.map((item, index) => (
        <InvoiceItemBlock key={index} item={item} index={index} showCoveredByGrantLabel={showItemLabels} />
      ))}

      {invoice.price !== undefined && (
        <>
          <Divider />

          <div className={styles.footer}>
            <Typography data-test-id={TEST_IDS.invoicePrice} variant={VARIANT.label} size={SIZE.m}>
              {t('price')}: {formatCurrency(invoice.price)}
            </Typography>
          </div>
        </>
      )}
    </div>
  );
}
