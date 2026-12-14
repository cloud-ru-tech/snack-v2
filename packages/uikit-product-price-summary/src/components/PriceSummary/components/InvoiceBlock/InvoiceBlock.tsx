import { Accordion } from '@ds/accordion';
import { QuestionTooltipProps } from '@ds/tooltip';
import { SIZE, Typography, VARIANT } from '@ds/typography';
import { ReactNode, useId } from 'react';

import { TEST_IDS } from '../../../../constants';
import { getInvoiceCoverage, splitInvoiceByCoverage } from '../../../../helpers';
import { priceSummaryLocale } from '../../../../locale';
import { InvoiceDetails } from '../../../../types';
import { CoveredByGrantLabel } from '../CoveredByGrantLabel';
import { InvoiceDetailsBlock } from '../InvoiceDetailsBlock';
import { SummaryTooltip } from '../SummaryTooltip';
import styles from './styles.module.scss';

export type InvoiceBlockProps = {
  invoice?: InvoiceDetails[];
  unavailableItems?: InvoiceDetails['items'];
  invoiceExpandedDefault?: boolean;
  title: string;
  tooltip?: QuestionTooltipProps['tip'];
  footer?: ReactNode;
  usage?: boolean;
  hideCoverage?: boolean;
};

export function InvoiceBlock({
  invoice = [],
  unavailableItems,
  invoiceExpandedDefault,
  title,
  tooltip,
  footer,
  usage,
  hideCoverage,
}: InvoiceBlockProps) {
  const { t } = priceSummaryLocale.useTranslations();
  const invoiceBlockId = useId();
  const coverage = getInvoiceCoverage(invoice);
  const boxes = hideCoverage ? invoice : splitInvoiceByCoverage(invoice);
  const unavailable = unavailableItems ?? [];

  return (
    <div className={styles.accordion} data-usage={usage || undefined}>
      {!hideCoverage && coverage !== undefined && (
        <CoveredByGrantLabel covered={coverage} className={styles.coverage} />
      )}
      <Accordion expandedDefault={invoiceExpandedDefault ? invoiceBlockId : undefined}>
        <Accordion.CollapseBlockTertiary
          className={styles.collapseBlock}
          id={invoiceBlockId}
          afterTitle={
            <div className={styles.title}>
              <Typography data-test-id={TEST_IDS.invoiceBlockTitleTypography} variant={VARIANT.body} size={SIZE.m}>
                {title}
              </Typography>
              {tooltip && <SummaryTooltip dataTestId={TEST_IDS.invoiceBlockTitleTooltip} tip={tooltip} label={title} />}
            </div>
          }
          data-test-id={usage ? TEST_IDS.usageDetails : TEST_IDS.orderDetails}
        >
          <div
            className={styles.accordionContent}
            data-test-id={usage ? TEST_IDS.usageDetailsContent : TEST_IDS.orderDetailsContent}
          >
            {unavailable.length > 0 && (
              <InvoiceDetailsBlock invoice={{ title: t('unavailableByContract'), items: unavailable }} unavailable />
            )}
            {boxes.map((details, index) => (
              <InvoiceDetailsBlock
                key={`${details.title}-${index}`}
                invoice={details}
                hideCoverage={hideCoverage || coverage !== undefined}
              />
            ))}
            {footer}
          </div>
        </Accordion.CollapseBlockTertiary>
      </Accordion>
    </div>
  );
}
