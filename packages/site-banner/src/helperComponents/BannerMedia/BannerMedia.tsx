import { useAdaptiveLayout } from '@ds/adaptive';
import { SiteImage } from '@ds/site-media';

import { TEST_IDS } from '../../constants';
import { BannerType } from '../../types';
import styles from './styles.module.scss';

export type BannerMediaProps = {
  /** Тип баннера: размер блока медиа. */
  type: BannerType;
  /** Ссылка на изображение. */
  src: string;
};

export function BannerMedia({ type, src }: BannerMediaProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <div className={styles.media} data-type={type} data-layout-type={layoutType} data-test-id={TEST_IDS.media}>
      <SiteImage className={styles.image} src={src} alt='' data-test-id={TEST_IDS.image} />
    </div>
  );
}
