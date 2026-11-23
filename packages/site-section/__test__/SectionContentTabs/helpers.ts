import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

import { TEST_IDS } from '../SectionContent/helpers';

export { TEST_IDS };

/** Отличается от `TEST_IDS.sectionContentTabs` по умолчанию: так проверяется, что `data-test-id` доходит до корня. */
export const ROOT_TEST_ID = 'section-content-tabs-root';

export const STORIES = {
  playground: { name: 'sectioncontenttabs', group: 'section', story: 'playground' },
  visualMatrix: { name: 'sectioncontenttabs', group: 'section', story: 'visual-matrix' },
} as const satisfies Record<string, StoryRef>;

/** Test id вкладки из stories: `${contentTabPrefix}-${value}`. */
export function tabTestId(value: string): string {
  return `${TEST_IDS.contentTabPrefix}-${value}`;
}

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = STORIES.playground,
): StorybookUrlOptions {
  return { category: 'site', ...ref, props: { 'data-test-id': ROOT_TEST_ID, ...props } };
}
