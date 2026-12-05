import { Divider, VARIANT as DIVIDER_VARIANT } from '@ds/divider';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ComponentPropsWithoutRef } from 'react';

import { TEST_IDS } from '../../constants';
import sharedStyles from '../shared/styles.module.scss';
import styles from './styles.module.scss';
import { DesktopInfoRowProps } from './types';
import { LabelBlock, ValueColumn } from './utils/renderHelpers';

export { NO_DATA_PLACEHOLDER } from './constants';

/** Декоративный плейсхолдер слота действий размером с кнопку `m` iconOnly; для кнопок используйте `rowActions`. */
export function InfoRowActionPlaceholder({ className, ...rest }: ComponentPropsWithoutRef<'span'>) {
  return <span className={cn(styles.actionPlaceholder, className)} role='presentation' {...rest} />;
}

export function DesktopInfoRow({
  label,
  topDivider = true,
  bottomDivider = true,
  className,
  labelTooltip,
  secondaryLabel = '',
  secondaryLabelTruncate,
  secondaryLabelTooltip,
  content,
  rowActions,
  rowActionsSlot,
  secondaryContent,
  secondaryRowActions,
  secondaryRowActionsSlot,
  labelTruncate = 1,
  loading = false,
  width = 'fixed',
  labelClassName,
  secondaryLabelClassName,
  rowClassName,
  labelWidth,
  column = '1',
  maxWidth = false,
  ...rest
}: DesktopInfoRowProps) {
  const isDouble = column === '2';
  const secondaryTruncate = secondaryLabelTruncate ?? labelTruncate;
  const hasRowActions = Boolean(
    rowActions || rowActionsSlot || (isDouble && (secondaryRowActions || secondaryRowActionsSlot)),
  );

  return (
    <div
      {...extractSupportProps(rest)}
      className={cn(styles.wrapper, className)}
      data-width={width}
      data-column={column}
      data-max-width={maxWidth || undefined}
    >
      {topDivider && (
        <Divider
          data-test-id={TEST_IDS.desktopInfoRowDivider}
          className={cn(sharedStyles.divider, sharedStyles.dividerTop)}
          variant={DIVIDER_VARIANT.Regular}
        />
      )}

      <div className={cn(styles.infoRow, rowClassName)} data-row-actions={hasRowActions || undefined}>
        {isDouble ? (
          <div className={styles.columnsPair}>
            <div className={styles.pairItem}>
              <LabelBlock
                text={label}
                truncate={labelTruncate}
                tooltip={labelTooltip}
                layoutClassName={labelClassName}
                labelWidth={labelWidth}
              />
              <ValueColumn body={content} actions={rowActions} actionsSlot={rowActionsSlot} loading={loading} />
            </div>
            <div className={styles.pairItem}>
              <LabelBlock
                text={secondaryLabel}
                truncate={secondaryTruncate}
                tooltip={secondaryLabelTooltip}
                layoutClassName={secondaryLabelClassName}
                labelWidth={labelWidth}
              />
              <ValueColumn
                body={secondaryContent}
                actions={secondaryRowActions}
                actionsSlot={secondaryRowActionsSlot}
                loading={loading}
              />
            </div>
          </div>
        ) : (
          <>
            <LabelBlock
              text={label}
              truncate={labelTruncate}
              tooltip={labelTooltip}
              layoutClassName={labelClassName}
              labelWidth={labelWidth}
            />
            <div className={styles.contentLayout}>
              <ValueColumn body={content} actions={rowActions} actionsSlot={rowActionsSlot} loading={loading} />
            </div>
          </>
        )}
      </div>

      {bottomDivider && (
        <Divider
          data-test-id={TEST_IDS.desktopInfoRowDivider}
          className={cn(sharedStyles.divider, sharedStyles.dividerBottom)}
          variant={DIVIDER_VARIANT.Regular}
        />
      )}
    </div>
  );
}
