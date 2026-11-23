import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

// Leaf-файл констант соседнего пакета: без SCSS-модулей, playwright-compile его переносит.
import { TEST_IDS as SECTION_TITLE_TEST_IDS } from '../../../site-section-title/src/constants';
import { TEST_IDS as SECTION_TEST_IDS } from '../../stories/SectionContent/testIds';

/** Test id секций `SectionContent*` и заголовка из `@ds/site-section-title`. Общие для трёх папок тестов. */
export const TEST_IDS = {
  ...SECTION_TEST_IDS,
  title: SECTION_TITLE_TEST_IDS.title,
  description: SECTION_TITLE_TEST_IDS.description,
} as const;

/** Отличается от `TEST_IDS.sectionContent` по умолчанию: так проверяется, что `data-test-id` доходит до корня. */
export const ROOT_TEST_ID = 'section-content-root';

export const STORIES = {
  playground: { name: 'sectioncontent', group: 'section', story: 'playground' },
  visualMatrix: { name: 'sectioncontent', group: 'section', story: 'visual-matrix' },
} as const satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: StoryRef = STORIES.playground,
): StorybookUrlOptions {
  return { category: 'site', ...ref, props: { 'data-test-id': ROOT_TEST_ID, ...props } };
}
