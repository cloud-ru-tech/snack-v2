import { Typography } from '@ds/typography';
import { PropsWithChildren } from 'react';

import { SIZE } from '../../constants';
import { TEST_IDS } from '../../constants/testIds';
import { Size } from '../../types';

export type CrumbsTypographyProps = PropsWithChildren<{
  size: Size;
  className?: string;
}>;

export function CrumbsTypography({ size, children, className }: CrumbsTypographyProps) {
  return (
    <Typography
      data-test-id={TEST_IDS.crumbsTypography}
      className={className}
      size={size === SIZE.S ? 'm' : 's'}
      as='div'
      variant='body'
      weight='regular'
    >
      {children}
    </Typography>
  );
}
