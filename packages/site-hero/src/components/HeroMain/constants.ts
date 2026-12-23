import { LAYOUT_TYPE } from '@ds/adaptive';

export const MAX_PROMOS = 6;

export const CONTAINER = {
  New: 'new',
  Old: 'old',
} as const;

export const PROMOS_PER_PAGE = {
  [LAYOUT_TYPE.Desktop]: 2,
  [LAYOUT_TYPE.DesktopSmall]: 1,
  [LAYOUT_TYPE.Tablet]: 1,
  [LAYOUT_TYPE.Mobile]: 1,
} as const;

export const TEST_IDS = {
  root: 'hero-main',
  background: 'hero-main__background',
  title: 'hero-main__title',
  titleText: 'hero-main__title-text',
  subtitle: 'hero-main__subtitle',
  carousel: 'hero-main__carousel',
  slides: 'hero-main__slides',
  page: 'hero-main__page',
  promo: 'hero-main__promo',
  promoTitle: 'hero-main__promo-title',
  promoDescription: 'hero-main__promo-description',
  promoImage: 'hero-main__promo-image',
  promoMore: 'hero-main__promo-more',
  previous: 'hero-main__previous',
  next: 'hero-main__next',
  pagination: 'hero-main__pagination',
} as const;
