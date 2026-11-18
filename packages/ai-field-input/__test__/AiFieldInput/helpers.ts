import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

import { ATTACHMENT_TEST_IDS, PLUS_SELECTED_TEST_ID, SENT_COUNT_TEST_ID, TEST_IDS } from '../../stories/testIds';

export { ATTACHMENT_TEST_IDS, PLUS_SELECTED_TEST_ID, SENT_COUNT_TEST_ID, TEST_IDS };

export const AI_FIELD_INPUT_STORIES = {
  playground: { name: 'aifieldinput', story: 'playground' },
  visualMatrix: { name: 'aifieldinput', story: 'visual-matrix' },
  fieldFocus: { name: 'aifieldinput-tests-interaction', story: 'field-focus' },
} as const satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = AI_FIELD_INPUT_STORIES.playground,
): StorybookUrlOptions {
  return {
    ...ref,
    category: 'ai',
    props: {
      'data-test-id': TEST_IDS.root,
      ...props,
    },
  };
}
