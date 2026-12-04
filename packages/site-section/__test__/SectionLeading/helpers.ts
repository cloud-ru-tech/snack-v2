import { StorybookUrlOptions } from '#playwright-tooling/utils';

export function buildStoryOptions(story = 'playground'): StorybookUrlOptions {
  return {
    category: 'site',
    group: 'section',
    name: story === 'playground' || story === 'visual-matrix' ? 'sectionleading' : 'sectionleading-tests',
    story,
    globals: { theme: 'light', brand: 'siteGreen', density: 'comfort', language: 'ru-RU' },
  };
}
