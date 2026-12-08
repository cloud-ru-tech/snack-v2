import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

import { TEST_IDS as STORY_TEST_IDS } from '../../stories/testIds';

export const TEST_IDS = {
  ...STORY_TEST_IDS,
  root: STORY_TEST_IDS.bannerTertiary.root,
} as const;

export const BANNER_TERTIARY_CATEGORY = 'site';
/** Сегмент title `Site/Banner/…`. */
export const BANNER_GROUP = 'banner';

export const BANNER_TERTIARY_STORIES = {
  playground: { name: 'bannertertiary', story: 'playground' },
  visualMatrix: { name: 'bannertertiary', story: 'visual-matrix' },
  interactionTest: { name: 'bannertertiary-tests-interaction', story: 'interaction-test' },
} as const satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = BANNER_TERTIARY_STORIES.playground,
  globals?: Record<string, unknown>,
): StorybookUrlOptions {
  return {
    category: BANNER_TERTIARY_CATEGORY,
    group: BANNER_GROUP,
    name: ref.name,
    story: ref.story,
    props: { 'data-test-id': TEST_IDS.root, ...props },
    globals,
  };
}
