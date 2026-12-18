import { getSliderItemTestId } from '@ds/pagination';
import { SectionCaseCarousel } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { MouseEvent } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { CASE_ITEMS } from '../../../demos/examples/SectionCaseCarousel';

const onClick = fn((event: MouseEvent<HTMLAnchorElement>) => event.preventDefault());

const meta: Meta<typeof SectionCaseCarousel> = {
  title: 'Site/Section/SectionCaseCarousel/Tests/Interaction',
  component: SectionCaseCarousel,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    container: 'new',
    title: 'Кейсы клиентов',
    items: [{ ...CASE_ITEMS[0], onClick }, ...CASE_ITEMS.slice(1)],
  },
  render: args => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <SectionCaseCarousel {...args} />
      </DemoPanel>
    </DemoPage>
  ),
};

export default meta;

export const InteractionTest: StoryObj<typeof SectionCaseCarousel> = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByTestId(CASE_ITEMS[0]['data-test-id']);
    const second = canvas.getByTestId(CASE_ITEMS[1]['data-test-id']);
    const page = (index: number) => canvas.getByTestId(getSliderItemTestId(index));

    await step('Ссылка передаёт событие при нажатии мышью и клавишей Enter', async () => {
      onClick.mockClear();
      await userEvent.click(first);
      await expect(first).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(onClick).toHaveBeenCalledTimes(2);
    });

    await step('При смене страницы скрытая карточка теряет фокус клавиатуры', async () => {
      await userEvent.click(page(2));
      await expect(page(2)).toHaveAttribute('aria-current', 'true');
      first.focus();
      await expect(first).not.toHaveFocus();
      second.focus();
      await expect(second).toHaveFocus();
      await userEvent.click(page(1));
      first.focus();
      await expect(first).toHaveFocus();
    });
  },
};
