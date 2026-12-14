import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { QuestionSVG } from '@ds/icons/interface/system';
import { QuestionTooltipProps, Tooltip } from '@ds/tooltip';
import { MouseEvent, useId, useState } from 'react';

import { TEST_IDS } from '../../../../constants';
import styles from './styles.module.scss';

export type SummaryTooltipProps = {
  tip: QuestionTooltipProps['tip'];
  label: string;
  dataTestId?: string;
};

export function SummaryTooltip({ tip, label, dataTestId }: SummaryTooltipProps) {
  const { layoutType } = useAdaptiveLayout();
  const tipId = useId();
  const [open, setOpen] = useState(false);
  const hasTextTip = typeof tip === 'string' || typeof tip === 'number';

  function handleStopPropagation(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
  }

  return (
    <Tooltip
      data-test-id={TEST_IDS.summaryTooltipTooltip}
      tip={tip}
      tipId={tipId}
      open={open}
      onOpenChange={setOpen}
      placement='top'
      trigger={layoutType === LAYOUT_TYPE.Mobile ? 'click' : 'hoverAndFocus'}
      triggerClassName={styles.tooltip}
      disableSpanWrapper
    >
      <button
        type='button'
        className={styles.tooltip}
        aria-label={label}
        aria-describedby={hasTextTip || open ? tipId : undefined}
        data-test-id={dataTestId}
        onClick={handleStopPropagation}
      >
        <QuestionSVG size={16} aria-hidden />
      </button>
    </Tooltip>
  );
}
