import { RefObject, useEffect, useState } from 'react';

import { HeroWebinarProps } from './types';
import { stickyBottom } from './utils';

export function useWebinarNavigation(items: HeroWebinarProps['navigation'], stickyBar: RefObject<HTMLDivElement>) {
  const [activeHref, setActiveHref] = useState<string>();

  useEffect(() => {
    if (!items?.length) {
      return;
    }

    let frame = 0;

    const sync = () => {
      frame = 0;

      const bar = stickyBar.current;
      const top = (bar?.hasAttribute('data-visible') ? stickyBottom(bar) : 0) + 1;

      let current = items[0]?.href;
      let lastVisible: string | undefined;

      for (const { href } of items) {
        if (!href.startsWith('#')) {
          continue;
        }

        const target = document.getElementById(href.slice(1));

        if (!target) {
          continue;
        }

        const bounds = target.getBoundingClientRect();
        const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;

        if (bounds.top <= Math.max(top, margin + 1)) {
          current = href;
        }

        if (bounds.top < window.innerHeight && bounds.bottom > top) {
          lastVisible = href;
        }
      }

      const atEnd =
        window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;

      setActiveHref(atEnd && lastVisible ? lastVisible : current);
    };

    function schedule() {
      if (!frame) {
        frame = window.requestAnimationFrame(sync);
      }
    }

    sync();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [items, stickyBar]);

  return activeHref;
}
