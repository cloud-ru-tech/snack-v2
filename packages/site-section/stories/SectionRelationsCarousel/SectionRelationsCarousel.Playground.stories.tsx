import { getSliderItemTestId } from '@ds/pagination';
import { CONTAINER, SectionRelationsCarousel } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';

import { RELATIONS_ITEMS } from '../../demos/examples/SectionRelationsCarousel';

const meta: Meta<typeof SectionRelationsCarousel> = {
  title: 'Site/Section/SectionRelationsCarousel',
  component: SectionRelationsCarousel,
  parameters: { layout: 'fullscreen' },
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  args: {
    container: CONTAINER.New,
    title: 'Материалы по теме',
    items: RELATIONS_ITEMS,
  },
  argTypes: {
    container: { control: 'radio', options: Object.values(CONTAINER) },
    title: { control: 'text' },
    titleTag: { control: 'select', options: ['h1', 'h2', 'h3', 'h4'] },
    items: { control: 'object' },
    loading: { control: 'boolean' },
  },
};

export default meta;
export const Playground: StoryObj<typeof SectionRelationsCarousel> = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nextPage = canvas.queryByTestId(getSliderItemTestId(2));

    if (nextPage) {
      await userEvent.click(nextPage);
      await expect(nextPage).toHaveAttribute('aria-current', 'true');
      await userEvent.click(canvas.getByTestId(getSliderItemTestId(1)));
    }
  },
};

export const Loading: StoryObj<typeof SectionRelationsCarousel> = {
  args: { items: [], loading: true },
  tags: ['dev', 'test'],
};
