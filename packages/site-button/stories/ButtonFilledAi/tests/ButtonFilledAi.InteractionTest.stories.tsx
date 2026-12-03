import { ButtonFilledAi } from '@ds/site-button';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

const clicked = fn();
const meta: Meta<typeof ButtonFilledAi> = {
  title: 'Site/Button/ButtonFilledAi/tests/Interaction',
  component: ButtonFilledAi,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  render: () => (
    <>
      <ButtonFilledAi onClick={clicked} />
      <ButtonFilledAi label='Отключена' disabled onClick={clicked} />
      <ButtonFilledAi label='Отключённая ссылка' href='#disabled' disabled onClick={clicked} />
    </>
  ),
};
export default meta;
export const InteractionTest: StoryObj<typeof ButtonFilledAi> = {
  tags: ['test'],
  play: async ({ canvasElement }) => {
    clicked.mockClear();
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Рассчитать в консоли' });
    await userEvent.click(button);
    await expect(clicked).toHaveBeenCalledTimes(1);
    await userEvent.keyboard('{Enter}');
    await expect(clicked).toHaveBeenCalledTimes(2);
    await userEvent.click(canvas.getByText('Отключена'));
    await userEvent.click(canvas.getByText('Отключённая ссылка'));
    await expect(clicked).toHaveBeenCalledTimes(2);
  },
};
