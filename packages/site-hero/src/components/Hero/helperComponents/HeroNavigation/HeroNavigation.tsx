import { NavBar } from '@ds/site-navbar';
import { Children } from 'react';

import { TEST_IDS } from '../../../../constants';
import type { HeroProps } from '../../Hero';
import styles from '../../styles.module.scss';

type HeroNavigationProps = Pick<HeroProps, 'navBar'>;

export function HeroNavigation({ navBar }: HeroNavigationProps) {
  const configured = navBar !== null && typeof navBar === 'object' && 'items' in navBar;
  const content = configured ? navBar.items.length > 0 && <NavBar {...navBar} /> : navBar;

  const children = Children.toArray(content);
  if (!children.length) return null;

  return (
    <div className={styles.navBar} data-configured={configured || undefined} data-test-id={TEST_IDS.navBar}>
      {children}
    </div>
  );
}
