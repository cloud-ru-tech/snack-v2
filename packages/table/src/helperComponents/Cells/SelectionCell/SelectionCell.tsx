import { Checkbox, Radio } from '@ds/toggles';
import { Row, RowSelectionState } from '@tanstack/react-table';
import { MouseEvent } from 'react';

import { COLUMN_PIN_POSITION, DefaultColumns, TEST_IDS } from '../../../constants';
import { useRowContext, useTableContext } from '../../../contexts';
import { renderMasterSelectionToggle } from '../../../helpers';
import { ColumnDefinition, MasterSelectionOptions } from '../../../types';
import styles from './styles.module.scss';

// В Figma колонка включает отступ elementWrapper (8 px) и cellToggles (32 px).
const SELECTION_COLUMN_WIDTH = 40;

type RowPosition = { id: string; isTopRow: boolean };

// Экземпляр TanStack сохраняется при пересоздании колонок. Одна колонка может использоваться в нескольких таблицах.
const shiftAnchors = new WeakMap<object, RowPosition>();

function getRowsToToggle<TData>(
  { top, center }: { top: Row<TData>[]; center: Row<TData>[] },
  from: RowPosition,
  to: RowPosition,
) {
  // При copyPinnedRows одна запись занимает две разные позиции.
  const rows = top.length ? [...top, ...center] : center;
  const indexOf = ({ id, isTopRow }: RowPosition) =>
    rows.findIndex((row, index) => {
      const inTop = index < top.length;
      return row.id === id && isTopRow === inTop && row.getCanSelect();
    });
  const start = indexOf(from);
  const end = indexOf(to);
  if (start < 0 || end < 0) return [];
  return rows.slice(Math.min(start, end), Math.max(start, end) + 1);
}

export function getSelectionCellColumnDef<TData>(
  enableSelectPinned: boolean,
  masterSelection: MasterSelectionOptions = {},
): ColumnDefinition<TData> {
  return {
    id: DefaultColumns.Selection,
    pinned: COLUMN_PIN_POSITION.Left,
    noBodyCellPadding: true,
    noHeaderCellPadding: true,
    size: SELECTION_COLUMN_WIDTH,
    headerClassName: styles.selectionCellHeader,
    enableResizing: false,
    // Мастер-чекбокс («царь») выбора всех строк живёт в строке заголовков таблицы
    // (view='table'); в тулбаре он скрыт через showBulkCheckbox=false.
    header: ({ table }) => {
      const masterToggle = renderMasterSelectionToggle({
        table,
        masterSelection,
        className: styles.selectionCell,
      });

      return masterToggle;
    },
    cell: function SelectionCell({ row, table }) {
      const context = useTableContext();
      const { isTopRow } = useRowContext();
      // Вложенная TanStack-таблица может использовать эту колонку без собственного TableContext.
      const pageRows = context.table === table ? context.pageRows : undefined;
      const disabled = !row.getCanSelect();

      if (disabled || (!enableSelectPinned && row.getIsPinned())) return null;

      const { enableMultiRowSelection } = table.options;
      const isMulti = typeof enableMultiRowSelection === 'boolean' ? enableMultiRowSelection : true;
      const checked = row.getIsSelected();

      const handleCellClick = (e: MouseEvent) => {
        e.stopPropagation();
        globalThis.getSelection()?.removeAllRanges();

        const current = { id: row.id, isTopRow: Boolean(pageRows && isTopRow) };
        const previous = shiftAnchors.get(table);
        const range =
          e.shiftKey && isMulti && previous
            ? getRowsToToggle(pageRows ?? { top: [], center: table.getRowModel().rows }, previous, current)
            : [];
        if (range.length) {
          const changed: RowSelectionState = {};
          for (const item of range) {
            if (item.getCanSelect() && !item.getIsGrouped()) changed[item.id] = !checked;
          }
          table.setRowSelection(state => ({ ...state, ...changed }));
        } else {
          row.toggleSelected(!checked);
        }

        shiftAnchors.set(table, current);
      };

      return (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions
        <div onClick={handleCellClick} className={styles.selectionCell} data-test-id={TEST_IDS.rowSelect}>
          {isMulti ? (
            <Checkbox data-test-id={TEST_IDS.selectionCellCheckbox} size='xs' checked={checked} />
          ) : (
            <Radio data-test-id={TEST_IDS.selectionCellRadio} size='xs' checked={checked} />
          )}
        </div>
      );
    },
    meta: {
      skipOnExport: true,
    },
  };
}
