import { StorybookUrlOptions } from '#playwright-tooling/utils';

export function buildStoryOptions(story = 'playground'): StorybookUrlOptions {
  return {
    category: 'site',
    group: 'section',
    name: story === 'playground' || story === 'visual-matrix' ? 'sectioncardsbenefitspromo' : 'sectioncardsbenefitspromo-tests',
    story,
    globals: { brand: 'siteGreen', theme: 'light', density: 'comfort', language: 'ru-RU' },
  };
}
