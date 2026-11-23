import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

export { TEST_IDS } from '../SectionContent/helpers';

/** Отличается от `TEST_IDS.sectionContentList` по умолчанию: так проверяется, что `data-test-id` доходит до корня. */
export const ROOT_TEST_ID = 'section-content-list-root';

export const STORIES = {
  playground: { name: 'sectioncontentlist', group: 'section', story: 'playground' },
  visualMatrix: { name: 'sectioncontentlist', group: 'section', story: 'visual-matrix' },
} as const satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = STORIES.playground,
): StorybookUrlOptions {
  return { category: 'site', ...ref, props: { 'data-test-id': ROOT_TEST_ID, ...props } };
}
