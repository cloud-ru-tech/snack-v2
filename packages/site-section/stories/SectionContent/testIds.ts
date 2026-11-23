import { TEST_IDS as COMPONENT_TEST_IDS } from '../../src/constants';

/** Test id stories секций `SectionContent`, `SectionContentList`, `SectionContentTabs`. */
export const TEST_IDS = {
  ...COMPONENT_TEST_IDS,
  /** Префикс id вкладки `SectionContentTabs` в stories: `${contentTabPrefix}-${value}`. */
  contentTabPrefix: 'section-content-tab',
} as const;
