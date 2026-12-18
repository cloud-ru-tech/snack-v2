import { Tooltip } from '@ds/tooltip';
import { ReactElement } from 'react';

import { TEST_IDS } from '../constants';
import styles from './styles.module.scss';

type CopyTooltipProps = {
  value: string;
  children: ReactElement;
};

export function CopyTooltip({ value, children }: CopyTooltipProps) {
  if (!value) return children;

  return (
    <Tooltip data-test-id={TEST_IDS.copyTooltip} disableSpanWrapper tip={<div className={styles.value}>{value}</div>}>
      {children}
    </Tooltip>
  );
}
