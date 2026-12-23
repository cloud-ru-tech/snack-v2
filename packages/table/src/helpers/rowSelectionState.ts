import { Row, RowSelectionState, Table } from '@tanstack/react-table';

import {
  getMasterSelectionState,
  getScopeWithParents,
  getSelectableIds,
  isGroupRow,
  setScopeSelected,
} from './masterSelection';

function getGroupSelection<TData>(table: Table<TData>, row: Row<TData>, state: RowSelectionState) {
  const leaves = getSelectableIds(table, row.getLeafRows());
  let selectedCount = 0;
  for (const id of leaves) {
    if (state[id]) selectedCount++;
  }
  return getMasterSelectionState({ selectedCount, totalCount: leaves.size });
}

function setTreeRowSelected<TData>(table: Table<TData>, row: Row<TData>, selected: boolean) {
  const leaves = getSelectableIds(table, row.subRows.length ? row.getLeafRows() : [row]);
  if (!leaves.size) return;

  const ids = getScopeWithParents(table, leaves);
  table.setRowSelection(current => {
    const next = setScopeSelected(current, ids, selected);
    // При выборе одной ветки соседние ветки могут оставаться невыбранными.
    if (selected) {
      for (const parent of row.getParentRows()) {
        if (!getGroupSelection(table, parent, next).checked) delete next[parent.id];
      }
    }
    return next;
  });
}

export function getRowSelectionState<TData>(table: Table<TData>, row: Row<TData>, multiRow = row.getCanMultiSelect()) {
  const group = multiRow && isGroupRow(table, row);
  const { checked, indeterminate, disabled } = group
    ? getGroupSelection(table, row, table.getState().rowSelection)
    : { checked: row.getIsSelected(), indeterminate: false, disabled: !row.getCanSelect() };

  function toggleSelected(value = !checked) {
    if (disabled) return;
    if (group || (multiRow && row.parentId !== undefined)) {
      setTreeRowSelected(table, row, value);
    } else {
      row.toggleSelected(value, { selectChildren: false });
    }
  }

  return { checked, indeterminate, disabled, toggleSelected };
}
