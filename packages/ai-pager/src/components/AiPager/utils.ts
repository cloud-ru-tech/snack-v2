export function getPagerState(currentItem: number, itemsCount: number) {
  const count = Number.isFinite(itemsCount) ? Math.max(1, Math.trunc(itemsCount)) : 1;
  const requestedItem = Number.isFinite(currentItem) ? Math.trunc(currentItem) : 1;
  const current = Math.min(count, Math.max(1, requestedItem));
  let position: 'first' | 'middle' | 'last' = 'middle';

  if (current === 1) {
    position = 'first';
  } else if (current === count) {
    position = 'last';
  }

  return { currentItem: current, itemsCount: count, position };
}
