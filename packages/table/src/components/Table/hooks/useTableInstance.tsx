import { TruncateString } from '@ds/truncate-string';
import {
  ColumnOrderState,
  ColumnPinningState,
  ExpandedState,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  OnChangeFn,
  PaginationState,
  Row,
  RowPinningState,
  RowSelectionState,
  SortingState,
  useReactTable,
} from '@tanstack/react-table';
import { useCallback, useEffect, useMemo } from 'react';

import { DEFAULT_PAGE_SIZE, TEST_IDS } from '../../../constants';
import { getColumnId } from '../../../helpers';
import { ColumnDefinition, MasterSelectionOptions } from '../../../types';
import { fuzzyFilter } from '../../../utils';
import { RowAppearance, TableProps } from '../../types';
import { getTableColumnsDefinitions, PinnedGroupsState } from '../utils';
import { useLoadingTable } from './useLoadingTable';

type UseTableInstanceParams<TData extends object> = {
  data: TData[];
  rowPinning: RowPinningState;
  keepPinnedRows: boolean;
  enableSelectPinned: boolean;
  rowSelectionProp: TableProps<TData>['rowSelection'];
  globalFilter: string;
  onGlobalFilterChange: OnChangeFn<string>;
  rowSelection: RowSelectionState;
  onRowSelectionChange: OnChangeFn<RowSelectionState>;
  sorting: SortingState;
  onSortingChange: OnChangeFn<SortingState>;
  expanded: ExpandedState;
  onExpandedChange: OnChangeFn<ExpandedState>;
  pagination: PaginationState;
  onPaginationChange: OnChangeFn<PaginationState>;
  pageCount?: number;
  rowCount?: number;
  pageSize: number;
  manualSorting: boolean;
  manualPagination: boolean;
  manualFiltering: boolean;
  autoResetPageIndex: boolean;
  getRowId?: TableProps<TData>['getRowId'];
  enableFuzzySearch?: boolean;
  expanding?: TableProps<TData>['expanding'];
  rowAutoHeight?: boolean;
  enabledTableColumns: ColumnDefinition<TData>[];
  enabledColumnsDefinitions: ColumnDefinition<TData>[];
  columnPinning: ColumnPinningState;
  columnOrder: ColumnOrderState;
  enableColumnsOrderSortByDrag: boolean;
  setColumnOrder: OnChangeFn<ColumnOrderState>;
  infiniteLoading: boolean;
  loading: boolean;
  dataError?: boolean;
};

