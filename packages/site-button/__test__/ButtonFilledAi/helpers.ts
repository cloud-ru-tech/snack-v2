import { StorybookUrlOptions } from '#playwright-tooling/utils';

import { TEST_IDS } from '../../stories/ButtonFilledAi/testIds';

export const BUTTON_FILLED_AI_TEST_ID = TEST_IDS.root;

type StoryRef = { name: string; story: string; group?: string };

export const BUTTON_FILLED_AI_STORIES = {
  playground: { group: 'button', name: 'buttonfilledai', story: 'playground' },
  visualMatrix: { group: 'button', name: 'buttonfilledai', story: 'visual-matrix' },
} as const satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = BUTTON_FILLED_AI_STORIES.playground,
): StorybookUrlOptions {
  return {
    category: 'site',
    name: ref.name,
    group: ref.group,
    story: ref.story,
    props: { 'data-test-id': BUTTON_FILLED_AI_TEST_ID, ...props },
  };
}
