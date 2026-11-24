import { SwipeCallback, useLayoutEffect, useSwipeable } from '@ds/utils';
import { CSSProperties, MouseEvent, MutableRefObject, useRef, useState } from 'react';

import { TEST_IDS } from '../../constants';
import { HeroPromo } from '../../types';
import { HeroPromoCard } from '../HeroPromoCard';
import { animatePageChange, animateSlide, getPageDirection, PageChange, PageDirection } from './animations';
import styles from './styles.module.scss';

type HeroPromoPagesProps = {
  promos: HeroPromo[];
  page: number;
  perPage: number;
  total: number;
  swipe: boolean;
  reducedMotion: boolean;
  playing: boolean;
  navigation: MutableRefObject<PageChange | undefined>;
  onStep(direction: PageDirection): void;
};

export function HeroPromoPages(props: HeroPromoPagesProps) {
  const { promos, page, perPage, total, swipe, reducedMotion, playing, navigation, onStep } = props;

  const viewport = useRef<HTMLDivElement>(null);
  const previous = useRef({ page, perPage });
  const releaseOffset = useRef(0);
  const suppressClick = useRef(false);
  const animations = useRef<Animation[]>([]);
  const [drag, setDrag] = useState(0);

  const previewDirection = drag < 0 ? 'next' : 'previous';
  const adjacent = (page + (drag < 0 ? 1 : -1) + total) % total;

  useLayoutEffect(() => {
    const last = previous.current;
    previous.current = { page, perPage };
    const from = viewport.current?.children[last.page];
    const to = viewport.current?.children[page];

    if (from && to && last.page !== page && perPage === last.perPage) {
      const request = navigation.current;
      const direction =
        request?.from === last.page && request.to === page
          ? request.direction
          : getPageDirection(last.page, page, total);

      animations.current = animatePageChange(from, to, direction, swipe, reducedMotion, releaseOffset.current);
    }

    navigation.current = undefined;
    releaseOffset.current = 0;

    return () => animations.current.forEach(animation => animation.cancel());
  }, [navigation, page, perPage, reducedMotion, swipe, total]);

  const handleSwiping: SwipeCallback = ({ deltaX }) => {
    suppressClick.current = true;
    if (!reducedMotion) {
      setDrag(deltaX);
    }
  };

  const handleSwiped: SwipeCallback = ({ deltaX, absX, dir }) => {
    const direction = dir === 'Left' ? 1 : -1;
    if (absX >= 48) {
      releaseOffset.current = reducedMotion ? 0 : deltaX;
      onStep(direction);
    } else if (!reducedMotion && viewport.current) {
      const pages = viewport.current.children;
      const neighbor = (page + direction + total) % total;
      animations.current = animateSlide(pages[page], pages[neighbor], direction, deltaX, false);
    }

    setDrag(0);
  };

  const { ref, ...swipeHandlers } = useSwipeable({
    enabled: swipe && total > 1,
    availableDirections: ['Left', 'Right'],
    trackMouse: true,
    onSwipeStart: () => animations.current.forEach(animation => animation.cancel()),
    onSwiping: handleSwiping,
    onSwiped: handleSwiped,
  });

  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (suppressClick.current && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  return (
    <div
      {...swipeHandlers}
      ref={ref}
      className={styles.viewport}
      data-swipe={swipe || undefined}
      data-test-id={TEST_IDS.slides}
      aria-live={playing ? 'off' : 'polite'}
      onDragStart={event => event.preventDefault()}
      onPointerDownCapture={() => {
        suppressClick.current = false;
      }}
      onTouchCancel={() => setDrag(0)}
      onClickCapture={handleClickCapture}
    >
      <div
        ref={viewport}
        className={styles.pages}
        data-single={perPage === 1 || undefined}
        style={drag ? ({ '--drag': `${drag}px` } as CSSProperties) : undefined}
      >
        {Array.from({ length: total }, (_, index) => {
          const hidden = page !== index;
          const inactive = hidden ? { inert: '' } : undefined;
          const preview = index === adjacent && drag !== 0;

          return (
            <div
              key={index}
              className={styles.page}
              data-preview={preview ? previewDirection : undefined}
              aria-hidden={hidden || undefined}
              {...inactive}
              data-test-id={TEST_IDS.page}
            >
              {promos.slice(index * perPage, (index + 1) * perPage).map(promo => (
                <HeroPromoCard key={promo.id} {...promo} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
