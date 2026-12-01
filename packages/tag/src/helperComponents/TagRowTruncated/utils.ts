export function getGapWidth(row: HTMLElement): number {
  return parseFloat(getComputedStyle(row).columnGap) || 0;
}
