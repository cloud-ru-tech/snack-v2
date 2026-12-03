import { LAYOUT_TYPE } from '@ds/adaptive';

// Вместе с отступами по 1 px у соседних слайдов даёт 4 px между карточками.
export const CAROUSEL_GAP = '2px';

export const VISIBLE_CARDS = {
  [LAYOUT_TYPE.Desktop]: 4,
  [LAYOUT_TYPE.DesktopSmall]: 3,
  [LAYOUT_TYPE.Tablet]: 2,
  [LAYOUT_TYPE.Mobile]: 1,
};

export const TARIFFS_TEST_IDS = {
  root: 'section-tariffs',
  tabs: 'section-tariffs__tabs',
  filters: 'section-tariffs__filters',
  carousel: 'section-tariffs__carousel',
} as const;
