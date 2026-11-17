import { ORIENTATION, TabsSegmented, VerticalTabsSegmentedItem } from '@ds/site-tabs-segmented';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { ITEMS_WITH_DISABLED, RICH_ITEMS } from '../fixtures';
import styles from '../styles.module.scss';
import { TEST_IDS } from '../testIds';

const onItemClick = fn();
const onVerticalChange = fn();
const onLinkClick = fn();

const VERTICAL_ITEMS: VerticalTabsSegmentedItem[] = [
  ...RICH_ITEMS.map(item => ({
    ...item,
    'data-test-id': `${TEST_IDS.verticalItemPrefix}-${item.value}`,
    link: { onClick: onLinkClick },
  })),
  {
    value: 'archive',
    label: 'Архив',
    disabled: true,
    link: { href: '#archive', onClick: onLinkClick },
    'data-test-id': `${TEST_IDS.verticalItemPrefix}-archive`,
  },
];

const meta: Meta<typeof TabsSegmented> = {
  title: 'Site/TabsSegmented/Tests/Interaction',
  component: TabsSegmented,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    items: ITEMS_WITH_DISABLED.map(item => ({ ...item, onClick: onItemClick })),
    onChange: fn(),
    'data-test-id': TEST_IDS.root,
  },
};

export default meta;
type Story = StoryObj<typeof TabsSegmented>;

