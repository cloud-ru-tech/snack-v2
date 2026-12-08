import { PARTNERS_TEST_IDS, SectionPartners, SectionPartnersProps } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoActions, DemoPage, DemoPanel } from '#storybook/components';

import { ALL_CASES_LINK, PARTNERS, SECTION_PROPS } from '../fixtures';

const [first, second, third] = PARTNERS;

const meta: Meta<typeof SectionPartners> = {
  title: 'Site/Section/SectionPartners/Tests/Interaction',
  component: SectionPartners,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { ...SECTION_PROPS, autoPlayInterval: 0, defaultValue: third.value, onChange: fn() },
  decorators: [
    Story => (
      <DemoPage>
        <DemoPanel width='fluid'>
          <Story />
        </DemoPanel>
      </DemoPage>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SectionPartners>;

function ItemsExample({ items, ...props }: SectionPartnersProps) {
  const [visibleItems, setVisibleItems] = useState(items);
  return (
    <>
      <SectionPartners {...props} items={visibleItems} />
      <DemoActions>
        <button type='button' onClick={() => setVisibleItems(items.filter(item => item.value !== second.value))}>
          Скрыть второй кейс
        </button>
        <button type='button' onClick={() => setVisibleItems([])}>
          Очистить список
        </button>
        <button type='button' onClick={() => setVisibleItems(items)}>
          Вернуть все кейсы
        </button>
      </DemoActions>
    </>
  );
}

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: args => <ItemsExample {...args} />,
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = (name: string) => canvas.getByRole('button', { name });
    const panel = within(canvas.getByTestId(PARTNERS_TEST_IDS.panel));

    await step('defaultValue выбирает кейс с подписью ссылки из локали', async () => {
      await expect(button(third.logo.alt)).toHaveAttribute('aria-pressed', 'true');
      await expect(panel.getByText(third.quote)).toBeVisible();
      await expect(panel.getByRole('link', { name: 'Смотреть кейс' })).toHaveAttribute('href', third.caseLink?.href);
      await expect(args.onChange).not.toHaveBeenCalled();
    });

    await step('Щелчок меняет цитату и иллюстрацию', async () => {
      await userEvent.click(button(first.logo.alt));
      await expect(button(third.logo.alt)).toHaveAttribute('aria-pressed', 'false');
      await expect(button(first.logo.alt)).toHaveAttribute('aria-pressed', 'true');
      await expect(panel.getByRole('mark')).toHaveTextContent('выдерживает 150 000 пользователей в день');
      await expect(panel.getByRole('img', { name: first.image.alt })).toHaveAttribute('src', first.image.src);
      await expect(args.onChange).toHaveBeenLastCalledWith(first.value);
    });

    await step('Tab переводит фокус, Enter выбирает партнёра', async () => {
      await userEvent.tab();
      await expect(button(second.logo.alt)).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(button(second.logo.alt)).toHaveAttribute('aria-pressed', 'true');
      await expect(panel.getByText(second.quote)).toBeVisible();
      const link = panel.getByRole('link', { name: 'Смотреть кейс' });
      await expect(link).toHaveAttribute('href', second.caseLink?.href);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(args.onChange).toHaveBeenLastCalledWith(second.value);
    });

    await step('После удаления выбранного кейса остаётся первый доступный', async () => {
      await userEvent.click(button('Скрыть второй кейс'));
      await expect(button(first.logo.alt)).toHaveAttribute('aria-pressed', 'true');
      await userEvent.click(button('Вернуть все кейсы'));
      await expect(button(second.logo.alt)).toHaveAttribute('aria-pressed', 'false');
      await expect(panel.getByRole('mark')).toBeVisible();
    });

    await step('При пустом списке сохраняется ссылка на все кейсы', async () => {
      await userEvent.click(button('Очистить список'));
      await expect(canvas.queryByTestId(PARTNERS_TEST_IDS.panel)).not.toBeInTheDocument();
      await expect(canvas.queryByTestId(PARTNERS_TEST_IDS.logos)).not.toBeInTheDocument();
      await expect(canvas.getByRole('link', { name: ALL_CASES_LINK.title })).toHaveAttribute(
        'href',
        ALL_CASES_LINK.href,
      );
      await userEvent.click(button('Вернуть все кейсы'));
      await expect(button(first.logo.alt)).toHaveAttribute('aria-pressed', 'true');
      await expect(args.onChange).toHaveBeenCalledTimes(2);
    });
  },
};

function ControlledExample(props: SectionPartnersProps) {
  const [value, setValue] = useState(first.value);
  return (
    <>
      <label>
        Значение от родителя
        <select value={value} onChange={event => setValue(event.target.value)}>
          {props.items.map(item => (
            <option key={item.value} value={item.value}>
              {item.logo.alt}
            </option>
          ))}
        </select>
      </label>
      <SectionPartners {...props} value={value} />
    </>
  );
}

export const Controlled: Story = {
  tags: ['test', 'dev'],
  render: args => <ControlledExample {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const firstLogo = canvas.getByRole('button', { name: first.logo.alt });
    const secondLogo = canvas.getByRole('button', { name: second.logo.alt });
    await userEvent.click(secondLogo);
    await expect(args.onChange).toHaveBeenCalledWith(second.value);
    await expect(firstLogo).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByRole('mark')).toBeVisible();

    await userEvent.selectOptions(canvas.getByRole('combobox', { name: 'Значение от родителя' }), second.value);
    await expect(secondLogo).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByText(second.quote)).toBeVisible();
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  },
};
