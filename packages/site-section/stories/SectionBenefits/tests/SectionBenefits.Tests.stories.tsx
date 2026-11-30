import { APPEARANCE } from '@ds/site-card-feature';
import { BENEFITS_TEST_IDS, SectionBenefits } from '@ds/site-section';
import { StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { CARD_VARIANTS, ITEMS, TABS, withStoryIcons } from '../fixtures';
import { settings, StoryProps } from '../storySettings';

const meta = { ...settings, title: 'Site/Section/SectionBenefits/Tests' };

export default meta;
type Story = StoryObj<StoryProps>;

const onMoreClick = fn();

export const TabsInteraction: Story = {
  tags: ['test', '!dev'],
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tabs = within(canvas.getByTestId(BENEFITS_TEST_IDS.tabs)).getAllByRole('tab');

    await expect(canvas.getAllByTestId(BENEFITS_TEST_IDS.card)).toHaveLength(9);
    await userEvent.click(tabs[1]);
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    await expect(args.onTabBarChange).toHaveBeenCalledWith(TABS[1].value);

    await userEvent.keyboard('{ArrowRight}{Enter}');
    await expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
  },
};

export const WithoutTabs: Story = { tags: ['dev', 'test'], args: { tabBarItems: undefined } };

function ControlledRender({ showIcons, ...args }: StoryProps) {
  const [value, setValue] = useState(TABS[0].value);

  const items = value === TABS[0].value ? ITEMS : ITEMS.slice(0, 2);

  return (
    <SectionBenefits {...args} items={withStoryIcons(items, showIcons)} tabBarValue={value} onTabBarChange={setValue} />
  );
}

export const ControlledTabs: Story = {
  tags: ['dev', 'test'],
  render: args => <ControlledRender {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('tab', { name: TABS[1].label }));
    await expect(canvas.getAllByTestId(BENEFITS_TEST_IDS.card)).toHaveLength(2);
  },
};

function ChangingTabsRender({ showIcons, ...args }: StoryProps) {
  const [includeSecond, setIncludeSecond] = useState(true);
  const [category, setCategory] = useState(TABS[0].value);
  return (
    <>
      <button type='button' onClick={() => setIncludeSecond(!includeSecond)}>
        Переключить доступность второй вкладки
      </button>
      <SectionBenefits
        {...args}
        tabBarItems={includeSecond ? TABS : TABS.filter(tab => tab.value !== TABS[1].value)}
        items={withStoryIcons(category === TABS[0].value ? ITEMS : ITEMS.slice(0, 2), showIcons)}
        onTabBarChange={setCategory}
      />
    </>
  );
}

export const ChangingTabs: Story = {
  tags: ['test', '!dev'],
  render: args => <ChangingTabsRender {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('button', { name: 'Переключить доступность второй вкладки' });
    await userEvent.click(canvas.getByRole('tab', { name: TABS[1].label }));
    await expect(canvas.getAllByTestId(BENEFITS_TEST_IDS.card)).toHaveLength(2);
    await userEvent.click(toggle);
    await expect(canvas.getByRole('tab', { selected: true })).toHaveTextContent(TABS[0].label);
    await expect(canvas.getAllByTestId(BENEFITS_TEST_IDS.card)).toHaveLength(ITEMS.length);
    await userEvent.click(toggle);
    await expect(canvas.getByRole('tab', { selected: true })).toHaveTextContent(TABS[0].label);
    await userEvent.click(canvas.getByRole('tab', { name: TABS[1].label }));
    await expect(canvas.getAllByTestId(BENEFITS_TEST_IDS.card)).toHaveLength(2);
  },
};

export const CardVariants: Story = {
  tags: ['dev', 'test'],
  args: { items: CARD_VARIANTS, tabBarItems: undefined },
};

export const RichDescription: Story = {
  tags: ['dev', 'test'],
  args: {
    tabBarItems: undefined,
    showIcons: false,
    items: [
      {
        id: 'private-cloud',
        title: 'Частное облако',
        description:
          '<p><a href="/solutions/chastnoye-oblako">Подробнее про частное облако</a></p>' +
          '<ul><li>Вычислительные ресурсы</li></ul><ul><li>Хранилище</li></ul>',
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const card = within(within(canvasElement).getByTestId(BENEFITS_TEST_IDS.card));
    await expect(card.getByRole('link', { name: 'Подробнее про частное облако' })).toHaveAttribute(
      'href',
      '/solutions/chastnoye-oblako',
    );
    await expect(card.getAllByRole('list')).toHaveLength(2);
  },
};

export const Plain: Story = {
  tags: ['dev', 'test'],
  args: { items: CARD_VARIANTS, appearance: APPEARANCE.Plain, columns: 2, tabBarItems: undefined },
};

export const Empty: Story = {
  tags: ['dev', 'test'],
  args: { items: [], emptyState: 'Преимущества появятся здесь', tabBarItems: undefined },
};

export const WithMoreButton: Story = {
  tags: ['dev', 'test'],
  args: { items: ITEMS.slice(0, 3), moreButton: { label: 'Все преимущества', onClick: onMoreClick } },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Все преимущества' }));
    await expect(onMoreClick).toHaveBeenCalledOnce();
  },
};

export const LongContent: Story = {
  tags: ['dev', 'test'],
  args: {
    items: ITEMS.slice(0, 4).map((item, index) => ({
      ...item,
      title: index === 0 ? 'ОченьДлинноеНазваниеПреимуществаБезПробеловДляПроверкиПереноса' : item.title,
      description: index === 1 ? item.description?.repeat(8) : item.description,
    })),
  },
};
