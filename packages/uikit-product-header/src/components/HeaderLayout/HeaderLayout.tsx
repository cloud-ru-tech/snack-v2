import { Divider } from '@ds/divider';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode } from 'react';

import { TEST_IDS } from '../../constants';
import { useMobileLayout } from '../../hooks/useMobileLayout';
import styles from './styles.module.scss';

export type HeaderLayoutProps = WithSupportProps<{
  /** CSS-класс корневого элемента. */
  className?: string;
  /** Слот главного меню (слева, после логотипа). */
  menu?: ReactNode;
  /** Слот логотипа (крайний левый). */
  logo?: ReactNode;
  /** Слот селектора (например, выбор облака/организации), после меню. */
  select?: ReactNode;
  /** Слот поиска. */
  search?: ReactNode;
  /** Слот хлебных крошек. На mobile переносится под основную строку хедера. */
  breadcrumbs?: ReactNode;
  /** Слот тулбара — правая часть хедера. */
  toolbar?: ReactNode;
}>;

export function HeaderLayout({
  menu,
  logo,
  select,
  search,
  breadcrumbs,
  toolbar,
  className,
  ...rest
}: HeaderLayoutProps) {
  const isMobile = useMobileLayout();
  return (
    <header
      className={cn(styles.header, className)}
      data-mobile={isMobile || undefined}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.headerLayout.root}
    >
      <div className={styles.top}>
        <div className={styles.left}>
          {logo && <>{logo}</>}

          {menu && (
            <>
              <Divider data-test-id={TEST_IDS.menuLeadingDivider} orientation='vertical' />
              {menu}
              {isMobile && !search && <Divider data-test-id={TEST_IDS.menuTrailingDivider} orientation='vertical' />}
            </>
          )}

          {!isMobile && select && (
            <>
              <Divider data-test-id={TEST_IDS.selectDivider} orientation='vertical' />
              {select}
            </>
          )}

          {search && (
            <>
              <Divider data-test-id={TEST_IDS.searchLeadingDivider} orientation='vertical' />
              {search}
              {isMobile && <Divider data-test-id={TEST_IDS.searchTrailingDivider} orientation='vertical' />}
            </>
          )}

          {!isMobile && breadcrumbs && (
            <>
              <Divider data-test-id={TEST_IDS.breadcrumbsLeadingDivider} orientation='vertical' />
              <div className={styles.breadcrumbs}>{breadcrumbs}</div>
            </>
          )}
        </div>

        <div className={styles.right}>{toolbar}</div>
      </div>
      <Divider data-test-id={TEST_IDS.headerDivider} orientation='horizontal' />

      {isMobile && breadcrumbs && (
        <>
          <div className={styles.breadcrumbs}>{breadcrumbs}</div>
          <Divider data-test-id={TEST_IDS.breadcrumbsBottomDivider} orientation='horizontal' />
        </>
      )}
    </header>
  );
}
