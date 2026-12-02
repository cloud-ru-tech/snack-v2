import { StorybookUrlOptions } from '#playwright-tooling/utils';

export function buildStoryOptions(story = 'playground'): StorybookUrlOptions {
  return {
    category: 'site',
    name: 'sectionproducts',
    story,
    globals: { theme: 'light', brand: 'siteGreen', density: 'comfort', language: 'ru-RU' },
  };
}
