import { TEST_IDS as MEDIA_TEST_IDS } from '@ds/site-media';
import { CONTAINER, SectionContentTabs } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { TAB_ITEMS } from '../../SectionContent/fixtures';
import { TEST_IDS } from '../../SectionContent/testIds';

const onTabClick = fn();
const onButtonClick = fn();

const meta: Meta<typeof SectionContentTabs> = {
  title: 'Site/Section/SectionContentTabs/Tests/Interaction',
  component: SectionContentTabs,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    container: CONTAINER.New,
    items: TAB_ITEMS.map(item => ({ ...item, onClick: onTabClick })),
    defaultValue: 'data',
    onChange: fn(),
    button: { label: 'Подробнее', onClick: onButtonClick },
    'data-test-id': TEST_IDS.sectionContentTabs,
  },
};

export default meta;
type Story = StoryObj<typeof SectionContentTabs>;

const tabTestId = (value: string) => `${TEST_IDS.contentTabPrefix}-${value}`;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: args => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>
          Стрелка переводит фокус на соседнюю вкладку. Enter или щелчок выбирает вкладку и показывает её медиа. По Tab
          фокус переходит на кнопку под вкладками.
        </DemoHint>
        <SectionContentTabs {...args} />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const infrastructureTab = canvas.getByTestId(tabTestId('infrastructure'));
    const dataTab = canvas.getByTestId(tabTestId('data'));
    const panel = canvas.getByTestId(TEST_IDS.contentTabPanel);

    await step('initial: defaultValue selects the tab and labels the panel', async () => {
      await expect(dataTab).toHaveAttribute('aria-selected', 'true');
      await expect(panel).toHaveAttribute('aria-label', 'Данные');
      await expect(within(panel).getByTestId(MEDIA_TEST_IDS.root)).toBeVisible();
    });

    await step('click: selects the tab, calls onChange and the tab onClick', async () => {
      await userEvent.click(infrastructureTab);
      await expect(infrastructureTab).toHaveAttribute('aria-selected', 'true');
      await expect(args.onChange).toHaveBeenCalledWith('infrastructure');
      await expect(onTabClick).toHaveBeenCalledTimes(1);
      await expect(panel).toHaveAttribute('aria-label', 'Создание инфраструктуры');
      await expect(within(panel).getByTestId(TEST_IDS.image)).toBeVisible();
      await expect(within(panel).queryByTestId(MEDIA_TEST_IDS.root)).toBeNull();
    });

    await step('keyboard: arrow moves focus, Enter selects', async () => {
      const orientation = canvas.getByTestId(TEST_IDS.contentTabs).getAttribute('aria-orientation');
      await userEvent.keyboard(orientation === 'vertical' ? '{ArrowDown}' : '{ArrowRight}');
      await expect(dataTab).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(args.onChange).toHaveBeenLastCalledWith('data');
      await expect(panel).toHaveAttribute('aria-label', 'Данные');
    });

    const button = canvas.getByTestId(TEST_IDS.actionButton);

    await step('click: button calls onClick', async () => {
      await userEvent.click(button);
      await expect(onButtonClick).toHaveBeenCalledTimes(1);
    });

    await step('keyboard: Tab from the tabs focuses the button, Enter calls onClick', async () => {
      // Вкладки — одна точка Tab (roving tabindex): следующий Tab уходит на кнопку.
      dataTab.focus();
      await userEvent.tab();
      await expect(button).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(onButtonClick).toHaveBeenCalledTimes(2);
    });
  },
};
