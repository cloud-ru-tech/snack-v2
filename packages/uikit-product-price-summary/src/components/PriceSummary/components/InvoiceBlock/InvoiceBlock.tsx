import { Accordion } from '@ds/accordion';
import { SIZE, Typography, VARIANT } from '@ds/typography';
import { useId } from 'react';

import { TEST_IDS } from '../../../../constants';
import { priceSummaryLocale } from '../../../../locale';
import { InvoiceDetails } from '../../../../types';
import { InvoiceDetailsBlock } from '../InvoiceDetailsBlock';
import styles from './styles.module.scss';

export type InvoiceBlockProps = {
  invoice: InvoiceDetails[];
  invoiceExpandedDefault?: boolean;
};

export function InvoiceBlock({ invoice, invoiceExpandedDefault }: InvoiceBlockProps) {
  const { t } = priceSummaryLocale.useTranslations();

  const invoiceBlockId = useId();

  return (
    <div className={styles.accordion}>
      <Accordion expandedDefault={invoiceExpandedDefault ? invoiceBlockId : undefined}>
        <Accordion.CollapseBlockTertiary
          id={invoiceBlockId}
          afterTitle={
            <Typography
              data-test-id={TEST_IDS.invoiceBlockTitleTypography}
              variant={VARIANT.body}
              size={SIZE.m}
              className={styles.title}
            >
              {t('orderDetails')}
            </Typography>
          }
          data-test-id={TEST_IDS.orderDetails}
        >
          <div className={styles.accordionContent} data-test-id={TEST_IDS.orderDetailsContent}>
            {invoice.map((invoice, index) => (
              <InvoiceDetailsBlock key={index} invoice={invoice} />
            ))}
          </div>
        </Accordion.CollapseBlockTertiary>
      </Accordion>
    </div>
  );
}
