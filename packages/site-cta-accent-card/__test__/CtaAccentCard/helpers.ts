import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

import { CTA_ACCENT_CARD_SIZE } from '../../src/constants';
import { TEST_IDS } from '../../stories/CtaAccentCard/testIds';

export { TEST_IDS };

export const CTA_ACCENT_CARD_STORIES = {
  playground: { name: 'ctaaccentcard', story: 'playground' },
  visualMatrix: { name: 'ctaaccentcard', story: 'visual-matrix' },
} as const;

export const CTA_ACCENT_CARD_KEY_COMBOS = [
  { size: CTA_ACCENT_CARD_SIZE.Xs, disabled: false },
  { size: CTA_ACCENT_CARD_SIZE.M, disabled: true },
  { size: CTA_ACCENT_CARD_SIZE.Xl, disabled: false },
];

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = CTA_ACCENT_CARD_STORIES.playground,
): StorybookUrlOptions {
  return {
    category: 'site',
    ...ref,
    props: { 'data-test-id': TEST_IDS.root, ...props },
  };
}
