import { NavBar, NavBarProps } from '@ds/site-navbar';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

// Якорные переходы проверяются в E2E на странице с целевыми разделами.
const onItemClick = fn<NonNullable<NavBarProps['onItemClick']>>((_id, event) => event.preventDefault());
const items = [
  { id: 'overview', label: 'Обзор' },
  { id: 'archive', label: 'Архив', disabled: true },
  { id: 'prices', label: 'Стоимость' },
];

const meta: Meta<typeof NavBar> = {
  title: 'Site/NavBar/Tests/Interaction',
  component: NavBar,
  args: { items, onItemClick },
};

export default meta;
type Story = StoryObj<typeof NavBar>;

export const Uncontrolled: Story = {
  tags: ['test', 'dev'],
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole('link', { name: 'Обзор' });
    const archive = canvas.getByRole('link', { name: 'Архив' });
    const prices = canvas.getByRole('link', { name: 'Стоимость' });
    onItemClick.mockClear();
    await step('При первом показе выбран обзор', async () => {
      await expect(overview).toHaveAttribute('aria-current', 'location');
      await expect(prices).not.toHaveAttribute('aria-current');
    });
    await step('Tab пропускает недоступный пункт, Enter выбирает следующий', async () => {
      overview.focus();
      await userEvent.tab();
      await expect(prices).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(prices).toHaveAttribute('aria-current', 'location');
      await expect(args.onItemClick).toHaveBeenCalledWith('prices', expect.anything());
      await expect(args.onItemClick).toHaveBeenCalledTimes(1);
    });
    await step('Недоступный пункт пропускает нажатие', async () => {
      await expect(archive).toHaveAttribute('aria-disabled', 'true');
      await expect(archive).not.toHaveAttribute('href');
      await userEvent.click(archive, { pointerEventsCheck: 0 });
      await expect(args.onItemClick).toHaveBeenCalledTimes(1);
      await expect(prices).toHaveAttribute('aria-current', 'location');
    });
  },
};

export const Controlled: Story = {
  tags: ['test', 'dev'],
  args: { activeId: 'prices' },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole('link', { name: 'Обзор' });
    const prices = canvas.getByRole('link', { name: 'Стоимость' });
    onItemClick.mockClear();
    await step('activeId задаёт текущий пункт до следующего обновления пропсов', async () => {
      await expect(prices).toHaveAttribute('aria-current', 'location');
      await userEvent.click(overview);
      await expect(args.onItemClick).toHaveBeenCalledWith('overview', expect.anything());
      await expect(overview).not.toHaveAttribute('aria-current');
      await expect(prices).toHaveAttribute('aria-current', 'location');
    });
  },
};
