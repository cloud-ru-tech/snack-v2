import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

import { APPEARANCE, LEADING } from '../../src/constants';
import { TEST_IDS } from '../../stories/CardFeature/testIds';

export { TEST_IDS };

export const CARD_FEATURE_STORIES = {
  playground: { name: 'cardfeature', story: 'playground' },
  visualMatrix: { name: 'cardfeature', story: 'visual-matrix' },
} as const;

export const CARD_FEATURE_KEY_COMBOS = [
  { appearance: APPEARANCE.Filled, leading: LEADING.Icon, disabled: false },
  { appearance: APPEARANCE.Plain, leading: LEADING.Number, number: 0, disabled: false },
  { appearance: APPEARANCE.Filled, leading: LEADING.None, disabled: true },
];

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = CARD_FEATURE_STORIES.playground,
): StorybookUrlOptions {
  return {
    category: 'site',
    ...ref,
    props: { 'data-test-id': TEST_IDS.root, ...props },
  };
}
