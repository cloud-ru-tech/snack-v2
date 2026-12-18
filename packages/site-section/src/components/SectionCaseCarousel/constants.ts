import { LAYOUT_TYPE } from '@ds/adaptive';

export const VISIBLE_CARDS = {
  [LAYOUT_TYPE.Desktop]: 3,
  [LAYOUT_TYPE.DesktopSmall]: 3,
  [LAYOUT_TYPE.Tablet]: 2,
  [LAYOUT_TYPE.Mobile]: 1,
} as const;

// В видимый зазор 4 px входят отступы соседних слайдов по 1 px.
export const CAROUSEL_GAP = '2px';

export const CASE_CAROUSEL_TEST_IDS = {
  root: 'section-case-carousel',
  carousel: 'section-case-carousel__carousel',
  card: 'section-case-carousel__card',
  logo: 'section-case-carousel__logo',
  title: 'section-case-carousel__title',
  skeleton: 'section-case-carousel__skeleton',
} as const;
