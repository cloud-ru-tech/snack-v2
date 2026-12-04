import { TruncateString } from '@ds/truncate-string';
import { isString } from '@ds/utils';
import { ReactNode } from 'react';

type TruncateIfStringProps = {
  children: ReactNode;
  maxLines?: number;
};

export function TruncateIfString({ children, maxLines }: TruncateIfStringProps): ReactNode {
  if (maxLines === undefined || !isString(children)) {
    return children;
  }

  return <TruncateString text={children} maxLines={maxLines} hideTooltip />;
}
