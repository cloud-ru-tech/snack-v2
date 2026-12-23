import { ToolbarProps } from '@ds/toolbar';
import { ValueOf } from '@ds/utils';
import {
  CellContext,
  ColumnDef,
  ColumnMeta,
  ExpandedState,
  HeaderContext,
  PaginationState,
  RowSelectionOptions,
  RowSelectionState,
  SortingState,
} from '@tanstack/react-table';
import { ReactNode } from 'react';

import { COLUMN_ALIGN, COLUMN_PIN_POSITION, COLUMN_SETTINGS_MODE } from './constants';
import { EmptyStateProps, Except } from './helperComponents';

type ColumnAlign = ValueOf<typeof COLUMN_ALIGN>;
type ColumnPinPosition = ValueOf<typeof COLUMN_PIN_POSITION>;
type ColumnSettingsMode = ValueOf<typeof COLUMN_SETTINGS_MODE>;

type BaseColumnDefinition<TData> = Except<
  ColumnDef<TData>,
  | 'footer'
  | 'enablePinning'
  | 'enableGrouping'
  | 'enableColumnFilter'
  | 'filterFn'
  | 'enableGlobalFilter'
  | 'enableMultiSort'
  | 'enableHiding'
> & {
  /** Заголовок колонки */
  header?: ReactNode | ((ctx: HeaderContext<TData, unknown>) => ReactNode);
  /** Позиционирование заголовка колонки */
  headerAlign?: ColumnAlign;
  /** Позиционирование контента ячейки в теле таблицы */
  align?: ColumnAlign;
  /** Отключить паддинг у ячейки в теле таблицы */
  noBodyCellPadding?: boolean;
  /** Отключить паддинг у ячейки в шапке таблицы */
  noHeaderCellPadding?: boolean;
  /** Отключить смещение бордера слева у ячейки хедера */
  noHeaderCellBorderOffset?: boolean;
  /** CSS-класс для ячейки в теле таблицы */
  cellClassName?: string;
  /** CSS-класс для ячейки в шапке таблицы */
  headerClassName?: string;
  /** Метаданные колонки; `skipOnExport` — пропуск в экспорте */
  meta?: ColumnMeta<TData, unknown> & {
    skipOnExport?: boolean;
  };
};

type NormalColumnDefinition<TData> = BaseColumnDefinition<TData> & {
  pinned?: never;
};

type PinnedColumnDefinition<TData> = BaseColumnDefinition<TData> & {
  id: string;
  /** Закрепление колонки слева/справа в таблице */
  pinned: ColumnPinPosition;
  /** Размер ячейки */
  size: number;
};

type FilterableProps = {
  columnSettings?: {
    /** Название колонки в настройках таблицы */
    label?: string;
    /** Поведение колонки в меню настроек. По умолчанию `defaultVisible` */
    mode?: ColumnSettingsMode;
  };
} & ({ id: string } | { accessorKey: string });

type FilterableNormalColumnDefinition<TData> = NormalColumnDefinition<TData> & FilterableProps;
type FilterablePinnedColumnDefinition<TData> = PinnedColumnDefinition<TData> & FilterableProps;

export type FilterableColumnDefinition<TData> =
  FilterableNormalColumnDefinition<TData> | FilterablePinnedColumnDefinition<TData>;

export type ColumnDefinition<TData> =
  NormalColumnDefinition<TData> | PinnedColumnDefinition<TData> | FilterableColumnDefinition<TData>;

export type ColumnOrder = string[];

/** Область общего чекбокса в заголовке таблицы и на панели действий. */
export type MasterSelectionOptions = {
  isAllRowsMode?: boolean;
};

export type {
  RowActionsColumnDefProps,
  StatusColumnDefinitionProps,
  RowInfo,
  RowClickHandler,
  ActionsGenerator,
  CopyCellProps,
  MapStatusToAppearanceFnType,
  TreeColumnDefinitionProps,
} from './helperComponents';

export type {
  ColumnPinPosition,
  PaginationState,
  SortingState,
  RowSelectionState,
  RowSelectionOptions,
  EmptyStateProps,
  ToolbarProps,
  HeaderContext,
  CellContext,
  ExpandedState,
};
