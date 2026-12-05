import { APPEARANCE, IconPredefined, SIZE } from '@ds/icon-predefined';
import { TruncateString } from '@ds/truncate-string';
import { SIZE as TYPOGRAPHY_SIZE, Typography, VARIANT } from '@ds/typography';
import cn from 'classnames';
import { ReactNode } from 'react';

import { TEST_IDS } from '../../../../constants';
import { Icon } from '../../types';
import styles from './styles.module.scss';

export type SidebarTitleProps = {
  title: string;
  icon: Icon;
  className?: string;
  afterContent?: ReactNode;
};

export function SidebarTitle({ title, className, icon, afterContent }: SidebarTitleProps) {
  return (
    <div className={cn(className, styles.wrapper)}>
      <div className={styles.icon}>
        {/* Иконка сайдбара 24px (Figma density/size/icon/s, node 3334:70387 → itemPinTop). У @ds/icon-predefined
            нет ключа 's'; SIZE.M squared даёт ровно 24px-глиф — визуальный паритет с легаси size='s'. */}
        <IconPredefined
          data-test-id={TEST_IDS.sidebarTitleIconPredefined}
          appearance={APPEARANCE.Neutral}
          size={SIZE.M}
          shape='squared'
          icon={icon}
        />
      </div>
      <div className={styles.title}>
        <Typography data-test-id={TEST_IDS.sidebarTitleTypography} variant={VARIANT.label} size={TYPOGRAPHY_SIZE.l}>
          <TruncateString data-test-id={TEST_IDS.sidebarTitleTruncateString} text={title} />
        </Typography>
      </div>
      {afterContent}
    </div>
  );
}
