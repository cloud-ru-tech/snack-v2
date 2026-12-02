import { Button } from '@ds/button';
import { ChevronLeftSVG, ChevronRightSVG } from '@ds/icons/interface/system';
import { extractSupportProps, useLayoutEffect, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { useRef } from 'react';

import { carouselLocale } from '../../locale';
import styles from './styles.module.scss';

type ControlProps = WithSupportProps<{
  onClick?(): void;
  direction: 'prev' | 'next';
  className?: string;
}>;

export function Control({ onClick, direction, className, ...rest }: ControlProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const { t } = carouselLocale.useTranslations();

  useLayoutEffect(() => {
    const button = ref.current;

    return () => {
      if (!button?.matches(':focus-visible')) return;
      const group = button.parentElement;

      // На границе страниц React убирает активную стрелку и может смонтировать встречную в том же обновлении.
      queueMicrotask(() => {
        if (
          !button.isConnected &&
          group?.isConnected &&
          button.ownerDocument.activeElement === button.ownerDocument.body
        ) {
          group.querySelector<HTMLButtonElement>(':scope > button[data-direction]')?.focus({ preventScroll: true });
        }
      });
    };
  }, []);

  return (
    <Button
      innerRef={ref}
      aria-label={t(direction)}
      className={cn(styles.control, className)}
      onClick={onClick}
      size='m'
      view='elevated'
      appearance='neutral'
      type='button'
      data-direction={direction}
      icon={
        direction === 'prev' ? (
          <ChevronLeftSVG size={24} className={styles.icon} />
        ) : (
          <ChevronRightSVG size={24} className={styles.icon} />
        )
      }
      {...extractSupportProps(rest)}
    />
  );
}
