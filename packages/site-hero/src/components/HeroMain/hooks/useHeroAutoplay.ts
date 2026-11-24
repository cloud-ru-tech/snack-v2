import { useMatchMediaGeneric } from '@ds/adaptive';
import { useLayoutEffect } from '@ds/utils';
import { RefObject, useReducer, useState } from 'react';

const MOTION_QUERY = {
  queryValues: { allowsMotion: '(prefers-reduced-motion: no-preference)' },
  initialValues: { allowsMotion: false },
};

type HeroAutoplayOptions = {
  rootRef: RefObject<HTMLElement>;
  autoSwipe: number;
  total: number;
};

export function useHeroAutoplay({ rootRef, autoSwipe, total }: HeroAutoplayOptions) {
  const { allowsMotion } = useMatchMediaGeneric(MOTION_QUERY);
  const duration = allowsMotion && total > 1 && Number.isFinite(autoSwipe) && autoSwipe > 0 ? autoSwipe : 0;
  const [paused, setPaused] = useState(true);
  const [cycle, resetAutoplay] = useReducer((previous: number) => previous + 1, 0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !duration) {
      return;
    }

    const controller = new AbortController();
    const options = { signal: controller.signal };
    const pointers = new Set<number>();
    let hovered = window.matchMedia('(any-hover: hover)').matches && root.matches(':hover');
    let keyboardFocus = Boolean(root.querySelector(':focus-visible'));

    function syncPause() {
      setPaused(document.hidden || hovered || keyboardFocus || pointers.size > 0);
    }

    function syncHover(event: PointerEvent) {
      hovered = event.type === 'pointerenter' && event.pointerType !== 'touch';
      syncPause();
    }

    function holdPointer(event: PointerEvent) {
      keyboardFocus = false;
      pointers.add(event.pointerId);
      syncPause();
    }

    function releasePointer(event: PointerEvent) {
      if (pointers.delete(event.pointerId)) {
        syncPause();
      }
    }

    function syncFocus(event: FocusEvent | KeyboardEvent) {
      keyboardFocus =
        event.type === 'keydown' ||
        (event.type === 'focusin' && event.target instanceof Element && event.target.matches(':focus-visible'));
      syncPause();
    }

    root.addEventListener('pointerenter', syncHover, options);
    root.addEventListener('pointerleave', syncHover, options);
    root.addEventListener('pointerdown', holdPointer, options);
    window.addEventListener('pointerup', releasePointer, options);
    window.addEventListener('pointercancel', releasePointer, options);
    root.addEventListener('focusin', syncFocus, options);
    root.addEventListener('focusout', syncFocus, options);
    root.addEventListener('keydown', syncFocus, options);
    document.addEventListener('visibilitychange', syncPause, options);
    syncPause();

    return () => controller.abort();
  }, [duration, rootRef]);

  return {
    autoplayProps: { duration, paused, cycle },
    resetAutoplay,
    reducedMotion: !allowsMotion,
    isPlaying: duration > 0 && !paused,
  };
}
