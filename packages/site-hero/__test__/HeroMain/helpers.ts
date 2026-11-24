import { StorybookUrlOptions } from '#playwright-tooling/utils';

export function buildStoryOptions(story = 'playground'): StorybookUrlOptions {
  return {
    category: 'site',
    group: 'hero',
    name: 'heromain',
    story,
    globals: { brand: 'siteGreen', theme: 'light', density: 'comfort', language: 'ru-RU' },
  };
}
