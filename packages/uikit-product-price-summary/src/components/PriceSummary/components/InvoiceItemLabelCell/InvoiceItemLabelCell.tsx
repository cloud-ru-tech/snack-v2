import { QuestionTooltip } from '@ds/tooltip';
import { TruncateString } from '@ds/truncate-string';
import { SIZE, Typography, VARIANT } from '@ds/typography';

import { TEST_IDS } from '../../../../constants';
import { formatQuantity } from '../../../../helpers';
import { InvoiceItem } from '../../../../types';
import styles from './styles.module.scss';

export type InvoiceItemLabelCellProps = {
  item: InvoiceItem;
};

export function InvoiceItemLabelCell({ item }: InvoiceItemLabelCellProps) {
  const isLabelVisible = 'label' in item && item.label !== undefined;

  if (!isLabelVisible) {
    return;
  }

  return (
    <>
      <div className={styles.labelCell}>
        <Typography
          data-test-id={TEST_IDS.invoiceItemLabelCellTypography}
          variant={VARIANT.body}
          size={SIZE.s}
          className={styles.label}
        >
          {item.labelMaxLines ? (
            <TruncateString
              data-test-id={TEST_IDS.invoiceItemLabelCellTruncateString}
              text={item.label}
              maxLines={item.labelMaxLines}
            />
          ) : (
            item.label
          )}
        </Typography>

        {item.labelTooltip && (
          <QuestionTooltip
            data-test-id={TEST_IDS.invoiceItemLabelCellLabelTooltipQuestionTooltip}
            tip={item.labelTooltip}
          />
        )}
      </div>

      {item.quantity && (
        <Typography
          data-test-id={TEST_IDS.invoiceItemLabelCellQuantityTypography}
          variant={VARIANT.body}
          size={SIZE.s}
          className={styles.quantity}
        >
          {formatQuantity(item.quantity)}
        </Typography>
      )}
    </>
  );
}
