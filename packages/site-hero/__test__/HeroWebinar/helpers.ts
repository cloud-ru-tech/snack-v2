import type { StorybookUrlOptions } from '#playwright-tooling/utils';

export function buildStoryOptions(props?: Record<string, unknown>, story = 'playground'): StorybookUrlOptions {
  return {
    category: 'site',
    group: 'hero',
    name: 'herowebinar',
    story,
    props,
    globals: { brand: 'siteGreen', language: 'ru-RU', theme: 'light', layoutType: 'desktop' },
  };
}
