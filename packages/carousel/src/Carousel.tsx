import { LayoutPresets, mergePresets, useLayoutDefaults } from '@ds/adaptive';
import { PaginationSlider } from '@ds/pagination';
import { extractSupportProps, useLayoutEffect, useUncontrolledProp, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactElement, useCallback, useEffect, useMemo, useRef } from 'react';

import { CONTROLS_VISIBILITY, TEST_IDS } from './constants';
import { Control, ItemProvider } from './helperComponents';
import styles from './styles.module.scss';
import { ControlsVisibility } from './types';

/** Пропы `Carousel`, дефолты которых меняет адаптив (preset-класс). */
type CarouselLayoutDefaults = Pick<CarouselProps, 'arrows'>;

export type CarouselProps = WithSupportProps<{
  /**
   * CSS - класснейм
   */
  className?: string;
  /**
   * Массив айтемов
   */
  children: ReactElement[];
  /**
   * Кол-во отображаемых единовременно айтемов
   * @default 1
   */
  showItems?: number;
  /**
   * Сдвиг айтемов при смене 1 страницы
   * @default Math.trunc(show)
   */
  scrollBy?: number;
  /**
   * Время переключения 1 страницы (в s)
   * @default 0.4
   */
  transition?: number;
  /**
   * Переключение страниц свайпом
   * @default true
   */
  swipe?: boolean;
  /**
   * Автоматическое переключение слайдов в секундах
   */
  autoSwipe?: number;
  /**
   * Минимальная длина в px для активации свайпа
   * @default 48
   */
  swipeActivateLength?: number;
  /**
   * Использовать стрелки для переключения страниц.
   * На mobile по умолчанию скрыты (`CAROUSEL_LAYOUT_PRESETS`), вернуть — через `layoutPresets`.
   * @default true
   */
  arrows?: boolean;
  /**
   * Использовать пагинацию для переключения страниц
   * @default true
   */
  pagination?: boolean;
  /**
   * Расстояние между айтемами
   * @default var(--dimension-2m)
   */
  gap?: string;
  /**
   * Управление состоянием извне
   */
  state?: {
    page: number;
    onChange(page: number): void;
  };
  /**
   * Цикличная прокрутка
   * @default false
   */
  infiniteScroll?: boolean;
  /**
   * Управление видимостью стрелок: 'hover' — по ховеру, 'always' — всегда
   * @default 'hover'
   */
  controlsVisibility?: ControlsVisibility;
  /**
   * Override mobile-дефолтов адаптива для этого инстанса (deep-merge поверх `CAROUSEL_LAYOUT_PRESETS`).
   * Escape-hatch: обычно не нужен — DS-пресет применяется автоматически по `AdaptiveProvider`.
   */
  layoutPresets?: LayoutPresets<CarouselLayoutDefaults>;
}>;

/** DS-пресет адаптива `Carousel`: на mobile стрелки скрыты, страницы листаются свайпом и пагинацией. */
export const CAROUSEL_LAYOUT_PRESETS: LayoutPresets<CarouselLayoutDefaults> = {
  mobile: { arrows: false },
};

export function Carousel({
  children: items,
  showItems = 1,
  scrollBy: scrollByProp,
  transition = 0.4,
  swipe = true,
  arrows,
  pagination = true,
  className,
  gap,
  state,
  infiniteScroll = false,
  swipeActivateLength = 48,
  autoSwipe,
  controlsVisibility = CONTROLS_VISIBILITY.hover,
  layoutPresets,
  ...rest
}: CarouselProps) {
  // arrows участвует в пресете — дефолт держим в базе useLayoutDefaults, не в деструктуризации.
  const { arrows: resolvedArrows } = useLayoutDefaults<CarouselLayoutDefaults>(
    { arrows: true },
    mergePresets(CAROUSEL_LAYOUT_PRESETS, layoutPresets),
    { arrows },
  );
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const scrollBy = useMemo(() => scrollByProp ?? Math.trunc(showItems), [showItems, scrollByProp]);

  const total = useMemo(() => {
    if (items.length <= showItems) {
      return 1;
    }
    return 1 + Math.ceil((items.length - showItems) / scrollBy);
  }, [items.length, scrollBy, showItems]);

  const lastPage = total - 1;
  const controlledPage = state && Math.max(0, Math.min(state.page, lastPage));
  const [requestedPage, setPage] = useUncontrolledProp<number>(controlledPage, 0, newPage => {
    const result = typeof newPage === 'function' ? newPage(requestedPage) : newPage;
    state?.onChange(result);
  });

  const page = Math.min(requestedPage, lastPage);
  useLayoutEffect(() => {
    if (requestedPage > lastPage) {
      setPage(lastPage);
    }
  }, [lastPage, requestedPage, setPage]);

  const onLeftArrowClick = useCallback(() => {
    setPage((page: number) => (infiniteScroll ? (total + page - 1) % total : Math.max(0, page - 1)));
  }, [infiniteScroll, setPage, total]);

  const onRightArrowClick = useCallback(() => {
    setPage((page: number) => (infiniteScroll ? (page + 1) % total : Math.min(total - 1, page + 1)));
  }, [infiniteScroll, setPage, total]);

  const slideCallback = useCallback(
    (direction: number) => {
      if (direction < 0) {
        onRightArrowClick();
        return;
      }

      onLeftArrowClick();
    },
    [onLeftArrowClick, onRightArrowClick],
  );

  useEffect(() => {
    if (!autoSwipe || !infiniteScroll) {
      return;
    }

    timerRef.current = setTimeout(() => onRightArrowClick(), autoSwipe * 1000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [autoSwipe, infiniteScroll, onRightArrowClick]);

  return (
    <div
      className={cn(styles.carousel, className)}
      data-controls-visibility={controlsVisibility}
      {...extractSupportProps(rest)}
    >
      <div className={styles.carouselBase}>
        <ItemProvider
          showItems={showItems}
          scrollBy={scrollBy}
          swipe={swipe}
          transition={transition}
          slideCallback={slideCallback}
          page={page}
          gap={gap}
          swipeActivateLength={swipeActivateLength}
        >
          {items}
        </ItemProvider>

        {resolvedArrows && (
          <>
            {(infiniteScroll || page > 0) && (
              <Control
                onClick={onLeftArrowClick}
                direction='prev'
                data-test-id={TEST_IDS.arrowPrev}
                className={styles.control}
              />
            )}
            {(infiniteScroll || page + 1 < total) && (
              <Control
                onClick={onRightArrowClick}
                direction='next'
                data-test-id={TEST_IDS.arrowNext}
                className={styles.control}
              />
            )}
          </>
        )}
      </div>

      {pagination && (
        <div className={styles.pagination}>
          <PaginationSlider
            data-test-id={TEST_IDS.pagination}
            size='xs'
            page={page + 1}
            onChange={(page: number) => {
              setPage(page - 1);
            }}
            total={total}
          />
        </div>
      )}
    </div>
  );
}
