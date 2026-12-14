import { TruncateString } from '@ds/truncate-string';
import { SIZE, Typography, VARIANT } from '@ds/typography';

import { TEST_IDS } from '../../../../constants';
import { formatQuantity } from '../../../../helpers';
import { InvoiceItem } from '../../../../types';
import { SummaryTooltip } from '../SummaryTooltip';
import styles from './styles.module.scss';

export type InvoiceItemLabelCellProps = {
  item: InvoiceItem;
};

export function InvoiceItemLabelCell({ item }: InvoiceItemLabelCellProps) {
  if (!('label' in item)) {
    return null;
  }

  const label = item.unit ? `${item.label}, ${item.unit}` : item.label;

  return (
    <Typography
      data-test-id={TEST_IDS.invoiceItemLabelCellRoot}
      variant={VARIANT.body}
      size={SIZE.s}
      as='div'
      className={styles.labelCell}
    >
      <Typography
        data-test-id={TEST_IDS.invoiceItemLabelCellTypography}
        variant={VARIANT.body}
        size={SIZE.s}
        as='div'
        className={styles.label}
      >
        {item.labelMaxLines ? (
          <TruncateString
            data-test-id={TEST_IDS.invoiceItemLabelCellTruncateString}
            text={label}
            maxLines={item.labelMaxLines}
          />
        ) : (
          label
        )}
        {item.quantity !== undefined && item.quantity !== '' && (
          <Typography
            data-test-id={TEST_IDS.invoiceItemLabelCellQuantityTypography}
            variant={VARIANT.body}
            size={SIZE.s}
            as='span'
            className={styles.quantity}
          >
            {' '}
            {formatQuantity(item.quantity)}
          </Typography>
        )}
      </Typography>
      {item.labelTooltip && (
        <SummaryTooltip
          tip={item.labelTooltip}
          label={item.label}
          dataTestId={TEST_IDS.invoiceItemLabelCellLabelTooltipQuestionTooltip}
        />
      )}
    </Typography>
  );
}
