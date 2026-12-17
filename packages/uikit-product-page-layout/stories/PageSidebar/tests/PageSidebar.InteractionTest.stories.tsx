import { Button } from '@ds/button';
import { getBaseItemTestId, TEST_IDS as LIST_TEST_IDS } from '@ds/list';
import { TEST_IDS as SEARCH_TEST_IDS } from '@ds/search';
import { PageSidebar, SidebarItem, TEST_IDS as LAYOUT_TEST_IDS } from '@ds/uikit-product-page-layout';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { SIDEBAR_FOOTER_ITEMS, SIDEBAR_HEADER_TITLE, SIDEBAR_ITEMS } from '../../demoData';
import styles from '../../styles.module.scss';
import { TEST_IDS } from '../../testIds';

const meta: Meta<typeof PageSidebar> = {
  title: 'Uikit Product/PageLayout/PageSidebar/Tests/Interaction',
  component: PageSidebar,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { onSelect: fn() },
};

export default meta;
type Story = StoryObj<typeof PageSidebar>;

const OPEN_SERVICE_ID = 'page-sidebar-open-service';
const LOAD_SERVICE_ID = 'page-sidebar-load-service';

const items: SidebarItem[] = [
  ...SIDEBAR_ITEMS,
  ...Array.from({ length: 20 }, (_, id) => ({ id: id + 1, label: `Сервис ${id + 1}`, href: `#service-${id + 1}` })),
  { id: 'servers', label: 'Серверы', href: '#servers' },
];

const loadedItems: SidebarItem[] = [...items, { id: 0, label: 'Сервис 0', href: '#service-0' }];

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: function ControlledSidebar({ onSelect }) {
    const [selected, setSelected] = useState<SidebarItem['id']>('overview');

    const [services, setServices] = useState(items);
    const footerItems = SIDEBAR_FOOTER_ITEMS.map(item => ({ ...item, onClick: () => setSelected(item.id) }));

    function handleSelect(id: SidebarItem['id']) {
      setSelected(id);
      onSelect?.(id);
    }

    return (
      <DemoPage>
        <DemoPanel>
          <DemoTitle>InteractionTest</DemoTitle>
          <DemoHint>Прокрутка к выбранному пункту после очистки и закрытия поиска.</DemoHint>
          <DemoActions align='center'>
            <div className={styles.sidebarFrame}>
              <PageSidebar
                items={services}
                footerItems={footerItems}
                header={SIDEBAR_HEADER_TITLE}
                selected={selected}
                onSelect={handleSelect}
                hasSearch
                defaultOpen
                data-test-id={TEST_IDS.pageSidebar.root}
              />
            </div>
          </DemoActions>
          <DemoActions align='center'>
            <Button label='Открыть сервис 0' onClick={() => setSelected(0)} data-test-id={OPEN_SERVICE_ID} />
            <Button
              label='Загрузить сервис 0'
              onClick={() => setServices(loadedItems)}
              data-test-id={LOAD_SERVICE_ID}
            />
          </DemoActions>
        </DemoPanel>
      </DemoPage>
    );
  },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId(TEST_IDS.pageSidebar.root);
    const sidebar = within(root);
    const toggle = () => userEvent.click(sidebar.getByTestId(LAYOUT_TEST_IDS.sidebarSearch.trigger));
    const input = () => sidebar.getByTestId(SEARCH_TEST_IDS.input);
    const itemById = (id: SidebarItem['id']) => sidebar.getByTestId(getBaseItemTestId(id));
    const expectItemInView = (id: SidebarItem['id']) =>
      waitFor(() => {
        const viewport = sidebar.getByTestId(LIST_TEST_IDS.listPrivateScroll).getBoundingClientRect();
        const item = itemById(id).getBoundingClientRect();
        expect(item.top).toBeGreaterThanOrEqual(viewport.top - 1);
        expect(item.bottom).toBeLessThanOrEqual(viewport.bottom + 1);
      });

    await step('Выбор пункта вызывает onSelect с его идентификатором', async () => {
      await userEvent.click(itemById('overview'));
      await expect(args.onSelect).toHaveBeenCalledWith('overview');
      await expect(root).toBeVisible();
    });

    await step('Поиск принимает пробел с клавиатуры и фильтрует пункты по полному запросу', async () => {
      await toggle();
      await userEvent.type(input(), 'Сервис');
      await userEvent.keyboard('[Space]1');

      await expect(input()).toHaveValue('Сервис 1');
      await expect(itemById(1)).toBeVisible();
      await expect(sidebar.queryByTestId(getBaseItemTestId(2))).toBeNull();
      await toggle();
    });

    await step('Выбор из результатов сохраняет запрос', async () => {
      await toggle();
      await userEvent.type(input(), 'Серве');
      await userEvent.click(itemById('servers'));
      await expect(args.onSelect).toHaveBeenLastCalledWith('servers');
      await expect(input()).toHaveValue('Серве');
    });

    await step('После очистки запроса выбранный пункт виден, фокус остаётся в поле', async () => {
      await userEvent.click(sidebar.getByTestId(SEARCH_TEST_IDS.clearButton));
      await expect(input()).toHaveFocus();
      await expect(input()).toHaveValue('');
      await expectItemInView('servers');
    });

    await step('После закрытия поиска выбранный пункт виден в полном списке', async () => {
      await userEvent.type(input(), 'Серве');
      await toggle();
      await expect(sidebar.queryByTestId(SEARCH_TEST_IDS.input)).toBeNull();
      await expectItemInView('servers');
    });

    await step('После закрытия поиска виден выбранный пункт «Сеть → Виртуальные сети → Маршруты»', async () => {
      await userEvent.click(itemById('storage'));
      await toggle();
      await userEvent.type(input(), 'Маршр');
      await userEvent.click(itemById('routes'));
      await toggle();

      await expect(itemById('network')).toHaveAttribute('aria-expanded', 'true');
      await expect(itemById('vpc')).toHaveAttribute('aria-expanded', 'true');
      await expect(itemById('routes')).toHaveAttribute('data-checked', 'true');
      await expectItemInView('routes');
      await expect(itemById('storage')).toHaveAttribute('aria-expanded', 'true');

      await userEvent.click(itemById('network'));
      await expect(itemById('network')).toHaveAttribute('aria-expanded', 'false');
    });

    await step('При переходе к ещё не загруженному пункту поиск сбрасывается после его появления', async () => {
      await toggle();
      await userEvent.type(input(), 'Серве');
      await userEvent.click(canvas.getByTestId(OPEN_SERVICE_ID));
      await expect(input()).toHaveValue('Серве');
      await userEvent.click(canvas.getByTestId(LOAD_SERVICE_ID));
      await expect(input()).toHaveValue('');
      await expectItemInView(0);
    });

    await step('Выбор закреплённого пункта сохраняет запрос', async () => {
      await userEvent.type(input(), 'Серве');
      await expect(sidebar.queryByTestId(getBaseItemTestId(0))).toBeNull();
      await userEvent.click(itemById('docs'));
      await expect(itemById('docs')).toHaveAttribute('data-checked', 'true');
      await expect(input()).toHaveValue('Серве');
    });

    await step('Переход извне к скрытому пункту очищает запрос и прокручивает список', async () => {
      await userEvent.click(canvas.getByTestId(OPEN_SERVICE_ID));
      await expect(input()).toHaveValue('');
      await expectItemInView(0);
    });
  },
};
