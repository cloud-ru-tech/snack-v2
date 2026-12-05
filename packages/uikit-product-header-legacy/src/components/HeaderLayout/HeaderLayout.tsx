import { Divider } from '@ds/divider';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode } from 'react';

import { TEST_IDS } from '../../constants/testIds';
import styles from './styles.module.scss';

export type HeaderLayoutProps = WithSupportProps<{
  /** CSS-класс корневого элемента. */
  className?: string;
  /** Главное меню. */
  menu?: ReactNode;
  /** Логотип платформы. */
  logo?: ReactNode;
  /** Селектор проекта. */
  select?: ReactNode;
  /** Хлебные крошки. */
  breadcrumbs?: ReactNode;
  /** Панель действий в правой части. */
  toolbar?: ReactNode;
  /** Переносит хлебные крошки под основную строку и скрывает селектор. */
  isMobile?: boolean;
}>;

export function HeaderLayout({
  menu,
  logo,
  select,
  breadcrumbs,
  toolbar,
  className,
  isMobile = false,
  ...rest
}: HeaderLayoutProps) {
  return (
    <header className={cn(styles.header, className)} data-mobile={isMobile || undefined} {...extractSupportProps(rest)}>
      <div className={styles.top}>
        <div className={styles.left}>
          {menu}
          {logo}

          {!isMobile && select && (
            <>
              <Divider data-test-id={TEST_IDS.selectDivider} orientation='vertical' />
              {select}
            </>
          )}

          {!isMobile && breadcrumbs && (
            <>
              <Divider data-test-id={TEST_IDS.breadcrumbsLeadingDivider} orientation='vertical' />
              {breadcrumbs}
            </>
          )}
        </div>

        <div className={styles.right}>{toolbar}</div>
      </div>

      <Divider data-test-id={TEST_IDS.headerDivider} orientation='horizontal' />

      {isMobile && Boolean(breadcrumbs) && (
        <>
          <div className={styles.bottom}>{breadcrumbs}</div>
          <Divider data-test-id={TEST_IDS.breadcrumbsBottomDivider} orientation='horizontal' />
        </>
      )}
    </header>
  );
}
