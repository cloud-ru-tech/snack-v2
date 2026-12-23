import {
  ROW_SELECTION_ACTION,
  RowSelectionAction,
  RowSelectionState,
  ServerTable,
  ToolbarCheckBoxMode,
} from '@ds/table';
import { NATIVE_INPUT_SUFFIX } from '@ds/toggles';
import { TEST_IDS as TOOLBAR_IDS } from '@ds/toolbar';
import { Meta, StoryObj } from '@storybook/react';
import { useMemo, useState } from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { withTableStorySurface } from '../../decorators';
import { buildUserColumns, makeUsers, SAMPLE_USERS } from '../../fixtures';
import { checkPageRows, createBulkAction, selectionControls, useSelectionAcrossSearches } from '../../selection';
import { TEST_IDS } from '../../testIds';

const meta: Meta<typeof ServerTable> = {
  title: 'Components/Table/ServerTable/Examples/Selection',
  component: ServerTable,
  parameters: { layout: 'fullscreen' },
  decorators: [withTableStorySurface],
};

export default meta;
type Story = StoryObj<typeof ServerTable>;

const columns = buildUserColumns({ withStatusColumn: true });
const pageBulk = createBulkAction();
const allBulk = createBulkAction(false);
const externalBulk = createBulkAction();
const limit = 10;

function PageSelection() {
  const [offset, setOffset] = useState(0);
  const items = useMemo(() => SAMPLE_USERS.slice(offset, offset + limit), [offset]);

  return (
    <ServerTable
      data-test-id={TEST_IDS.serverTable.root}
      items={items}
      total={SAMPLE_USERS.length}
      limit={limit}
      offset={offset}
      onChangePage={setOffset}
      columnDefinitions={columns}
      getRowId={user => user.id}
      rowSelection={{ enable: true, multiRow: true, initialState: { 'u-1': true, 'u-3': true } }}
      bulkActions={[pageBulk.action]}
      outline
    />
  );
}

export const PageRows: Story = {
  tags: ['dev', 'test'],
  render: () => <PageSelection />,
  play: ({ canvasElement }) => checkPageRows(canvasElement, pageBulk),
};

