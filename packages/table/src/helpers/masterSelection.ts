import { Row, RowSelectionState, Table } from '@tanstack/react-table';

import { MasterSelectionOptions } from '../types';

type SelectionCounts = {
  selectedCount: number;
  totalCount: number;
};

type SelectionScope = ReadonlySet<string>;

export function isGroupRow<TData>(table: Table<TData>, row: Row<TData>) {
  if (row.subRows.length) return true;
  if (!table.options.getSubRows || !table.getState().globalFilter) return false;
  // После поиска у совпавшей по имени группы может не остаться видимых детей.
  return Boolean(table.getCoreRowModel().rowsById[row.id]?.subRows.length);
}

export function getSelectableIds<TData>(table: Table<TData>, rows: Row<TData>[]): SelectionScope {
  const ids = new Set<string>();
  for (const row of rows) {
    if (!isGroupRow(table, row) && row.getCanSelect()) ids.add(row.id);
  }
  return ids;
}

export function getVisiblePinnedRows<TData>(table: Table<TData>) {
  const pinned = table.getTopRows();
  if (!pinned.length || !table.getState().globalFilter) return pinned;

  const { rowsById } = table.getFilteredRowModel();
  return pinned.filter(row => rowsById[row.id]);
}

export function getSelectionRows<TData>(table: Table<TData>, { isAllRowsMode }: MasterSelectionOptions) {
  if (isAllRowsMode) return table.getFilteredRowModel().flatRows;

  const rows = table.getPaginationRowModel().flatRows;
  const pinned = getVisiblePinnedRows(table);
  return pinned.length ? [...pinned, ...rows] : rows;
}

export function getSelectionScope<TData>(table: Table<TData>, options: MasterSelectionOptions) {
  return getSelectableIds(table, getSelectionRows(table, options));
}

export function getScopedSelection(state: RowSelectionState, scope: SelectionScope): RowSelectionState {
  return Object.fromEntries(
    Object.keys(state)
      .filter(id => state[id] && scope.has(id))
      .map(id => [id, true]),
  );
}

export function setScopeSelected(state: RowSelectionState, scope: SelectionScope, selected: boolean) {
  const next = { ...state };
  for (const id of scope) {
    if (selected) next[id] = true;
    else delete next[id];
  }
  return next;
}

// Встроенный выбор хранит и родителей. Счётчик и массовое действие учитывают только листья.
export function getScopeWithParents<TData>(table: Table<TData>, scope: SelectionScope): SelectionScope {
  if (!table.options.getSubRows) return scope;

  const { rowsById } = table.getPrePaginationRowModel();
  const ids = new Set(scope);
  for (const id of scope) {
    let parentId = rowsById[id]?.parentId;
    while (parentId !== undefined && !ids.has(parentId)) {
      ids.add(parentId);
      parentId = rowsById[parentId]?.parentId;
    }
  }
  return ids;
}

export function getMasterSelectionState(
  { selectedCount, totalCount }: SelectionCounts,
  page?: { ids: SelectionScope; state: RowSelectionState },
) {
  const allSelected = totalCount > 0 && selectedCount === totalCount;
  const checked = allSelected && (!page || Array.from(page.ids).every(id => page.state[id]));
  const indeterminate = totalCount > 0 && selectedCount > 0 && !checked;

  return {
    selectedCount,
    totalCount: allSelected && !checked ? undefined : totalCount,
    checked,
    indeterminate,
    disabled: totalCount === 0,
  };
}

export function getLocalSelection<TData>(
  table: Table<TData>,
  scope: SelectionScope,
  state = table.getState().rowSelection,
) {
  const selected = getScopedSelection(state, scope);
  // Отложенный сброс использует ID исходной страницы и актуальную карту выбора.
  const ids = getScopeWithParents(table, scope);
  return {
    selected,
    master: getMasterSelectionState({ selectedCount: Object.keys(selected).length, totalCount: scope.size }),
    setSelected: (value: boolean) => table.setRowSelection(current => setScopeSelected(current, ids, value)),
  };
}
