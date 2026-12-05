import { useAdaptiveLayout } from '@ds/adaptive';
import { SiteImage } from '@ds/site-media';
import { extractSupportProps } from '@ds/utils';

import { LEADING_TEST_IDS as TEST_IDS } from '../../constants';
import type { CardLeadingItem } from '../../types';
import styles from './styles.module.scss';

export type CardLeadingProps = CardLeadingItem & {
  titleTag: 'h3' | 'h4' | 'h5' | 'h6';
};

export function CardLeading({ value, label, description, image, titleTag: TitleTag, ...rest }: CardLeadingProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <div
      role='listitem'
      className={styles.card}
      data-layout-type={layoutType}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.card}
    >
      <div className={styles.media}>
        <SiteImage
          className={styles.image}
          data-layout-type={layoutType}
          src={image}
          alt=''
          draggable={false}
          data-test-id={TEST_IDS.image}
        />
      </div>
      <div className={styles.text}>
        <TitleTag className={styles.title} data-layout-type={layoutType} data-test-id={TEST_IDS.cardTitle}>
          {[value, label].filter(Boolean).join(' ')}
        </TitleTag>
        <p className={styles.description} data-test-id={TEST_IDS.cardDescription}>
          {description}
        </p>
      </div>
    </div>
  );
}