function SelectionAcrossSearches() {
  const [offset, setOffset] = useState(0);
  const [query, setQuery] = useState('');
  const matches = useMemo(
    () => SAMPLE_USERS.filter(user => user.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );
  const selection = useSelectionAcrossSearches(matches);

  function handleSearch(value: string) {
    setOffset(0);
    setQuery(value);
  }

  return (
    <ServerTable
      items={matches.slice(offset, offset + limit)}
      total={matches.length}
      limit={limit}
      offset={offset}
      onChangePage={setOffset}
      search={{ state: query, onChange: handleSearch }}
      columnDefinitions={columns}
      getRowId={user => user.id}
      toolbarCheckBoxMode={ToolbarCheckBoxMode.AllRows}
      rowSelection={selection}
      bulkActions={[allBulk.action]}
      outline
    />
  );
}

export const AllRows: Story = {
  name: 'All Rows — Across Searches',
  tags: ['dev', 'test'],
  render: () => <SelectionAcrossSearches />,
  play: async ({ canvasElement }) => {
    const { canvas, counts, clickRow, toggle, run, selectedRows } = selectionControls(canvasElement);
    const search = canvas.getByTestId(TEST_IDS.toolbar.searchInput);
    const results = (count: number) =>
      waitFor(() => expect(canvas.queryAllByTestId(TEST_IDS.component.bodyRow)).toHaveLength(count), { timeout: 2000 });
    allBulk.onApply.mockClear();
    await clickRow(1);
    await clickRow(2);
    await counts(2, 15);
    await userEvent.type(search, 'анн');
    await results(2);
    expect(selectedRows()).toHaveLength(0);
    await counts(2, 15);
    await toggle();
    await counts(4, 15);
    expect(selectedRows()).toHaveLength(2);
    await userEvent.clear(search);
    await results(limit);
    await counts(4, 15);
    const ids = ['u-1', 'u-2', 'u-3', 'u-7'];
    expect(selectedRows().map(row => row.getAttribute('data-row-id'))).toEqual(ids);
    await userEvent.type(search, 'нет совпадений');
    await results(0);
    await counts(4, 15);
    await run();
    expect(allBulk.onApply).toHaveBeenCalledWith(Object.fromEntries(ids.map(id => [id, true])));
  },
};

const totalCount = 10000;
const onSelectionChange = fn<(state: RowSelectionState, action: RowSelectionAction) => void>();

function ExternalSelection() {
  const [source] = useState(() => makeUsers(totalCount));
  const [offset, setOffset] = useState(0);

  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(() => new Set(source.slice(0, 150).map(user => user.id)));
  const filtered = useMemo(() => {
    const search = query.toLowerCase();
    return search ? source.filter(user => user.name.toLowerCase().includes(search)) : source;
  }, [source, query]);
  const items = useMemo(() => filtered.slice(offset, offset + limit), [filtered, offset]);
  const selectedCount = useMemo(
    () => filtered.reduce((count, user) => count + Number(selected.has(user.id)), 0),
    [filtered, selected],
  );
  const state = Object.fromEntries(items.filter(user => selected.has(user.id)).map(user => [user.id, true]));

  function handleChange(next: RowSelectionState, action: RowSelectionAction) {
    onSelectionChange(next, action);
    const updated = new Set(selected);
    const toggle = action === ROW_SELECTION_ACTION.Toggle;
    for (const { id } of toggle ? items : filtered) {
      if (toggle ? next[id] : action === ROW_SELECTION_ACTION.SelectAll) updated.add(id);
      else updated.delete(id);
    }
    setSelected(updated);
  }

  return (
    <ServerTable
      items={items}
      total={filtered.length}
      limit={limit}
      offset={offset}
      onChangePage={setOffset}
      onRefresh={() => setOffset(0)}
      search={{
        state: query,
        onChange: value => {
          setOffset(0);
          setQuery(value);
        },
      }}
      columnDefinitions={columns}
      getRowId={user => user.id}
      toolbarCheckBoxMode={ToolbarCheckBoxMode.AllRows}
      rowSelection={{
        enable: true,
        multiRow: true,
        state,
        selectedCount,
        totalCount: filtered.length,
        onChange: handleChange,
      }}
      bulkActions={[externalBulk.action]}
      outline
    />
  );
}

export const ExternalAllRows: Story = {
  name: 'All Rows — Current Search Only',
  tags: ['dev', 'test'],
  render: () => <ExternalSelection />,
  play: async ({ canvasElement }) => {
    const { canvas, counts, page, clickRow, toggle, run, selectedRows } = selectionControls(canvasElement);
    onSelectionChange.mockClear();
    externalBulk.onApply.mockClear();
    await counts(150, totalCount);
    await page(2);
    await counts(150, totalCount);
    expect(selectedRows()).toHaveLength(10);
    await userEvent.click(canvas.getByTestId(TOOLBAR_IDS.refreshButton));
    await counts(150, totalCount);
    await page(2);
    expect(onSelectionChange).not.toHaveBeenCalled();
    await clickRow(0);
    await counts(149, totalCount);
    expect(onSelectionChange).toHaveBeenLastCalledWith(expect.any(Object), 'toggle');
    await toggle();
    await counts(totalCount, totalCount);
    const known = Object.fromEntries(
      makeUsers(20)
        .slice(10)
        .map(user => [user.id, true]),
    );
    expect(onSelectionChange).toHaveBeenLastCalledWith(known, 'selectAll');
    await toggle();
    await counts(0, totalCount);
    expect(onSelectionChange).toHaveBeenLastCalledWith({}, 'clearAll');
    await toggle();
    await run();
    expect(externalBulk.onApply).toHaveBeenCalledWith(known);
    expect(onSelectionChange).toHaveBeenLastCalledWith({}, 'clearAll');
    await counts(0, totalCount);

    await page(1);
    await clickRow(0);
    await clickRow(1);
    await counts(2, totalCount);
    const search = canvas.getByTestId(TEST_IDS.toolbar.searchInput);
    onSelectionChange.mockClear();
    await userEvent.type(search, '1000');
    await counts(0, 2);
    expect(selectedRows()).toHaveLength(0);
    expect(onSelectionChange).not.toHaveBeenCalled();
    await toggle();
    await counts(2, 2);
    expect(selectedRows()).toHaveLength(2);
    expect(onSelectionChange).toHaveBeenCalledWith({ 'gen-1000': true, 'gen-10000': true }, 'selectAll');
    expect(canvas.getByTestId(TEST_IDS.table.bulkAction)).toBeVisible();
    await userEvent.clear(search);
    await counts(4, totalCount);
    expect(onSelectionChange).toHaveBeenCalledTimes(1);
    expect(selectedRows().map(row => row.getAttribute('data-row-id'))).toEqual(['gen-1', 'gen-2']);
    await userEvent.type(search, '1000');
    await counts(2, 2);
    await run();
    expect(externalBulk.onApply).toHaveBeenLastCalledWith({ 'gen-1000': true, 'gen-10000': true });
    await counts(0, 2);
    await userEvent.clear(search);
    await counts(2, totalCount);
  },
};

type TreeItem = { id: string; name: string; children?: TreeItem[] };

const treeItems: TreeItem[] = [
  {
    id: 'root',
    name: 'Департамент разработки',
    children: [{ id: 'branch', name: 'Команда интерфейсов', children: [{ id: 'leaf', name: 'Анна Иванова' }] }],
  },
];
const onTreeSelectionChange =
  fn<(state: RowSelectionState, action: RowSelectionAction) => void>().mockName('rowSelection.onChange');

function TreeSelection() {
  const [employeeSelected, setEmployeeSelected] = useState(true);

  return (
    <ServerTable
      data-test-id={TEST_IDS.serverTable.root}
      items={treeItems}
      total={treeItems.length}
      onChangePage={() => undefined}
      suppressPagination
      columnDefinitions={[]}
      getRowId={row => row.id}
      expanding={{
        getSubRows: row => row.children,
        expandingColumnDefinition: { accessorKey: 'name', header: 'Подразделения и сотрудники', showToggle: true },
      }}
      toolbarCheckBoxMode={ToolbarCheckBoxMode.AllRows}
      rowSelection={{
        enable: true,
        multiRow: true,
        state: employeeSelected ? { leaf: true } : {},
        selectedCount: Number(employeeSelected),
        totalCount: 1,
        onChange(next, action) {
          onTreeSelectionChange(next, action);
          setEmployeeSelected(Boolean(next.leaf));
        },
      }}
      outline
    />
  );
}

export const AllRowsTree: Story = {
  name: 'All Rows — Tree',
  tags: ['dev', 'test'],
  beforeEach() {
    onTreeSelectionChange.mockClear();
  },
  render: () => <TreeSelection />,
  play: async ({ canvasElement }) => {
    const { canvas, counts } = selectionControls(canvasElement);
    const { checkbox, chevron } = TEST_IDS.component.tree;
    const input = `${checkbox}${NATIVE_INPUT_SUFFIX}`;

    await counts(1, 1);
    await expect(
      canvas.getByTestId(`${TEST_IDS.component.renderMasterSelectionToggleCheckbox}${NATIVE_INPUT_SUFFIX}`),
    ).toBeChecked();
    await expect(canvas.getByTestId(input)).toBeChecked();
    await expect(canvas.getByTestId(input)).not.toBePartiallyChecked();
    await expect(onTreeSelectionChange).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByTestId(chevron));
    await userEvent.click(canvas.getAllByTestId(chevron)[1]);
    const checkboxes = canvas.getAllByTestId(input);
    await expect(checkboxes).toHaveLength(3);
    for (const checkbox of checkboxes) {
      await expect(checkbox).toBeChecked();
    }
    await expect(onTreeSelectionChange).not.toHaveBeenCalled();
    await userEvent.click(canvas.getAllByTestId(chevron)[1]);
    await userEvent.click(canvas.getAllByTestId(chevron)[0]);
    await expect(canvas.getByTestId(input)).toBeChecked();
    await expect(onTreeSelectionChange).not.toHaveBeenCalled();
  },
};
