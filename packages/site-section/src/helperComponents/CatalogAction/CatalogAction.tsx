import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Button } from '@ds/button';
import { ChevronRightSVG } from '@ds/icons/interface/system';
import cn from 'classnames';
import { MouseEvent } from 'react';

import { SectionCatalogAction } from '../../components';
import styles from './styles.module.scss';

export type CatalogActionProps = SectionCatalogAction & {
  /** CSS-класс корневого элемента. */
  className?: string;
  /** Вызывается при выборе ссылки или кнопки. Например, чтобы закрыть меню. */
  onClickForClose?(): void;
};

export function CatalogAction({
  label,
  shortLabel,
  count,
  href,
  target,
  className,
  onClick,
  onClickForClose,
  ...props
}: CatalogActionProps) {
  const { layoutType } = useAdaptiveLayout();

  const actionLabel = layoutType === LAYOUT_TYPE.Mobile ? (shortLabel ?? label) : label;
  const hasCount = count != null;
  const accessibleLabel = hasCount ? `${actionLabel} (${count})` : actionLabel;
  const buttonProps = href ? ({ as: 'a', href, target } as const) : ({ type: 'button' } as const);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    onClick?.(event);
    onClickForClose?.();
  };

  return (
    <Button
      {...props}
      className={cn(styles.action, className)}
      {...buttonProps}
      label={actionLabel}
      truncate={{ variant: 'end' }}
      onClick={handleClick}
      title={accessibleLabel}
      aria-label={accessibleLabel}
      view='function'
      appearance='neutral'
      size='m'
      minWidth={false}
      icon={
        <span className={styles.trailing}>
          {hasCount && ' '}
          {hasCount && <span className={styles.count}>({count})</span>}
          <ChevronRightSVG />
        </span>
      }
      iconPosition='after'
    />
  );
}
