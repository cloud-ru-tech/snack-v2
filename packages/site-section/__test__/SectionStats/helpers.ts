import { StorybookUrlOptions } from '#playwright-tooling/utils';

import { TEST_IDS as STORY_TEST_IDS } from '../../stories/SectionStats/testIds';

export const TEST_IDS = STORY_TEST_IDS;

/** Две desktop-ячейки по 1440px + колонка layout; дефолтный chrome viewport (1200) обрезает сетку. */
export const VISUAL_MATRIX_VIEWPORT = { width: 3000, height: 2400 } as const;

export const SECTION_STATS_STORIES = {
  playground: { name: 'sectionstats', group: 'section', story: 'playground' },
  visualMatrix: { name: 'sectionstats', group: 'section', story: 'visual-matrix' },
} as const;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  ref: { name: string; group: string; story: string } = SECTION_STATS_STORIES.playground,
): StorybookUrlOptions {
  return {
    category: 'site',
    ...ref,
    props: { 'data-test-id': TEST_IDS.root, ...props },
    globals: { brand: 'siteGreen' },
  };
}
