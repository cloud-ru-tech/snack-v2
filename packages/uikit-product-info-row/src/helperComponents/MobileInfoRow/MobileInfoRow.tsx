import { Button, VIEW } from '@ds/button';
import { Divider, VARIANT as DIVIDER_VARIANT } from '@ds/divider';
import { PLACEMENT, TRIGGER } from '@ds/popover-private';
import { SkeletonContextProvider, SkeletonText, WithSkeleton } from '@ds/skeleton';
import { useThemeClassnames } from '@ds/theme';
import { QuestionTooltip, Tooltip, TooltipProps } from '@ds/tooltip';
import { TruncateString } from '@ds/truncate-string';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode } from 'react';

import { POSITION, TEST_IDS } from '../../constants';
import sharedStyles from '../shared/styles.module.scss';
import styles from './styles.module.scss';
import { MobileInfoRowProps, MobileRowActionButton } from './types';

function withTip(children: ReactNode, tip?: Omit<TooltipProps, 'data-test-id'> | string) {
  if (!tip) {
    return children;
  }

  return typeof tip === 'string' ? (
    <Tooltip data-test-id={TEST_IDS.mobileInfoRowTipTooltip} tip={tip}>
      {children}
    </Tooltip>
  ) : (
    <Tooltip data-test-id={TEST_IDS.mobileInfoRowTipTooltip} {...tip}>
      {children}
    </Tooltip>
  );
}

function renderRowActionButton(action: MobileRowActionButton, loading: boolean) {
  const { tip, ...buttonProps } = action;
  return withTip(
    <Button
      data-test-id={TEST_IDS.mobileInfoRowButton}
      {...buttonProps}
      disabled={loading || buttonProps.disabled}
      appearance='neutral'
      size='m'
      view={VIEW.Tonal}
    />,
    tip,
  );
}

export function MobileInfoRow({
  label,
  topDivider = true,
  bottomDivider = true,
  className,
  labelTooltip,
  content,
  rowActions,
  loading = false,
  position = POSITION.Inner,
  labelTruncate,
  ...rest
}: MobileInfoRowProps) {
  const showTruncate = labelTruncate != null && labelTruncate > 0;

  // Плотность строки наследуется от приложения; действия фиксируем в compact, остальные оси — из контекста темы.
  const actionsThemeClassName = useThemeClassnames({ density: 'compact' });

  return (
    <div {...extractSupportProps(rest)} className={cn(styles.wrapper, className)}>
      {topDivider && position !== POSITION.First && (
        <Divider
          data-test-id={TEST_IDS.mobileInfoRowDivider}
          className={cn(sharedStyles.divider, sharedStyles.dividerTop)}
          variant={DIVIDER_VARIANT.Regular}
        />
      )}

      <div className={styles.infoRow} data-position={position}>
        <div className={styles.labelLayout}>
          {showTruncate ? (
            <TruncateString
              data-test-id={TEST_IDS.mobileInfoRowTruncateString}
              className={styles.label}
              text={label}
              maxLines={labelTruncate}
            />
          ) : (
            <span className={styles.label}>{label}</span>
          )}

          {labelTooltip &&
            (typeof labelTooltip === 'string' ? (
              <QuestionTooltip
                data-test-id={TEST_IDS.mobileInfoRowLabelTooltipQuestionTooltip}
                tip={labelTooltip}
                placement={PLACEMENT.Top}
                trigger={TRIGGER.Hover}
                tabIndex={-1}
              />
            ) : (
              <QuestionTooltip data-test-id={TEST_IDS.mobileInfoRowQuestionTooltip} {...labelTooltip} />
            ))}
        </div>

        <div className={styles.contentLayout}>
          <SkeletonContextProvider loading={loading}>
            <WithSkeleton
              skeleton={<SkeletonText data-test-id={TEST_IDS.mobileInfoRowSkeletonText} width='100%' lines={1} />}
            >
              <div className={styles.content}>{content}</div>
            </WithSkeleton>
          </SkeletonContextProvider>

          {rowActions && (
            <div className={cn(actionsThemeClassName, styles.rowActions)}>
              {renderRowActionButton(rowActions.first, loading)}
              {rowActions.second && renderRowActionButton(rowActions.second, loading)}
            </div>
          )}
        </div>
      </div>

      {bottomDivider && position !== POSITION.Last && (
        <Divider
          data-test-id={TEST_IDS.mobileInfoRowDivider}
          className={cn(sharedStyles.divider, sharedStyles.dividerBottom)}
          variant={DIVIDER_VARIANT.Regular}
        />
      )}
    </div>
  );
}