export function useTableInstance<TData extends object>({
  data,
  rowPinning,
  keepPinnedRows,
  enableSelectPinned,
  rowSelectionProp,
  globalFilter,
  onGlobalFilterChange,
  rowSelection,
  onRowSelectionChange,
  sorting,
  onSortingChange,
  expanded,
  onExpandedChange,
  pagination,
  onPaginationChange,
  pageCount,
  rowCount,
  pageSize,
  manualSorting,
  manualPagination,
  manualFiltering,
  autoResetPageIndex,
  getRowId,
  enableFuzzySearch,
  expanding,
  rowAutoHeight,
  enabledTableColumns,
  enabledColumnsDefinitions,
  columnPinning,
  columnOrder,
  enableColumnsOrderSortByDrag,
  setColumnOrder,
  infiniteLoading,
  loading,
  dataError,
}: UseTableInstanceParams<TData>) {
  const enableSelection = Boolean(rowSelectionProp?.enable);

  const blocked = enableSelection && ((loading && !infiniteLoading) || Boolean(dataError));
  const enable = rowSelectionProp?.enable;
  const enableRowSelection = useCallback(
    (row: Row<TData>) => {
      if (blocked) return false;
      const parent = row.getParentRow();
      const isParentSelected = parent ? parent.getCanSelect() : true;
      let isCurrentRowSelected = true;

      if (enable !== undefined) {
        isCurrentRowSelected = typeof enable === 'boolean' ? enable : enable(row);
      }

      return (
        isParentSelected && isCurrentRowSelected && ((row.getIsPinned() && enableSelectPinned) || !row.getIsPinned())
      );
    },
    [blocked, enable, enableSelectPinned],
  );

  const rowPinningState = useMemo(() => {
    if (expanding) return { top: [] };
    // TanStack кэширует getTopRows по ссылке на top и не учитывает смену keepPinnedRows.
    return keepPinnedRows && rowPinning.top?.length ? { top: [...rowPinning.top] } : rowPinning;
  }, [expanding, keepPinnedRows, rowPinning]);

  const table = useReactTable({
    data,
    columns: enabledTableColumns,
    state: {
      columnPinning,
      columnOrder: enableColumnsOrderSortByDrag ? columnOrder : undefined,
      globalFilter,
      rowSelection,
      sorting,
      pagination,
      rowPinning: rowPinningState,
      expanded,
    },
    pageCount,
    rowCount,
    defaultColumn: {
      enableSorting: false,
      enableResizing: false,
      minSize: 32,
      cell: cell => {
        if (rowAutoHeight) {
          return cell.getValue();
        }

        return (
          <TruncateString
            data-test-id={TEST_IDS.useTableInstanceTruncateString}
            text={String(cell.getValue() ?? '')}
            maxLines={1}
          />
        );
      },
    },
    onColumnOrderChange: enableColumnsOrderSortByDrag ? setColumnOrder : undefined,
    manualSorting,
    manualPagination,
    manualFiltering,
    globalFilterFn: enableFuzzySearch ? fuzzyFilter : 'includesString',
    onGlobalFilterChange,
    getRowId,
    onRowSelectionChange,
    enableGrouping: true,
    enableRowSelection,
    enableMultiRowSelection: Boolean(enable && rowSelectionProp?.multiRow),
    enableFilters: true,
    getSubRows: expanding?.getSubRows,
    filterFromLeafRows: Boolean(expanding),
    enableSubRowSelection: true,
    onExpandedChange,
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    enableColumnResizing: true,
    paginateExpandedRows: manualPagination,
    enableSorting: true,
    enableMultiSort: true,
    onSortingChange,
    getSortedRowModel: getSortedRowModel(),
    onPaginationChange,
    autoResetPageIndex,
    ...(infiniteLoading ? {} : { getPaginationRowModel: getPaginationRowModel() }),
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: 'onEnd',
    keepPinnedRows,
  });

  useEffect(() => {
    if (!expanding) {
      table.toggleAllRowsExpanded(false);
    }
  }, [expanding, table]);

  const { loadingTable } = useLoadingTable({
    pageSize: Math.min(Math.max(pageSize, 5), DEFAULT_PAGE_SIZE),
    columnDefinitions: enabledColumnsDefinitions,
    columnPinning,
    enableSelection,
    enableSelectPinned,
    expanding,
    rowSelectionAppearance: rowSelectionProp?.appearance,
  });

  return { table, loadingTable, blocked };
}

export function buildColumnPinning<TData extends object>(pinnedGroups: PinnedGroupsState<TData>) {
  const getColDefIdsFromGroup = (columnDefinitions: PinnedGroupsState<TData>['left']) =>
    columnDefinitions.reduce<string[]>((accArr, colDef) => {
      const id = getColumnId(colDef);
      if (id) {
        accArr.push(id);
      }
      return accArr;
    }, []);

  return {
    left: getColDefIdsFromGroup(pinnedGroups.left),
    right: getColDefIdsFromGroup(pinnedGroups.right),
  };
}

export function buildAllTableColumns<TData extends object>({
  columnDefinitions,
  enableSelection,
  enableSelectPinned,
  expanding,
  rowSelectionAppearance,
  masterSelection = {},
}: {
  columnDefinitions: TableProps<TData>['columnDefinitions'];
  enableSelection: boolean;
  enableSelectPinned: boolean;
  expanding?: TableProps<TData>['expanding'];
  rowSelectionAppearance?: RowAppearance;
  masterSelection?: MasterSelectionOptions;
}) {
  return getTableColumnsDefinitions({
    columnDefinitions,
    enableSelection,
    enableSelectPinned,
    expanding,
    rowSelectionAppearance,
    masterSelection,
  });
}
