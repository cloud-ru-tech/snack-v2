import { useAdaptiveLayout } from '@ds/adaptive';
import { Card } from '@ds/card';
import { isIconDecorative, renderIcon } from '@ds/site-utils';

import { PERSONAL_MANAGER_TEST_IDS } from '../../../../constants';
import type { SectionPersonalManagerItem } from '../../types';
import { ICON_SIZE } from './constants';
import styles from './styles.module.scss';

export function PersonalManagerBenefit({ id, content, icon }: SectionPersonalManagerItem) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <Card
      radius='s'
      interactive={false}
      className={styles.card}
      data-layout-type={layoutType}
      data-test-id={`${PERSONAL_MANAGER_TEST_IDS.item}-${id}`}
    >
      <div className={styles.body} data-layout-type={layoutType}>
        {icon && (
          <span className={styles.icon} aria-hidden={isIconDecorative(icon) || undefined}>
            {renderIcon(icon, ICON_SIZE, { resizeElement: true })}
          </span>
        )}
        <p className={styles.text} data-layout-type={layoutType}>
          {content}
        </p>
      </div>
    </Card>
  );
}
