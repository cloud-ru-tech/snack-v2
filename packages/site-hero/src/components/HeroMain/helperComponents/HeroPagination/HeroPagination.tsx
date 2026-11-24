import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';

import { siteHeroLocale } from '../../../../locale';
import { TEST_IDS } from '../../constants';
import styles from './styles.module.scss';

export type HeroPaginationProps = {
  /** Количество страниц промокарусели. Каждой странице соответствует один сегмент. */
  total: number;
  /** Индекс активной страницы, начиная с нуля. */
  page: number;
  /** Время заполнения активного сегмента в секундах. При 0 сегмент сразу заполнен, автопереход отключён. */
  duration: number;
  /** Приостанавливает заполнение сегмента. После снятия паузы оно продолжается с того же места. */
  paused: boolean;
  /** Счётчик перезапусков. Изменение значения запускает отсчёт заново даже при выборе той же страницы. */
  cycle: number;
  /** Вызывается при нажатии на сегмент и получает индекс выбранной страницы, начиная с нуля. */
  onChange(page: number): void;
  /** Вызывается, когда активный сегмент полностью заполнился и пора перейти на следующую страницу. */
  onAdvance(): void;
};

export function HeroPagination(props: HeroPaginationProps) {
  const { total, page, duration, paused, cycle, onChange, onAdvance } = props;

  const { layoutType } = useAdaptiveLayout();
  const { t } = siteHeroLocale.useTranslations();

  const size = layoutType === LAYOUT_TYPE.Mobile || layoutType === LAYOUT_TYPE.Tablet ? 's' : 'l';

  return (
    <div
      className={styles.pagination}
      data-size={size}
      role='group'
      aria-label={t('pagination')}
      data-test-id={TEST_IDS.pagination}
    >
      {Array.from({ length: total }, (_, index) => (
        <button
          key={index}
          type='button'
          className={styles.item}
          data-size={size}
          data-active={page === index || undefined}
          aria-pressed={page === index}
          aria-label={`${t('page')} ${index + 1} / ${total}`}
          onClick={() => onChange(index)}
        >
          <span className={styles.track} aria-hidden>
            {page === index && (
              <span
                key={`${cycle}-${duration}`}
                className={styles.fill}
                data-animated={duration > 0 || undefined}
                data-paused={paused || undefined}
                style={duration > 0 ? { animationDuration: `${duration}s` } : undefined}
                onAnimationEnd={onAdvance}
              />
            )}
          </span>
        </button>
      ))}
    </div>
  );
}
