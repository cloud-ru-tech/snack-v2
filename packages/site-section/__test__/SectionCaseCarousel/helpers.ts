import { StorybookUrlOptions } from '#playwright-tooling/utils';

export { CASE_CAROUSEL_TEST_IDS as TEST_IDS } from '../../src/components/SectionCaseCarousel/constants';

export function buildStoryOptions(story = 'playground', layoutType = 'desktop'): StorybookUrlOptions {
  return {
    category: 'site',
    group: 'section',
    name: 'sectioncasecarousel',
    story,
    globals: { theme: 'light', brand: 'siteGreen', density: 'comfort', language: 'ru-RU', layoutType },
  };
}
