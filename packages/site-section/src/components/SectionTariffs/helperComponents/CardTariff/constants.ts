export const CARD_TARIFF_TYPE = {
  Basic: 'basic',
  Detailed: 'detailed',
  Promo: 'promo',
} as const;

export const TEST_IDS = {
  root: 'card-tariff',
  promoTag: (parentId: string) => `${parentId}__promo-tag`,
  promoTooltip: (parentId: string) => `${parentId}__promo-tooltip`,
  button: (parentId: string) => `${parentId}__button`,
  priceSkeleton: 'card-tariff__price-skeleton',
  parameterSkeleton: 'card-tariff__parameter-skeleton',
} as const;
