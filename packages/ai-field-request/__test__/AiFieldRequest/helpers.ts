import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

import { TEST_IDS } from '../../stories/AiFieldRequest/testIds';

export { TEST_IDS };

export const AI_FIELD_REQUEST_STORIES = {
  playground: { name: 'aifieldrequest', story: 'playground' },
  visualMatrix: { name: 'aifieldrequest', story: 'visual-matrix' },
  interactionTest: { name: 'aifieldrequest-tests-interaction', story: 'interaction-test' },
  shortContent: { name: 'aifieldrequest-tests-interaction', story: 'short-content' },
  loading: { name: 'aifieldrequest-tests-interaction', story: 'loading' },
  controlledOpen: { name: 'aifieldrequest-tests-interaction', story: 'controlled-open' },
  constrainedHeight: { name: 'aifieldrequest-tests-interaction', story: 'constrained-height' },
  questionnaire: { name: 'aifieldrequest-examples-questionnaire', story: 'questionnaire' },
} as const satisfies Record<string, StoryRef>;

export type AiFieldRequestStoryProps = Record<string, unknown>;

export function buildStoryOptions(
  props?: AiFieldRequestStoryProps,
  ref: StoryRef = AI_FIELD_REQUEST_STORIES.playground,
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
