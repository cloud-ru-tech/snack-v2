import { CASE_CAROUSEL_TEST_IDS, CONTAINER, SectionCaseCarousel } from '@ds/site-section';
import { SECTION_TITLE_TAG } from '@ds/site-section-title';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { CASE_ITEMS } from '../../demos/examples/SectionCaseCarousel';

const meta: Meta<typeof SectionCaseCarousel> = {
  title: 'Site/Section/SectionCaseCarousel',
  component: SectionCaseCarousel,
  parameters: { layout: 'fullscreen' },
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  args: {
    container: CONTAINER.New,
    title: 'Кейсы клиентов',
    items: CASE_ITEMS,
    'data-test-id': CASE_CAROUSEL_TEST_IDS.root,
  },
  argTypes: {
    container: { control: 'radio', options: Object.values(CONTAINER) },
    titleTag: { control: 'select', options: Object.values(SECTION_TITLE_TAG) },
    items: { control: 'object' },
  },
};

export default meta;

export const Playground: StoryObj<typeof SectionCaseCarousel> = {
  tags: ['dev', 'test'],
  play: async ({ args, canvasElement }) => {
    const section = within(canvasElement).queryByTestId(args['data-test-id'] ?? CASE_CAROUSEL_TEST_IDS.root);
    if (args.items.length || args.loading) {
      await expect(section).toBeVisible();
    } else {
      await expect(section).not.toBeInTheDocument();
    }
  },
};
