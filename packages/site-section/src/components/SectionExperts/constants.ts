/** Ширина карточки в макете*/
export const CARD_WIDTH = 290;

/** Зазор между краями карточек */
export const CARD_GAP = 4;

/**
 * `.itemContainer` карусели резервирует 1px под обводку фокуса с каждой стороны.
 */
const SLIDE_PADDING = 1;

/** `gap` карусели: видимые 4px минус по 1px padding соседних слотов. */
export const CAROUSEL_GAP = CARD_GAP - SLIDE_PADDING * 2;

const SLOT_WIDTH = CARD_WIDTH + SLIDE_PADDING * 2;

/**
 * Карусель считает слот как `(ширина − (целая часть − 1) × gap) / showItems`.
 */
export function getShowItems(trackWidth: number): number {
  if (trackWidth <= SLOT_WIDTH) {
    return 1;
  }

  const full = Math.floor(trackWidth / (SLOT_WIDTH + CAROUSEL_GAP));
  const gaps = Math.max(full - 1, 0);

  return (trackWidth - gaps * CAROUSEL_GAP) / SLOT_WIDTH;
}
