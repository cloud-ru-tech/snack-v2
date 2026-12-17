import { resolve } from 'path';

import type { Page } from '@playwright/test';

import { StorybookUrlOptions, StoryRef } from '#playwright-tooling/utils';

export { PERSONAL_MANAGER_TEST_IDS as TEST_IDS } from '../../src/constants';

export async function serveManagerReact(page: Page) {
  for (const name of ['react', 'react-dom']) {
    await page.route(`https://unpkg.com/${name}@*/umd/${name}.production.min.js`, route =>
      route.fulfill({
        path: resolve('node_modules', name, 'umd', `${name}.production.min.js`),
        contentType: 'application/javascript',
      }),
    );
  }
}

export const STORIES = {
  playground: { name: 'sectionpersonalmanager', group: 'section', story: 'playground' },
  withSectionTitle: { name: 'sectionpersonalmanager', group: 'section', story: 'with-section-title' },
  interaction: { name: 'sectionpersonalmanager-tests-interaction', group: 'section', story: 'interaction-test' },
  visualMatrix: { name: 'sectionpersonalmanager', group: 'section', story: 'visual-matrix' },
} satisfies Record<string, StoryRef>;

export function buildStoryOptions(
  props?: Record<string, unknown>,
  story: StoryRef = STORIES.playground,
): StorybookUrlOptions {
  return {
    category: 'site',
    ...story,
    props,
    globals: { theme: 'light', brand: 'siteGreen', density: 'comfort', language: 'ru-RU' },
  };
}
