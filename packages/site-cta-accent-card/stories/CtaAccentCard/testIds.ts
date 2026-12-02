import { TEST_IDS as CARD_TEST_IDS } from '../../src/constants';

export const TEST_IDS = {
  ...CARD_TEST_IDS,
  disabledLink: 'cta-accent-card-disabled-link',
  adaptive: 'cta-accent-card-adaptive',
  override: 'cta-accent-card-adaptive-override',
} as const;
