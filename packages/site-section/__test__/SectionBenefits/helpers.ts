import { StorybookUrlOptions } from '#playwright-tooling/utils';

export { BENEFITS_TEST_IDS as TEST_IDS } from '../../src/constants';

export function buildStoryOptions(props?: Record<string, unknown>, story = 'playground'): StorybookUrlOptions {
  return {
    category: 'site',
    group: 'section',
    name: story === 'playground' || story === 'visual-matrix' ? 'sectionbenefits' : 'sectionbenefits-tests',
    story,
    props,
    globals: { theme: 'light', brand: 'siteGreen', density: 'comfort', language: 'ru-RU' },
  };
}
