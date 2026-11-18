import { useLayoutEffect } from '@ds/utils';
import { RefObject } from 'react';

function fitHeight(element: HTMLElement) {
  element.style.height = 'auto';
  element.style.height = `${element.scrollHeight}px`;
}

/**
 * Высота `<textarea>` по содержимому: поле растёт, пока не упрётся в `max-height` из стилей, дальше
 * прокручивается. Пересчитывается при смене текста и ширины поля (переносы длинных строк).
 */
export function useAutoHeight(ref: RefObject<HTMLElement | null>, enabled: boolean, text: string) {
  useLayoutEffect(() => {
    const element = ref.current;
    if (enabled && element) fitHeight(element);
  }, [ref, enabled, text]);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!enabled || !element || typeof ResizeObserver === 'undefined') return;

    let width = element.clientWidth;
    const observer = new ResizeObserver(() => {
      if (element.clientWidth === width) return;
      width = element.clientWidth;
      fitHeight(element);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, enabled]);
}
