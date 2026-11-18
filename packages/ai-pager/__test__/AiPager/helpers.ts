import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

import { TEST_IDS } from '../../src/constants';

export { TEST_IDS };

export const AI_PAGER_STORIES = {
  playground: { name: 'aipager', story: 'playground' },
  visualMatrix: { name: 'aipager', story: 'visual-matrix' },
} as const satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = AI_PAGER_STORIES.playground,
): StorybookUrlOptions {
  return {
    ...ref,
    category: 'ai',
    props: { 'data-test-id': TEST_IDS.root, currentItem: 3, itemsCount: 15, separator: 'из', ...props },
  };
}
