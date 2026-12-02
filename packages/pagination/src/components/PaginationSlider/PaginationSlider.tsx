import { extractSupportProps, WithSupportProps } from '@ds/utils';

import { getSliderItemTestId, PAGINATION_SLIDER_SIZE } from '../../constants';
import { paginationLocale } from '../../locale';
import { PaginationSliderSize } from '../../types';
import { getRange } from '../../utils';
import { PaginationSliderItem } from '../PaginationSliderItem';
import styles from './styles.module.scss';

export type PaginationSliderProps = WithSupportProps<{
  /** Общее количество страниц */
  total: number;
  /** Текущая страница */
  page: number;
  /** Колбек смены значения */
  onChange(page: number): void;
  /** CSS класснейм */
  className?: string;
  /** Размер
   * @default 's'
   */
  size?: PaginationSliderSize;
}>;

const FIRST_PAGE = 1;

export function PaginationSlider({
  total,
  page,
  onChange,
  className,
  size = PAGINATION_SLIDER_SIZE.Xs,
  ...rest
}: PaginationSliderProps) {
  const { t } = paginationLocale.useTranslations();

  return (
    <nav className={className} aria-label={t('slider.navigation')} {...extractSupportProps(rest)}>
      <ul className={styles.paginationSlider} data-size={size}>
        {getRange(FIRST_PAGE, total).map(value => (
          <li key={value}>
            <PaginationSliderItem
              aria-label={t('slider.page', { page: value })}
              activated={value === page}
              onClick={() => onChange(value)}
              size={size}
              data-test-id={getSliderItemTestId(value)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
