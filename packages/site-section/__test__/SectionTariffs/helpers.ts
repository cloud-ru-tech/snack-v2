import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

export const TEST_IDS = {
  root: 'section-tariffs',
  carousel: 'section-tariffs__carousel',
  tabs: 'section-tariffs__tabs',
  filters: 'section-tariffs__filters',
  card: 'card-tariff',
  priceSkeleton: 'card-tariff__price-skeleton',
  parameterSkeleton: 'card-tariff__parameter-skeleton',
  basicCard: 'section-tariffs__basic-card',
  detailedCard: 'section-tariffs__detailed-card',
  promoCard: 'section-tariffs__promo-card',
  cardImage: 'card-tariff__image',
  action: 'section-tariffs__action',
  aiAction: 'section-tariffs__ai-action',
};
export const STORIES = {
  playground: { name: 'sectiontariffs', group: 'section', story: 'playground' },
  visualMatrix: { name: 'sectiontariffs', group: 'section', story: 'visual-matrix' },
  loadingMatrix: { name: 'sectiontariffs-tests', group: 'section', story: 'loading-matrix' },
  withoutNavigation: { name: 'sectiontariffs-tests', group: 'section', story: 'without-navigation' },
} satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  story: StoryRef = STORIES.playground,
): StorybookUrlOptions {
  return { category: 'site', ...story, props, globals: { brand: 'siteGreen', theme: 'light', density: 'comfort' } };
}
