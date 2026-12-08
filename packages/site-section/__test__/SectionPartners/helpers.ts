import { StorybookUrlOptions } from '#playwright-tooling/utils';

export { PARTNERS_TEST_IDS as TEST_IDS } from '../../src/components/SectionPartners/constants';

export function buildStoryOptions(props?: Record<string, unknown>, story = 'playground'): StorybookUrlOptions {
  return {
    category: 'site',
    group: 'section',
    name: 'sectionpartners',
    story,
    props,
    globals: { theme: 'light', brand: 'siteGreen', density: 'comfort', language: 'ru-RU' },
  };
}
