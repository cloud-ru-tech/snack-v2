import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

import { TEST_IDS } from '../../src/constants';

export { TEST_IDS };

export const DISLIKE_STORIES = {
  playground: { name: 'aifeedback', story: 'playground' },
  visualMatrix: { name: 'aifeedback', story: 'visual-matrix' },
} as const satisfies Record<string, StoryRef>;

export type DislikeStoryProps = Record<string, unknown>;

export function buildStoryOptions(
  props?: DislikeStoryProps,
  ref: StoryRef = DISLIKE_STORIES.playground,
  globals?: Record<string, unknown>,
): StorybookUrlOptions {
  return {
    ...ref,
    category: 'ai',
    globals,
    props: {
      'data-test-id': TEST_IDS.trigger,
      ...props,
    },
  };
}
