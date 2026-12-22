import { Button } from '@ds/button';
import { Hero } from '@ds/site-hero';
import { Meta, StoryObj } from '@storybook/react';
import { MouseEvent } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import styles from '../styles.module.scss';

const onPrimaryClick = fn();
const onDisabledClick = fn();
const onLinkClick = fn((event: MouseEvent<HTMLElement>) => event.preventDefault());

const meta: Meta<typeof Hero> = {
  title: 'Site/Hero/Tests/Interaction',
  component: Hero,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof Hero>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  globals: { language: 'ru-RU' },
  args: {
    title: 'Управление сервисом',
    pageActions: { saved: false, onSavedChange: fn() },
  },
  render: ({ title, pageActions }) => (
    <Hero
      title={title}
      pageActions={pageActions}
      layout='centered'
      colorScheme='light'
      primaryAction={{ label: 'Подключить', onClick: onPrimaryClick }}
      secondaryAction={{ label: 'Изменить тариф', href: '#change-plan', disabled: true, onClick: onDisabledClick }}
      breadcrumbs={[
        { id: 'catalog', label: 'Каталог', href: '#catalog', onClick: onLinkClick },
        { id: 'service', label: 'Сервис' },
      ]}
      navBar={
        <nav className={styles.nav} aria-label='Разделы'>
          <Button as='a' href='#details' label='Подробнее' size='l' />
        </nav>
      }
    />
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const bookmark = canvas.getByRole('button', { name: 'Добавить в закладки' });
    const primary = canvas.getByRole('button', { name: 'Подключить' });
    const disabledLink = canvas.getByRole('link', { name: 'Изменить тариф' });
    const navLink = canvas.getByRole('link', { name: 'Подробнее' });
    const crumb = await canvas.findByRole('link', { name: 'Каталог' });
    onPrimaryClick.mockClear();
    onDisabledClick.mockClear();
    onLinkClick.mockClear();

    await step('Переход по крошке и действие с клавиатуры', async () => {
      crumb.focus();
      await userEvent.keyboard('{Enter}');
      await expect(onLinkClick).toHaveBeenCalledOnce();
      await userEvent.tab();
      await expect(bookmark).toHaveFocus();
      await userEvent.tab();
      await expect(primary).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(onPrimaryClick).toHaveBeenCalledOnce();
    });
    await step('Tab пропускает отключенную ссылку', async () => {
      await userEvent.tab();
      await expect(navLink).toHaveFocus();
      await expect(disabledLink).toHaveAttribute('aria-disabled', 'true');
      await expect(disabledLink).not.toHaveAttribute('href');
    });
    await step('Отключенная ссылка сохраняет адрес при клике', async () => {
      const location = canvasElement.ownerDocument.location;
      const hash = location.hash;
      await userEvent.click(disabledLink, { pointerEventsCheck: 0 });
      await expect(location.hash).toBe(hash);
      await expect(onDisabledClick).not.toHaveBeenCalled();
    });
    await step('Enter запрашивает добавление закладки, кнопка ждёт обновления saved', async () => {
      bookmark.focus();
      await userEvent.keyboard('{Enter}');
      await expect(args.pageActions?.onSavedChange).toHaveBeenCalledOnce();
      await expect(args.pageActions?.onSavedChange).toHaveBeenCalledWith(true);
      await expect(bookmark).toHaveAttribute('aria-pressed', 'false');
      await expect(bookmark).toHaveAccessibleName('Добавить в закладки');
    });
  },
};
