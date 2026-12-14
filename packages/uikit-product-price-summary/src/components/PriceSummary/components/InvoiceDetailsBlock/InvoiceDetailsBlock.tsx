import { APPEARANCE, PromoTag, ROLE_APPEARANCE, SIZE as PROMO_SIZE } from '@ds/promo-tag';
import { SIZE, Typography, VARIANT } from '@ds/typography';
import { Fragment } from 'react';

import { TEST_IDS } from '../../../../constants';
import { getInvoiceCoverage } from '../../../../helpers';
import { InvoiceDetails } from '../../../../types';
import { CoveredByGrantLabel } from '../CoveredByGrantLabel';
import { Divider } from '../Divider';
import { InvoiceItemBlock } from '../InvoiceItemBlock';
import styles from './styles.module.scss';

export type InvoiceDetailsBlockProps = {
  invoice: InvoiceDetails;
  hideCoverage?: boolean;
  unavailable?: boolean;
};

const dividerProps = { 'data-test-id': TEST_IDS.divider };

export function InvoiceDetailsBlock({ invoice, hideCoverage, unavailable }: InvoiceDetailsBlockProps) {
  const coverage = getInvoiceCoverage([invoice]);

  return (
    <div
      className={styles.main}
      data-unavailable={unavailable || undefined}
      data-has-coverage={(!unavailable && !hideCoverage && coverage !== undefined) || undefined}
    >
      {unavailable ? (
        <div className={styles.head}>
          <PromoTag
            data-test-id={TEST_IDS.invoiceDetailsBlockUnavailablePromoTag}
            appearance={APPEARANCE.Red}
            roleAppearance={ROLE_APPEARANCE.Decor}
            size={PROMO_SIZE.Xs}
            label={invoice.title}
          />
        </div>
      ) : (
        <div className={styles.head}>
          {!hideCoverage && coverage !== undefined && <CoveredByGrantLabel covered={coverage} />}
          {(invoice.title || invoice.subtitle) && (
            <div className={styles.titleStack}>
              {invoice.title && (
                <Typography data-test-id={TEST_IDS.invoiceTitle} variant={VARIANT.label} size={SIZE.s}>
                  {invoice.title}
                </Typography>
              )}
              {invoice.subtitle && (
                <Typography
                  data-test-id={TEST_IDS.invoiceDetailsBlockSubtitleTypography}
                  variant={VARIANT.body}
                  size={SIZE.s}
                  className={styles.subtitle}
                >
                  {invoice.subtitle}
                </Typography>
              )}
            </div>
          )}
          {invoice.title && <Divider {...dividerProps} />}
        </div>
      )}

      {invoice.items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 && <Divider {...dividerProps} />}
          <InvoiceItemBlock item={item} unavailable={unavailable} />
        </Fragment>
      ))}
    </div>
  );
}