const itemId = (value: string) => `${TEST_IDS.itemPrefix}-${value}`;
const verticalItemId = (value: string) => `${TEST_IDS.verticalItemPrefix}-${value}`;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: args => (
    <DemoPage>
      <DemoPanel>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>
          Выбор кликом, фокус стрелками по направлению ряда и Home/End, выбор Enter; недоступная вкладка пропускается. У
          вертикального ряда выбранная вкладка раскрывает описание и ссылку.
        </DemoHint>
        <DemoActions align='start'>
          <div className={styles.demo}>
            <TabsSegmented {...args} />
            <div className={styles.sideMenu}>
              <TabsSegmented
                items={VERTICAL_ITEMS}
                orientation={ORIENTATION.Vertical}
                defaultValue='archive'
                onChange={onVerticalChange}
                data-test-id={TEST_IDS.verticalRoot}
              />
            </div>
          </div>
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByTestId(itemId('infrastructure'));
    const second = canvas.getByTestId(itemId('data'));
    const third = canvas.getByTestId(itemId('ai'));
    const disabled = canvas.getByTestId(itemId('archive'));

    await step('initial: first item is selected', async () => {
      await expect(first).toHaveAttribute('aria-selected', 'true');
      await expect(second).toHaveAttribute('aria-selected', 'false');
    });

    await step('click: selects the item, calls onChange and item onClick', async () => {
      await userEvent.click(second);
      await expect(second).toHaveAttribute('aria-selected', 'true');
      await expect(first).toHaveAttribute('aria-selected', 'false');
      await expect(args.onChange).toHaveBeenLastCalledWith('data');
      await expect(onItemClick).toHaveBeenCalledTimes(1);
    });

    await step('click: the selected item does not call onChange again', async () => {
      await userEvent.click(second);
      await expect(args.onChange).toHaveBeenCalledTimes(1);
      await expect(onItemClick).toHaveBeenCalledTimes(2);
    });

    await step('keyboard: only the selected item is in the Tab order', async () => {
      await expect(second).toHaveAttribute('tabindex', '0');
      await expect(first).toHaveAttribute('tabindex', '-1');
      await expect(third).toHaveAttribute('tabindex', '-1');
    });

    await step('keyboard: ArrowRight moves focus, Enter selects', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await expect(third).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(third).toHaveAttribute('aria-selected', 'true');
      await expect(args.onChange).toHaveBeenLastCalledWith('ai');
    });

    await step('keyboard: arrows skip the disabled item and wrap around', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await expect(first).toHaveFocus();
      await userEvent.keyboard('{ArrowLeft}');
      await expect(third).toHaveFocus();
    });

    await step('keyboard: Home and End focus the first and the last enabled item', async () => {
      await userEvent.keyboard('{Home}');
      await expect(first).toHaveFocus();
      await userEvent.keyboard('{End}');
      await expect(third).toHaveFocus();
    });

    await step('disabled item is not selectable', async () => {
      await expect(disabled).toBeDisabled();
      await userEvent.click(disabled, { pointerEventsCheck: 0 });
      await expect(disabled).toHaveAttribute('aria-selected', 'false');
      await expect(args.onChange).toHaveBeenCalledTimes(2);
    });

    const vertical = canvas.getByTestId(TEST_IDS.verticalRoot);
    const vFirst = canvas.getByTestId(verticalItemId('infrastructure'));
    const vSecond = canvas.getByTestId(verticalItemId('data'));
    const vThird = canvas.getByTestId(verticalItemId('ai'));

    await step('vertical: the selected disabled item cannot open its link', async () => {
      const archive = canvas.getByTestId(verticalItemId('archive'));
      const link = within(vertical).getByTestId(TEST_IDS.itemLink);
      await expect(archive).toHaveAttribute('aria-selected', 'true');
      await expect(link).toBeDisabled();
      await expect(link).not.toHaveAttribute('href');
      link.focus();
      await expect(link).not.toHaveFocus();
      await userEvent.click(link, { pointerEventsCheck: 0 });
      await expect(onLinkClick).not.toHaveBeenCalled();
    });

    await step('vertical: only the selected item shows description and link', async () => {
      await userEvent.click(vFirst);
      await expect(vertical).toHaveAttribute('aria-orientation', 'vertical');
      await expect(vFirst).toHaveAttribute('aria-selected', 'true');
      await expect(within(vertical).getAllByTestId(TEST_IDS.itemDescription)).toHaveLength(1);
      await expect(within(vertical).getAllByTestId(TEST_IDS.itemLink)).toHaveLength(1);
      const descriptionId = vFirst.getAttribute('aria-describedby');
      await expect(within(vertical).getByTestId(TEST_IDS.itemDescription)).toHaveAttribute('id', descriptionId);
    });

    await step('vertical keyboard: ArrowDown and ArrowUp move focus, Enter selects', async () => {
      vFirst.focus();
      await userEvent.keyboard('{ArrowDown}');
      await expect(vSecond).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}');
      await expect(vSecond).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(vSecond).toHaveAttribute('aria-selected', 'true');
      await expect(onVerticalChange).toHaveBeenLastCalledWith('data');
      await expect(vSecond).toHaveAttribute('aria-describedby');
      await expect(vFirst).not.toHaveAttribute('aria-describedby');
      await userEvent.keyboard('{ArrowUp}');
      await expect(vFirst).toHaveFocus();
      await userEvent.keyboard('{ArrowUp}');
      await expect(vThird).toHaveFocus();
    });

    await step('vertical click: selects the item', async () => {
      await userEvent.click(vThird);
      await expect(vThird).toHaveAttribute('aria-selected', 'true');
      await expect(onVerticalChange).toHaveBeenLastCalledWith('ai');
    });

    await step('vertical link: click calls link onClick and keeps the selection', async () => {
      const link = within(vertical).getByTestId(TEST_IDS.itemLink);
      await userEvent.click(link);
      await expect(onLinkClick).toHaveBeenCalledTimes(1);
      await expect(vThird).toHaveAttribute('aria-selected', 'true');
      await expect(onVerticalChange).toHaveBeenCalledTimes(3);
    });

    await step('vertical link: arrows on the link do not move focus between tabs', async () => {
      const link = within(vertical).getByTestId(TEST_IDS.itemLink);
      link.focus();
      await userEvent.keyboard('{ArrowDown}');
      await expect(link).toHaveFocus();
    });
  },
};
