import { PERSONAL_MANAGER_TEST_IDS, SectionPersonalManager } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { MouseEvent } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { ITEMS, MANAGER, PROMO } from '../../../demos/examples/PersonalManager';

const onClick = fn((event: MouseEvent<HTMLElement>) => event.preventDefault());

const meta: Meta<typeof SectionPersonalManager> = {
  title: 'Site/Section/SectionPersonalManager/Tests/Interaction',
  component: SectionPersonalManager,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    container: 'new',
    title: 'Персональный менеджер',
    manager: MANAGER,
    items: ITEMS,
    promo: { ...PROMO, title: 'Получить консультацию', onClick },
  },
};

export default meta;
type Story = StoryObj<typeof SectionPersonalManager>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  play: async ({ canvasElement, step }) => {
    const promo = within(canvasElement).getByTestId(PERSONAL_MANAGER_TEST_IDS.promo);
    onClick.mockClear();

    await step('Обработчик получает событие ссылки и отменяет переход', async () => {
      await userEvent.click(promo);
      await expect(onClick).toHaveBeenCalledTimes(1);
      await expect(onClick.mock.calls[0][0].defaultPrevented).toBe(true);
    });
    await step('Консультация доступна с клавиатуры', async () => {
      promo.focus();
      await expect(promo).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(onClick).toHaveBeenCalledTimes(2);
    });
  },
};
