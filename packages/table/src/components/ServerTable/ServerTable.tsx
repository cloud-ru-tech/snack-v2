import { FiltersState } from '@ds/chips';
import { useEventHandler, useLayoutEffect } from '@ds/utils';
import { PaginationState } from '@tanstack/react-table';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { STATUS_APPEARANCE } from '../../helperComponents';
import { Table, TableInternal } from '../Table/Table';
import { ROW_SELECTION_ACTION, ServerTableProps, ToolbarCheckBoxMode } from '../types';
import { DEFAULT_PAGINATION_LIMIT, SEARCH_DELAY } from './constants';

function useServerSearch(search: ServerTableProps<object>['search']) {
  const state = search?.state;
  const previousState = useRef(state);
  const pending = useRef(false);
  const [input, setInput] = useState<string>();
  const submit = useEventHandler((value: string) => search?.onChange(value.trim()));

  useLayoutEffect(() => {
    if (input === undefined) return;
    pending.current = true;
    const timer = setTimeout(() => {
      pending.current = false;
      submit(input);
    }, SEARCH_DELAY);
    return () => clearTimeout(timer);
  }, [input, submit]);

  useLayoutEffect(() => {
    // Начальное значение не должно отменить поиск, восстановленный из savedState.
    if (state === previousState.current) return;
    previousState.current = state;
    // Пока пользователь вводит или очищает запрос, URL может содержать предыдущий текст.
    if (!pending.current) setInput(undefined);
  }, [state]);

  return {
    state: input ?? state ?? search?.initialState ?? '',
    onChange: setInput,
    loading: search?.loading,
    placeholder: search?.placeholder,
  };
}

export function ServerTable<TData extends object, TFilters extends FiltersState = Record<string, unknown>>({
  items,
  total = DEFAULT_PAGINATION_LIMIT,
  limit = DEFAULT_PAGINATION_LIMIT,
  offset = 0,
  onChangePage,
  search: searchProp,
  pagination,
  columnFilters,
  getRowId,
  rowSelection,
  toolbarCheckBoxMode,
  manualSorting = true,
  manualPagination = true,
  manualFiltering = true,
  ...rest
}: ServerTableProps<TData, TFilters>) {
  const allRows = toolbarCheckBoxMode === ToolbarCheckBoxMode.AllRows;
  const invalidSelection =
    allRows &&
    (typeof getRowId !== 'function' ||
      !rowSelection?.state ||
      (typeof rowSelection.enable !== 'boolean' && typeof rowSelection.enable !== 'function') ||
      rowSelection.multiRow !== true ||
      typeof rowSelection.onChange !== 'function' ||
      typeof rowSelection.selectedCount !== 'number' ||
      typeof rowSelection.totalCount !== 'number');
  const selection = useMemo(() => {
    if (!allRows) return rowSelection;
    if (invalidSelection) return undefined;
    return {
      ...rowSelection,
      onChange: (state: typeof rowSelection.state) => rowSelection.onChange(state, ROW_SELECTION_ACTION.Toggle),
    };
  }, [allRows, invalidSelection, rowSelection]);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && invalidSelection) {
      console.warn(
        'ServerTable: allRows requires getRowId and rowSelection with enable (boolean or function), multiRow: true, state, onChange, selectedCount and totalCount.',
      );
    }
  }, [invalidSelection]);

  const search = useServerSearch(searchProp);

  const handlePageChange = useCallback(
    ({ pageSize, pageIndex }: PaginationState) => onChangePage(pageIndex * pageSize, pageSize),
    [onChangePage],
  );

  const pageIndex = useMemo(() => Math.floor(offset / limit), [limit, offset]);
  const pageCount = useMemo(() => Math.ceil(total / limit), [limit, total]);

  return (
    <TableInternal
      {...rest}
      getRowId={getRowId}
      toolbarCheckBoxMode={toolbarCheckBoxMode}
      rowSelection={selection}
      externalSelection={allRows && !invalidSelection ? rowSelection : undefined}
      data={items || []}
      search={search}
      columnFilters={columnFilters}
      pageCount={pageCount}
      rowCount={total}
      pagination={{
        ...pagination,
        state: {
          pageIndex,
          pageSize: limit,
        },
        onChange: handlePageChange,
      }}
      pageSize={limit}
      manualSorting={manualSorting}
      manualFiltering={manualFiltering}
      manualPagination={manualPagination}
    />
  );
}

ServerTable.getRowActionsColumnDef = Table.getRowActionsColumnDef;
ServerTable.statusAppearances = STATUS_APPEARANCE;
ServerTable.getStatusColumnDef = Table.getStatusColumnDef;
