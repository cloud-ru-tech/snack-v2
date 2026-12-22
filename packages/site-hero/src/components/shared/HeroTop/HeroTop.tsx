import cn from 'classnames';
import { ReactNode } from 'react';

import styles from './styles.module.scss';

type HeroTopProps = {
  breadcrumbs?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function HeroTop({ breadcrumbs, children, className }: HeroTopProps) {
  return (
    <div className={cn(styles.top, className)}>
      {breadcrumbs && <div className={styles.crumbs}>{breadcrumbs}</div>}
      {children && <div className={styles.pageActions}>{children}</div>}
    </div>
  );
}
