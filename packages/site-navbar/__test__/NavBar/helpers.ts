import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

export const STORIES = {
  playground: { name: 'navbar', story: 'playground' },
  visualMatrix: { name: 'navbar', story: 'visual-matrix' },
} as const satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = STORIES.playground,
): StorybookUrlOptions {
  return { category: 'site', ...ref, props };
}
