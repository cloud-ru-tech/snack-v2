import { TEST_IDS as CARD_TEST_IDS } from '../../src/constants';

export const TEST_IDS = {
  ...CARD_TEST_IDS,
  disabledLink: 'card-feature-disabled-link',
  tags: 'card-feature-tags',
  firstTag: 'card-feature-first-tag',
  secondTag: 'card-feature-second-tag',
  hiddenTag: 'card-feature-hidden-tag',
  tagLink: 'card-feature-tag-link',
  tagLinkCard: 'card-feature-tag-link-card',
  describedIcon: 'card-feature-described-icon',
  decorativeIcon: 'card-feature-decorative-icon',
  fragmentIcon: 'card-feature-fragment-icon',
  arrayIcon: 'card-feature-array-icon',
} as const;
