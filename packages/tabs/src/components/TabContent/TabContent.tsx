import { extractSupportProps, WithSupportProps } from '@ds/utils';
import { PropsWithChildren } from 'react';

import { useTabsContext } from '../../context';
import { getTabContentId } from '../../utils';

export type TabContentProps = WithSupportProps<
  PropsWithChildren<{
    /** Значение таба */
    value: string;
    className?: string;
  }>
>;

export function TabContent({ children, value, className, ...rest }: TabContentProps) {
  const { selectedTab } = useTabsContext();

  if (value !== selectedTab) {
    return null;
  }

  return (
    <div
      className={className}
      role='tabpanel'
      id={getTabContentId(value)}
      aria-labelledby={value}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? `tabs__tab-content-${value}`}
    >
      {children}
    </div>
  );
}
