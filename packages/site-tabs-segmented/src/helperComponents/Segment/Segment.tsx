import { renderIcon } from '@ds/site-utils';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { MouseEvent, useCallback } from 'react';

import { Appearance, Size, TabsSegmentedItem } from '../../types';
import { SEGMENT_ICON_SIZE, STATE_LAYER } from '../constants';
import { SegmentLabel } from '../SegmentLabel';
import styles from './styles.module.scss';

export type SegmentProps = TabsSegmentedItem & {
  /** Размер вкладки. */
  size: Size;
  /** Цветовое оформление вкладки. */
  appearance: Appearance;
  /** Выбрана ли вкладка. */
  selected: boolean;
  /** Позволяет попасть на вкладку клавишей Tab. Остальные вкладки доступны через стрелки. */
  tabbable: boolean;
  /** Вызывается при выборе вкладки и передаёт её value. */
  onSelect(value: string): void;
  /** Вызывается при получении фокуса и передаёт value вкладки. */
  onFocusSegment(value: string): void;
};

/** Вкладка ряда `TabsSegmented` (Figma `tabSegmentV2`). */
export function Segment({
  id,
  value,
  label,
  icon,
  disabled,
  className,
  size,
  appearance,
  selected,
  tabbable,
  onClick,
  onSelect,
  onFocusSegment,
  ...rest
}: SegmentProps) {
  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      onSelect(value);
    },
    [onClick, onSelect, value],
  );

  const handleFocus = useCallback(() => onFocusSegment(value), [onFocusSegment, value]);

  return (
    <button
      id={id}
      type='button'
      role='tab'
      aria-selected={selected}
      tabIndex={tabbable ? 0 : -1}
      disabled={disabled}
      className={cn(styles.segment, className)}
      data-size={size}
      data-appearance={appearance}
      data-selected={selected || undefined}
      data-disabled={disabled || undefined}
      onClick={handleClick}
      onFocus={handleFocus}
      {...extractSupportProps(rest)}
    >
      <span
        className={styles.stateLayer}
        data-state={selected ? STATE_LAYER[appearance].selected : STATE_LAYER[appearance].default}
        aria-hidden
      />
      {icon && (
        <span className={styles.icon} aria-hidden>
          {renderIcon(icon, SEGMENT_ICON_SIZE)}
        </span>
      )}
      <SegmentLabel className={styles.label} label={label} />
    </button>
  );
}
