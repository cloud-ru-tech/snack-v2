import { useAdaptiveLayout } from '@ds/adaptive';
import { RICH_TEXT_TAG, RichText } from '@ds/site-rich-text';

import { TEST_IDS } from '../../constants';
import { BannerAppearance, BannerType } from '../../types';
import styles from './styles.module.scss';

export type BannerTitleProps = {
  /** Тип баннера. */
  type: BannerType;
  /** Оформление баннера: цвет описания. */
  appearance: BannerAppearance;
  /** Заголовок. */
  title: string;
  /** Описание. */
  description?: string;
};

export function BannerTitle({ type, appearance, title, description }: BannerTitleProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <div className={styles.textWrapper} data-type={type} data-appearance={appearance} data-layout-type={layoutType}>
      <RichText tag={RICH_TEXT_TAG.H2} className={styles.title} content={title} data-test-id={TEST_IDS.title} />
      {description && (
        <RichText className={styles.description} content={description} data-test-id={TEST_IDS.description} />
      )}
    </div>
  );
}
