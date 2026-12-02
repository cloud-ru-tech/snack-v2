import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

export const STORIES = {
  interaction: { group: 'hero-tests', name: 'interaction', story: 'interaction-test' },
  playground: { name: 'hero', story: 'playground' },
  visualMatrix: { name: 'hero', story: 'visual-matrix' },
} as const satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = STORIES.playground,
): StorybookUrlOptions {
  return { category: 'site', ...ref, props };
}
