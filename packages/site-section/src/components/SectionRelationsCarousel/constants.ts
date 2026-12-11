import { LAYOUT_TYPE } from '@ds/adaptive';

export const VISIBLE_CARDS = {
  [LAYOUT_TYPE.Desktop]: 3,
  [LAYOUT_TYPE.DesktopSmall]: 3,
  [LAYOUT_TYPE.Tablet]: 2,
  [LAYOUT_TYPE.Mobile]: 1,
} as const;

export const CAROUSEL_GAP = '2px';

export const RELATIONS_TEST_IDS = {
  root: 'section-relations-carousel',
  carousel: 'section-relations-carousel__carousel',
  skeleton: 'section-relations-carousel__skeleton',
} as const;
