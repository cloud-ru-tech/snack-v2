import { Table } from '@tanstack/react-table';
import { useMemo } from 'react';

import {
  getLocalSelection,
  getMasterSelectionState,
  getSelectableIds,
  getSelectionRows,
  getSelectionScope,
  setScopeSelected,
} from '../../../helpers/masterSelection';
import { MasterSelectionOptions } from '../../../types';
import { ROW_SELECTION_ACTION, ServerRowSelection, TableProps } from '../../types';

const EMPTY_SCOPE = new Set<string>();

type SelectionParams<TData extends object> = {
  table: Table<TData>;
  rowSelectionProp: TableProps<TData>['rowSelection'];
  externalSelection?: ServerRowSelection<TData>;
  masterSelection: MasterSelectionOptions;
  bulkActionsProp: TableProps<TData>['bulkActions'];
  onRefresh?(): void;
  blocked: boolean;
};

function getExternalSelection<TData>(
  table: Table<TData>,
  external: ServerRowSelection<TData>,
  pageIds: ReadonlySet<string>,
) {
  const { state } = external;
  return {
    selected: state,
    master: getMasterSelectionState(external, { ids: pageIds, state }),
    setSelected(value: boolean) {
      if (value) {
        const ids = getSelectionScope(table, { isAllRowsMode: true });
        external.onChange(setScopeSelected(state, ids, true), ROW_SELECTION_ACTION.SelectAll);
      } else {
        external.onChange({}, ROW_SELECTION_ACTION.ClearAll);
      }
    },
  };
}

export function useTableSelection<TData extends object>({
  table,
  rowSelectionProp,
  externalSelection,
  masterSelection,
  bulkActionsProp,
  onRefresh,
  blocked,
}: SelectionParams<TData>) {
  const enabled = Boolean(rowSelectionProp?.enable && rowSelectionProp.multiRow);
  const { enableRowSelection } = table.options;
  const { rowPinning, rowSelection: state } = table.getState();
  // Сервис может передать отметки только текущей страницы, даже если загружены все данные.
  const rows = enabled ? getSelectionRows(table, externalSelection ? {} : masterSelection) : undefined;
  // Функция enable может читать текущий выбор или права, даже если её ссылка не меняется.
  const dynamic = typeof rowSelectionProp?.enable === 'function';
  const cachedScope = useMemo(
    () => (rows && !dynamic ? getSelectableIds(table, rows) : EMPTY_SCOPE),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- getCanSelect читает разрешения и закрепление из изменяемого экземпляра TanStack.
    [table, rows, dynamic, enableRowSelection, rowPinning],
  );
  const scope = rows && dynamic ? getSelectableIds(table, rows) : cachedScope;
  const { selected, master, setSelected } = useMemo(
    () =>
      externalSelection
        ? getExternalSelection(table, externalSelection, scope)
        : getLocalSelection(table, scope, state),
    [table, externalSelection, scope, state],
  );

  function toggle() {
    if (blocked || master.disabled) return;
    setSelected(!master.checked);
  }

  function handleOnRefresh() {
    if (!externalSelection) table.resetRowSelection(true);
    onRefresh?.();
  }

  const bulkActions =
    enabled && !blocked && master.selectedCount > 0
      ? bulkActionsProp?.map(action => ({
          ...action,
          onClick: () => action.onClick?.(selected, () => setSelected(false)),
        }))
      : undefined;

  return {
    handleOnRefresh,
    bulkActions,
    selection: { ...master, disabled: master.disabled || blocked, toggle },
  };
}
