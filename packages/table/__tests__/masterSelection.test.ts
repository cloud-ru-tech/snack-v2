import {
  createTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
} from '@tanstack/react-table';
import { describe, expect, it } from 'vitest';

import {
  getMasterSelectionState,
  getScopedSelection,
  getSelectionScope,
  setScopeSelected,
} from '../src/helpers/masterSelection';

function createSelectionTable() {
  const table = createTable({
    columns: [{ accessorKey: 'name' }],
    data: Array.from({ length: 15 }, (_, i) => ({ name: 'user-' + (i + 1) })),
    getRowId: row => row.name,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableRowSelection: row => row.id !== 'user-15',
    state: {},
    onStateChange: () => undefined,
    renderFallbackValue: null,
  });
  table.setOptions(options => ({
    ...options,
    state: { ...table.initialState, pagination: { pageSize: 10, pageIndex: 1 } },
  }));
  return table;
}

describe('masterSelection', () => {
  it.each([
    [0, 0, false, false, true],
    [0, 5, false, false, false],
    [2, 5, false, true, false],
    [5, 5, true, false, false],
  ] as const)('derives master state for %i of %i', (selectedCount, totalCount, checked, indeterminate, disabled) => {
    expect(getMasterSelectionState({ selectedCount, totalCount })).toEqual({
      selectedCount,
      totalCount,
      checked,
      indeterminate,
      disabled,
    });
  });

  it.each([0, 2])('does not interpret a smaller service total of %i as selecting all', totalCount => {
    expect(getMasterSelectionState({ selectedCount: 3, totalCount })).toEqual({
      selectedCount: 3,
      totalCount,
      checked: false,
      indeterminate: totalCount > 0,
      disabled: totalCount === 0,
    });
  });

  it('uses the same available page IDs for counting, selecting and clearing', () => {
    const scope = getSelectionScope(createSelectionTable(), {});
    const state = { 'user-1': true, 'user-11': true, 'user-12': false, 'user-15': true };
    expect([...scope]).toEqual(['user-11', 'user-12', 'user-13', 'user-14']);
    expect(getScopedSelection(state, scope)).toEqual({ 'user-11': true });
    const all = setScopeSelected(state, scope, true);
    expect(Object.keys(getScopedSelection(all, scope))).toHaveLength(scope.size);
    expect(setScopeSelected(all, scope, false)).toEqual({ 'user-1': true, 'user-15': true });
  });

  it('should include visible pinned rows once in page actions and keep other pages selected', () => {
    const table = createSelectionTable();
    table.setOptions(previous => ({
      ...previous,
      keepPinnedRows: true,
      state: { ...previous.state, rowPinning: { top: ['user-3', 'user-5', 'user-11', 'user-15'] } },
    }));

    const scope = getSelectionScope(table, {});
    const state = { 'user-1': true, 'user-3': true, 'user-5': true, 'user-11': true };
    expect(scope.size).toBe(6);
    expect(getScopedSelection(state, scope)).toEqual({ 'user-3': true, 'user-5': true, 'user-11': true });
    const selected = setScopeSelected({ 'user-1': true }, scope, true);
    expect(getScopedSelection(selected, scope)).toEqual({
      'user-3': true,
      'user-5': true,
      'user-11': true,
      'user-12': true,
      'user-13': true,
      'user-14': true,
    });
    expect(setScopeSelected(selected, scope, false)).toEqual({ 'user-1': true });
    expect(getSelectionScope(table, { isAllRowsMode: true }).size).toBe(14);
  });

  it('should exclude pinned rows hidden by pagination or search', () => {
    const table = createSelectionTable();
    table.setOptions(previous => ({
      ...previous,
      keepPinnedRows: false,
      state: { ...previous.state, rowPinning: { top: ['user-3'] } },
    }));
    expect(getSelectionScope(table, {}).has('user-3')).toBe(false);

    table.setOptions(previous => ({
      ...previous,
      keepPinnedRows: true,
      state: { ...previous.state, globalFilter: 'user-11', pagination: { pageSize: 10, pageIndex: 0 } },
    }));
    expect([...getSelectionScope(table, {})]).toEqual(['user-11']);
  });

  it('keeps off-filter selections while allRows toggles only matching records', () => {
    const table = createSelectionTable();
    const options = { isAllRowsMode: true };
    expect(getSelectionScope(table, options).size).toBe(14);
    table.setOptions(previous => ({ ...previous, state: { ...previous.state, globalFilter: 'user-11' } }));
    const scope = getSelectionScope(table, options);
    expect([...scope]).toEqual(['user-11']);
    const hidden = { 'user-3': true };
    expect(getScopedSelection(hidden, scope)).toEqual({});
    const all = setScopeSelected(hidden, scope, true);
    expect(getScopedSelection(all, scope)).toEqual({ 'user-11': true });
    expect(setScopeSelected(all, scope, false)).toEqual(hidden);
  });

  it('resolves pageRows after sorting and changing page size', () => {
    const table = createSelectionTable();
    table.setOptions(previous => ({
      ...previous,
      state: { ...previous.state, sorting: [{ id: 'name', desc: true }], pagination: { pageSize: 2, pageIndex: 0 } },
    }));
    expect([...getSelectionScope(table, {})]).toEqual(['user-14']);
  });
});
