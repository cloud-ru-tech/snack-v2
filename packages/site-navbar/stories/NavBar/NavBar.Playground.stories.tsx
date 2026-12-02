import { NavBar, NavBarProps } from '@ds/site-navbar';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { SECTIONS, withIcons } from './fixtures';
import styles from './styles.module.scss';

type StoryArgs = NavBarProps & { showIcon: boolean };

const meta: Meta<StoryArgs> = {
  title: 'Site/NavBar',
  component: NavBar,
  parameters: { layout: 'fullscreen' },
  args: {
    items: SECTIONS,
    'aria-label': 'Разделы Evolution Compute',
    sticky: true,
    topOffset: 0,
    showIcon: true,
  },
  argTypes: {
    items: { control: 'object' },
    activeId: { control: 'text' },
    defaultActiveId: { control: 'text' },
    showIcon: { name: '[Stories] Иконка у вопросов', control: 'boolean' },
    topOffset: { control: 'number', if: { arg: 'sticky', truthy: true } },
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Playground: Story = {
  tags: ['test', 'dev'],
  render: ({ showIcon, items, ...args }) => (
    <main>
      <header>
        <h1>Evolution Compute</h1>
        <NavBar {...args} items={showIcon ? withIcons(items) : items} />
      </header>
      {items.map(item => (
        <section key={item.id} id={item.id} className={styles.section}>
          <h2>{item.label}</h2>
        </section>
      ))}
    </main>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('navigation')).toBeVisible();
  },
};
