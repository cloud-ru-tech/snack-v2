import { TruncateString } from '@ds/truncate-string';
import { isString } from '@ds/utils';
import { ReactNode } from 'react';

import { TEST_IDS } from '../constants';

type TruncateIfStringProps = {
  children: ReactNode;
  maxLines?: number;
};

export function TruncateIfString({ children, maxLines }: TruncateIfStringProps): ReactNode {
  if (maxLines === undefined || !isString(children)) {
    return children;
  }

  return (
    <TruncateString
      data-test-id={TEST_IDS.truncateIfStringChildrenTruncateString}
      text={children}
      maxLines={maxLines}
      hideTooltip
    />
  );
}
