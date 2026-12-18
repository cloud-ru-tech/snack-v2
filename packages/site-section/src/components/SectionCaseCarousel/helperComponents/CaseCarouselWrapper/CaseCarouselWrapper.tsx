import { useLayoutEffect } from '@ds/utils';
import { PropsWithChildren, useRef } from 'react';

import styles from '../../styles.module.scss';

export function CaseCarouselWrapper({ children }: PropsWithChildren) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrapper = ref.current;
    if (!wrapper) return;

    // Пока лента движется, уходящая карточка ещё видна, хотя уже получила inert.
    const handleTransition = (event: TransitionEvent) => {
      if (event.propertyName === 'transform') {
        wrapper.toggleAttribute('data-sliding', event.type === 'transitionrun');
      }
    };

    wrapper.addEventListener('transitionrun', handleTransition);
    wrapper.addEventListener('transitionend', handleTransition);
    wrapper.addEventListener('transitioncancel', handleTransition);
    return () => {
      wrapper.removeEventListener('transitionrun', handleTransition);
      wrapper.removeEventListener('transitionend', handleTransition);
      wrapper.removeEventListener('transitioncancel', handleTransition);
    };
  }, []);

  return (
    <div ref={ref} className={styles.wrapper}>
      {children}
    </div>
  );
}
