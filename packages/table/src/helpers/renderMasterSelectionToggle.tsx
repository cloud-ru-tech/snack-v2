import { Checkbox } from '@ds/toggles';
import type { Table } from '@tanstack/react-table';
import { MouseEvent, ReactNode, useContext } from 'react';

import { TEST_IDS } from '../constants';
import { SelectAllCheckboxContext, useTableContext } from '../contexts';
import { MasterSelectionOptions } from '../types';
import { getLocalSelection, getSelectionScope } from './masterSelection';

type RenderMasterSelectionToggleParams<TData> = {
  table: Table<TData>;
  masterSelection: MasterSelectionOptions;
  className?: string;
};

// getSelectionCellColumnDef можно использовать и с отдельным экземпляром TanStack Table.
function getStandaloneSelection<TData>(table: Table<TData>, options: MasterSelectionOptions) {
  const { master, setSelected } = getLocalSelection(table, getSelectionScope(table, options));
  return { ...master, toggle: () => setSelected(!master.checked) };
}

function MasterSelectionToggle<TData>({
  table,
  masterSelection,
  className,
}: RenderMasterSelectionToggleParams<TData>): ReactNode {
  const context = useTableContext();
  const selectAll = useContext(SelectAllCheckboxContext);
  const selection = context.table === table && selectAll ? selectAll : getStandaloneSelection(table, masterSelection);
  const { checked, indeterminate, disabled } = selection;

  const handleMasterToggle = (event: MouseEvent) => {
    event.stopPropagation();
    if (!disabled) selection.toggle();
  };

  return (
    <div role='presentation' onClick={handleMasterToggle} className={className} data-test-id={TEST_IDS.selectAll}>
      <Checkbox
        data-test-id={TEST_IDS.renderMasterSelectionToggleCheckbox}
        size='xs'
        checked={checked}
        disabled={disabled}
        aria-checked={indeterminate ? 'mixed' : checked}
        indeterminate={indeterminate}
        tabIndex={-1}
      />
    </div>
  );
}

export function renderMasterSelectionToggle<TData>(props: RenderMasterSelectionToggleParams<TData>): ReactNode {
  if (props.table.options.enableMultiRowSelection === false) return null;
  return <MasterSelectionToggle {...props} />;
}
