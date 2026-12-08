import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

import { TEST_IDS as STORY_TEST_IDS } from '../../stories/testIds';

export const TEST_IDS = {
  ...STORY_TEST_IDS,
  root: STORY_TEST_IDS.bannerSecondary.root,
} as const;

export const BANNER_SECONDARY_CATEGORY = 'site';
/** Сегмент title `Site/Banner/…`. */
export const BANNER_GROUP = 'banner';

export const BANNER_SECONDARY_STORIES = {
  playground: { name: 'bannersecondary', story: 'playground' },
  visualMatrix: { name: 'bannersecondary', story: 'visual-matrix' },
  interactionTest: { name: 'bannersecondary-tests-interaction', story: 'interaction-test' },
} as const satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = BANNER_SECONDARY_STORIES.playground,
  globals?: Record<string, unknown>,
): StorybookUrlOptions {
  return {
    category: BANNER_SECONDARY_CATEGORY,
    group: BANNER_GROUP,
    name: ref.name,
    story: ref.story,
    props: { 'data-test-id': TEST_IDS.root, ...props },
    globals,
  };
}
