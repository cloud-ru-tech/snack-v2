import { useLayoutEffect } from '@ds/utils';
import { useRef, useState } from 'react';

type Position = { left: number; width: number; contentWidth: number };

/** Измеряем место панели в потоке: оно остаётся на странице и после закрепления. */
export function usePinnedNavBar(enabled: boolean, top: number) {
  const hostRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState<Position>();

  useLayoutEffect(() => {
    const host = hostRef.current;
    const list = listRef.current;
    if (!enabled || !host || !list) {
      setPosition(undefined);
      return;
    }

    const update = () => {
      const { left, top: anchorTop, width } = host.getBoundingClientRect();
      if (anchorTop >= top) {
        setPosition(undefined);
        return;
      }
      const contentWidth = list.getBoundingClientRect().width;
      setPosition(previous =>
        previous?.left === left && previous.width === width && previous.contentWidth === contentWidth
          ? previous
          : { left, width, contentWidth },
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(host);
    observer.observe(list);
    window.addEventListener('scroll', update, { capture: true, passive: true });
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [enabled, top]);

  return { hostRef, listRef, position: enabled ? position : undefined };
}
