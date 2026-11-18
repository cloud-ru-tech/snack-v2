import { Tooltip } from '@ds/tooltip';
import { WithSupportProps } from '@ds/utils';
import { ReactElement } from 'react';

import { AiPagerAction } from '../../types';
import styles from './styles.module.scss';

type PagerButtonProps = WithSupportProps<
  AiPagerAction & { icon: ReactElement; tooltipTestId: string; 'aria-label': string }
>;

export function PagerButton({ icon, disabled = false, tooltip, tooltipTestId, onClick, ...rest }: PagerButtonProps) {
  const button = (
    <button
      {...rest}
      type='button'
      className={styles.root}
      disabled={disabled}
      data-disabled={disabled || undefined}
      onClick={onClick}
    >
      {!disabled && <span className={styles.stateLayer} data-state='emptyNeutralOnBackground' aria-hidden />}
      <span className={styles.elementWrapper} aria-hidden>
        {icon}
      </span>
    </button>
  );

  if (tooltip === undefined || tooltip === null || tooltip === false || tooltip === '') {
    return button;
  }

  return (
    <Tooltip tip={tooltip} data-test-id={tooltipTestId} triggerClassName={styles.tooltipTrigger} offset={4}>
      {button}
    </Tooltip>
  );
}
