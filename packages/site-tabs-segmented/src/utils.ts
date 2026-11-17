import { ORIENTATION } from './constants';
import { Orientation, TabsSegmentedItem } from './types';

/** Значение первой доступной вкладки — выбор по умолчанию. */
export function getFirstEnabledValue(items: Pick<TabsSegmentedItem, 'value' | 'disabled'>[]): string | undefined {
  return items.find(item => !item.disabled)?.value;
}

const NAVIGATION_KEYS: Record<Orientation, { next: string; prev: string }> = {
  [ORIENTATION.Horizontal]: { next: 'ArrowRight', prev: 'ArrowLeft' },
  [ORIENTATION.Vertical]: { next: 'ArrowDown', prev: 'ArrowUp' },
};

/**
 * Индекс вкладки, на которую переходит фокус по клавише, среди доступных вкладок (по кругу).
 * Стрелки — по направлению ряда: ←/→ у horizontal, ↑/↓ у vertical.
 * `undefined` — клавиша не навигационная.
 */
export function getNextFocusIndex(
  key: string,
  currentIndex: number,
  count: number,
  orientation: Orientation = ORIENTATION.Horizontal,
): number | undefined {
  if (count === 0) {
    return undefined;
  }

  const { next, prev } = NAVIGATION_KEYS[orientation];

  switch (key) {
    case next:
      return (currentIndex + 1) % count;
    case prev:
      return (currentIndex - 1 + count) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return undefined;
  }
}
