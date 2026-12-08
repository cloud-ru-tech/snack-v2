import { HeroWebinar } from '@ds/site-hero';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { WEBINAR } from '../fixtures';

const meta: Meta<typeof HeroWebinar> = {
  title: 'Site/Hero/HeroWebinar/Tests/Actions',
  component: HeroWebinar,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    ...WEBINAR,
    speakers: [...WEBINAR.speakers, { name: 'Алексей Иванов', description: 'Архитектор' }],
    pageActions: { onSavedChange: fn() },
    sticky: false,
  },
};

export default meta;
type Story = StoryObj<typeof HeroWebinar>;

export const Actions: Story = {
  tags: ['test', '!dev'],
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await step('Закладка переключается с клавиатуры', async () => {
      const bookmark = canvas.getByRole('button', { name: 'Добавить в закладки' });
      bookmark.focus();
      await userEvent.keyboard('{Enter}');
      await expect(bookmark).toHaveAttribute('aria-pressed', 'true');
      await expect(args.pageActions?.onSavedChange).toHaveBeenCalledWith(true);
    });
    await step('Список спикеров открывается по Enter и закрывается по Escape', async () => {
      const speakers = canvas.getByRole('button', { name: '2 спикера' });
      speakers.focus();
      await userEvent.keyboard('{Enter}');
      const list = await page.findByRole('list', { name: '2 спикера' });
      await expect(within(list).getByText('Алексей Иванов')).toBeVisible();
      await userEvent.keyboard('{Escape}');
      await expect(speakers).toHaveAttribute('aria-expanded', 'false');
    });
  },
};
