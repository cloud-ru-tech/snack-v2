import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { CarouselProps } from '@ds/carousel';
import { useLayoutEffect, useUncontrolledProp } from '@ds/utils';
import { FocusEvent, useRef, useState } from 'react';

import { siteHeroLocale } from '../../../../locale';
import { CONTAINER, PROMOS_PER_PAGE, TEST_IDS } from '../../constants';
import { useHeroAutoplay } from '../../hooks/useHeroAutoplay';
import { HeroPromo } from '../../types';
import { HeroPagination } from '../HeroPagination';
import { getPageDirection, HeroPromoPages, PageChange, PageDirection } from '../HeroPromoPages';
import { HeroSliderArrow } from '../HeroSliderArrow';
import styles from './styles.module.scss';

export type HeroPromoCarouselProps = {
  /** Промокарточки для показа. */
  promos: HeroPromo[];
  /** Состояние карусели для управления извне. */
  state?: CarouselProps['state'];
  /** Интервал автоматического перелистывания в секундах. */
  autoSwipe: number;
  /** Ширина контейнера. На desktop при `old` видна одна карточка. */
  container: typeof CONTAINER.New | typeof CONTAINER.Old;
};

export function HeroPromoCarousel(props: HeroPromoCarouselProps) {
  const { promos, state, autoSwipe, container } = props;

  const { layoutType } = useAdaptiveLayout();
  const { t } = siteHeroLocale.useTranslations();

  const rootRef = useRef<HTMLDivElement>(null);
  const navigation = useRef<PageChange>();
  const perPage = layoutType === LAYOUT_TYPE.Desktop && container === CONTAINER.Old ? 1 : PROMOS_PER_PAGE[layoutType];

  const [previousPerPage, setPreviousPerPage] = useState(perPage);
  const [currentPage, setPage] = useUncontrolledProp(state?.page, 0, state?.onChange);
  const [focusedPromo, setFocusedPromo] = useState<string>();

  const total = Math.ceil(promos.length / perPage);
  const focusedIndex = promos.findIndex(promo => promo.id === focusedPromo);
  const regrouping = previousPerPage !== perPage;
  const requestedPage = regrouping && focusedIndex >= 0 ? Math.floor(focusedIndex / perPage) : currentPage;
  const page = Math.max(0, Math.min(requestedPage, total - 1));
  const hasControls = total > 1;
  const desktop = layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.DesktopSmall;

  const { autoplayProps, isPlaying, reducedMotion, resetAutoplay } = useHeroAutoplay({ autoSwipe, total, rootRef });

  useLayoutEffect(() => {
    if (regrouping) {
      setPreviousPerPage(perPage);

      if (focusedIndex >= 0) {
        const id = CSS.escape(promos[focusedIndex].id);
        rootRef.current?.querySelector<HTMLElement>(`[data-promo-id="${id}"]`)?.focus({ preventScroll: true });
      }
    }

    if (currentPage !== page) {
      setPage(page);
    }
  }, [currentPage, focusedIndex, page, perPage, promos, regrouping, setPage]);

  function select(next: number, direction = getPageDirection(page, next, total)) {
    navigation.current = { from: page, to: next, direction };
    setPage(next);
  }

  function selectPage(next: number) {
    resetAutoplay();
    select(next);
  }

  function step(direction: PageDirection) {
    resetAutoplay();
    select((page + direction + total) % total, direction);
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setFocusedPromo(undefined);
    }
  }

  return (
    <div
      ref={rootRef}
      className={styles.root}
      role='region'
      aria-roledescription='carousel'
      aria-label={t('carousel')}
      data-test-id={TEST_IDS.carousel}
      onFocusCapture={event => setFocusedPromo(event.target.dataset.promoId)}
      onBlurCapture={handleBlur}
    >
      <div className={styles.rail}>
        {hasControls && desktop && <HeroSliderArrow direction='previous' onClick={() => step(-1)} />}
        <HeroPromoPages
          promos={promos}
          page={page}
          perPage={perPage}
          total={total}
          swipe={!desktop}
          reducedMotion={reducedMotion}
          playing={isPlaying}
          navigation={navigation}
          onStep={step}
        />
        {hasControls && desktop && <HeroSliderArrow direction='next' onClick={() => step(1)} />}
      </div>
      {hasControls && (
        <HeroPagination
          {...autoplayProps}
          total={total}
          page={page}
          onChange={selectPage}
          onAdvance={() => select((page + 1) % total, 1)}
        />
      )}
    </div>
  );
}
