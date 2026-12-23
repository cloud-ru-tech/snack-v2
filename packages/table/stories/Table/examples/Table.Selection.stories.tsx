import { RowSelectionState, Table, ToolbarCheckBoxMode } from '@ds/table';
import { NATIVE_INPUT_SUFFIX } from '@ds/toggles';
import { TEST_IDS as TOOLBAR_IDS } from '@ds/toolbar';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent } from 'storybook/test';

import { buildUserColumns, makeUsers, SAMPLE_USERS } from '../../fixtures';
import { checkPageRows, createBulkAction, selectionControls } from '../../selection';
import { TEST_IDS } from '../../testIds';
import { tableExampleMeta } from './sharedMeta';

const meta: Meta<typeof Table> = {
  title: 'Components/Table/Table/Examples/Selection',
  ...tableExampleMeta,
};

export default meta;
type Story = StoryObj<typeof Table>;

const columns = buildUserColumns({ withStatusColumn: true });
const pageBulk = createBulkAction();
const allBulk = createBulkAction();
const searchBulk = createBulkAction(false);
const users = makeUsers(30);
const groups = makeUsers(100).map((user, index) => (index < 20 ? { ...user, name: `Team ${user.name}` } : user));
const initialSelection = Object.fromEntries(groups.slice(17, 27).map(user => [user.id, true]));

function ControlledSelection() {
  const [selection, setSelection] = useState<RowSelectionState>({ 'u-1': true, 'u-3': true });

  return (
    <Table
      data-test-id={TEST_IDS.table.root}
      data={SAMPLE_USERS}
      columnDefinitions={columns}
      getRowId={user => user.id}
      rowSelection={{ enable: true, multiRow: true, state: selection, onChange: setSelection }}
      bulkActions={[pageBulk.action]}
      outline
    />
  );
}

export const Selection: Story = {
  tags: ['dev', 'test'],
  render: () => <ControlledSelection />,
  play: ({ canvasElement }) => checkPageRows(canvasElement, pageBulk),
};

export const SelectionAllRows: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <Table
      data-test-id={TEST_IDS.table.root}
      data={users}
      columnDefinitions={columns}
      getRowId={user => user.id}
      pageSize={5}
      pagination={{ options: [5, 10, 20] }}
      toolbarCheckBoxMode={ToolbarCheckBoxMode.AllRows}
      rowSelection={{ enable: true, multiRow: true }}
      bulkActions={[allBulk.action]}
      outline
    />
  ),
  play: async ({ canvasElement }) => {
    const { canvas, counts, page, clickRow, toggle, selectedRows, run } = selectionControls(canvasElement);
    await clickRow(0);
    await clickRow(1);
    await counts(2, 30);
    await page(2);
    await counts(2, 30);
    expect(selectedRows()).toHaveLength(0);
    await toggle();
    await counts(30, 30);
    expect(selectedRows()).toHaveLength(5);
    await page(1);
    expect(selectedRows()).toHaveLength(5);
    await toggle();
    await counts(0, 30);

    const search = canvas.getByTestId(TEST_IDS.toolbar.searchInput);
    allBulk.onApply.mockClear();
    await clickRow(1);
    await userEvent.type(search, 'Иванова');
    await counts(0, 2);
    expect(canvas.queryByTestId(TEST_IDS.table.bulkAction)).not.toBeInTheDocument();
    await clickRow(0);
    await counts(1, 2);
    expect(canvas.getByTestId(TEST_IDS.table.bulkAction)).toBeVisible();
    await clickRow(1);
    await counts(2, 2);
    expect(canvas.getByTestId(TEST_IDS.table.bulkAction)).toBeVisible();
    expect(canvas.getByTestId(TEST_IDS.component.selectAll).querySelector('input')).toBeChecked();
    expect(selectedRows()).toHaveLength(2);
    await run();
    expect(allBulk.onApply).toHaveBeenCalledWith({ 'gen-1': true, 'gen-16': true });
    await counts(0, 2);
    await userEvent.clear(search);
    await counts(1, 30);
    expect(selectedRows()[0]).toHaveAttribute('data-row-id', 'gen-2');
    await clickRow(0);
    await counts(2, 30);
    await userEvent.type(search, 'Вера Сидорова 3');
    await counts(0, 1);
    await toggle();
    await counts(1, 1);
    await userEvent.clear(search);
    await counts(3, 30);
    expect(selectedRows().map(row => row.getAttribute('data-row-id'))).toEqual(['gen-1', 'gen-2', 'gen-3']);
  },
};

export const FilteredSelection: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <Table
      data={groups}
      columnDefinitions={columns}
      getRowId={user => user.id}
      toolbarCheckBoxMode={ToolbarCheckBoxMode.AllRows}
      rowSelection={{ enable: true, multiRow: true, initialState: initialSelection }}
      bulkActions={[searchBulk.action]}
      outline
    />
  ),
  play: async ({ canvasElement }) => {
    const { canvas, counts, toggle, run } = selectionControls(canvasElement);
    const search = canvas.getByTestId(TEST_IDS.toolbar.searchInput);
    searchBulk.onApply.mockClear();
    await counts(10, 100);
    await userEvent.type(search, 'Team');
    await counts(3, 20);
    await run();
    expect(searchBulk.onApply).toHaveBeenCalledWith({ 'gen-18': true, 'gen-19': true, 'gen-20': true });
    await toggle();
    await counts(20, 20);
    await userEvent.clear(search);
    await counts(27, 100);
    await userEvent.type(search, 'Team');
    await counts(20, 20);
    await toggle();
    await counts(0, 20);
    await userEvent.clear(search);
    await counts(7, 100);
  },
};

const availableBulk = createBulkAction();

export const AvailableRows: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <Table
      data={SAMPLE_USERS}
      columnDefinitions={columns}
      getRowId={user => user.id}
      headlineId='name'
      showDataView
      rowSelection={{ enable: row => row.index < 10 && row.index !== 1, multiRow: true }}
      rowPinning={{ top: ['u-4'] }}
      bulkActions={[availableBulk.action]}
      outline
    />
  ),
  play: async ({ canvasElement }) => {
    const { canvas, counts, clickRow, page, run, selectedRows } = selectionControls(canvasElement);
    availableBulk.onApply.mockClear();
    await counts(0, 8);
    await clickRow(0);
    await userEvent.keyboard('{Shift>}');
    await clickRow(1);
    await userEvent.keyboard('{/Shift}');
    await counts(2, 8);
    expect(selectedRows().map(row => row.getAttribute('data-row-id'))).toEqual(['u-1', 'u-3']);
    await userEvent.click(canvas.getByTestId(TEST_IDS.toolbar.dataViewCardsSegment));
    const checkbox = () => canvas.getByTestId(TOOLBAR_IDS.checkbox + NATIVE_INPUT_SUFFIX);
    expect(checkbox()).toBePartiallyChecked();
    await userEvent.click(checkbox());
    await counts(8, 8);
    await run();
    const eligible = SAMPLE_USERS.slice(0, 10).filter(user => !['u-2', 'u-4'].includes(user.id));
    expect(availableBulk.onApply).toHaveBeenCalledWith(Object.fromEntries(eligible.map(user => [user.id, true])));
    await page(2);
    await counts(0, 0);
    expect(checkbox()).toBeDisabled();
    expect(canvas.queryByTestId(TEST_IDS.table.bulkAction)).not.toBeInTheDocument();
  },
};
