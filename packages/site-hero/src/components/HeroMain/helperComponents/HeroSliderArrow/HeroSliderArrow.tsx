import { Button } from '@ds/button';
import { ChevronLeftSVG, ChevronRightSVG } from '@ds/icons/interface/system';

import { siteHeroLocale } from '../../../../locale';
import { TEST_IDS } from '../../constants';
import styles from './styles.module.scss';

const ICON_BY_DIRECTION = { previous: ChevronLeftSVG, next: ChevronRightSVG };

export type HeroSliderArrowProps = {
  /** Направление перелистывания. */
  direction: 'previous' | 'next';
  /** Обработчик перелистывания. */
  onClick(): void;
};

export function HeroSliderArrow(props: HeroSliderArrowProps) {
  const { direction, onClick } = props;

  const { t } = siteHeroLocale.useTranslations();

  const Icon = ICON_BY_DIRECTION[direction];

  return (
    <Button
      type='button'
      view='function'
      appearance='neutral'
      size='s'
      minWidth={false}
      className={styles.arrow}
      data-direction={direction}
      icon={<Icon className={styles.icon} size={24} />}
      onClick={onClick}
      aria-label={t(direction)}
      data-test-id={TEST_IDS[direction]}
    />
  );
}
