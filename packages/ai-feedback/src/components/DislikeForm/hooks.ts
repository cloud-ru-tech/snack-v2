import { useLayoutEffect } from '@ds/utils';
import { RefObject, useState } from 'react';

import { CommentBounds, measureCommentBounds } from './utils';

/**
 * Верхняя граница поля в листе. На десктопе не измеряет: высота поля фиксирована стилем.
 */
export function useSheetCommentMaxHeight(
  active: boolean,
  fieldRef: RefObject<HTMLDivElement | null>,
  formRef: RefObject<HTMLDivElement | null>,
): CommentBounds | undefined {
  const [bounds, setBounds] = useState<CommentBounds>();

  useLayoutEffect(() => {
    if (!active) {
      return;
    }

    const field = fieldRef.current;
    const form = formRef.current;
    if (!field || !form) {
      return;
    }

    const measure = () => {
      const next = measureCommentBounds(field, form, window.innerHeight);

      setBounds(current =>
        current != null && Math.abs(current.field - next.field) < 1 && Math.abs(current.scroll - next.scroll) < 1
          ? current
          : next,
      );
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(field);
    if (form !== field) {
      observer.observe(form);
    }

    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [active, fieldRef, formRef]);

  return active ? bounds : undefined;
}
