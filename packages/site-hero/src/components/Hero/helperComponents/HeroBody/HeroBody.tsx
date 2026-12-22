import { ReactNode } from 'react';

import { TEST_IDS } from '../../../../constants';
import type { HeroProps } from '../../Hero';
import styles from '../../styles.module.scss';
import { Action } from '../Action';
import { HeroHeading, HeroHeadingProps } from '../HeroHeading';

type HeroBodyProps = HeroHeadingProps &
  Pick<HeroProps, 'tags' | 'primaryAction' | 'secondaryAction'> & {
    breadcrumbs?: ReactNode;
    centered: boolean;
  };

export function HeroBody({ breadcrumbs, tags, primaryAction, secondaryAction, centered, ...heading }: HeroBodyProps) {
  return (
    <div className={styles.body}>
      {breadcrumbs && <div className={styles.breadcrumbs}>{breadcrumbs}</div>}
      <div className={styles.intro}>
        {tags != null && typeof tags !== 'boolean' && (
          <div className={styles.tags} data-test-id={TEST_IDS.tags}>
            {tags}
          </div>
        )}
        <HeroHeading {...heading} />
      </div>
      {(primaryAction || secondaryAction) && (
        <div className={styles.actions}>
          {primaryAction && (
            <Action action={primaryAction} appearance='primary' view='filled' testId={TEST_IDS.primaryAction} />
          )}
          {secondaryAction && (
            <Action
              action={secondaryAction}
              appearance='neutral'
              view={centered ? 'filled' : 'tonal'}
              testId={TEST_IDS.secondaryAction}
            />
          )}
        </div>
      )}
    </div>
  );
}
