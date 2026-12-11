import { StorybookUrlOptions } from '#playwright-tooling/utils';

export function buildStoryOptions(story = 'playground'): StorybookUrlOptions {
  return {
    category: 'site',
    group: 'section',
    name: 'sectionrelationscarousel',
    story,
    globals: { brand: 'siteGreen', density: 'comfort', language: 'ru-RU' },
  };
}
