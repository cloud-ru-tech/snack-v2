import { Breadcrumbs } from '@ds/breadcrumbs';
import { useMemo } from 'react';

import { TEST_IDS } from '../../../../constants';
import type { HeroProps } from '../../Hero';
import styles from '../../styles.module.scss';
import { isAllowedHref } from '../../utils';
import { Action } from '../Action';
import { HeroHeading, HeroHeadingProps } from '../HeroHeading';

type HeroBodyProps = HeroHeadingProps &
  Pick<HeroProps, 'breadcrumbs' | 'tags' | 'primaryAction' | 'secondaryAction'> & {
    centered: boolean;
  };

export function HeroBody({ breadcrumbs, tags, primaryAction, secondaryAction, centered, ...heading }: HeroBodyProps) {
  const items = useMemo(
    () =>
      breadcrumbs?.map(item =>
        item.href && !isAllowedHref(item.href) ? { ...item, href: undefined, onClick: undefined } : item,
      ),
    [breadcrumbs],
  );

  return (
    <div className={styles.body}>
      {items && items.length > 0 && (
        <div className={styles.breadcrumbs}>
          <Breadcrumbs
            className={styles.crumbChain}
            items={items}
            size='xs'
            inactiveLastItem
            data-test-id={TEST_IDS.breadcrumbs}
          />
        </div>
      )}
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
