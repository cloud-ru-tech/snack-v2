import { CheckSVG } from '@ds/icons/interface/system';
import { getPageNumberTestId } from '@ds/pagination';
import { ROW_SELECTION_ACTION, RowSelectionState, ServerRowSelection } from '@ds/table';
import { TEST_IDS as TOOLBAR_IDS } from '@ds/toolbar';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { SAMPLE_USERS, User } from './fixtures';
import { TEST_IDS } from './testIds';

export function selectionControls(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const { bodyRow, rowSelect, selectAll } = TEST_IDS.component;

  return {
    canvas,
    clickRow: (index: number) => userEvent.click(canvas.getAllByTestId(rowSelect)[index]),
    toggle: () => userEvent.click(canvas.getByTestId(selectAll)),
    page: (number: number) => userEvent.click(canvas.getByTestId(getPageNumberTestId(number))),
    run: () => userEvent.click(canvas.getByTestId(TEST_IDS.table.bulkAction)),
    selectedRows: () => canvas.getAllByTestId(bodyRow).filter(row => row.hasAttribute('data-selected')),
    counts: (selected: number, total: number) =>
      waitFor(() => {
        expect(canvas.getByTestId(TOOLBAR_IDS.bulkTool)).toHaveTextContent(
          new RegExp(`\\b${selected} (?:of|из) ${total}\\b`),
        );
      }),
  };
}

export function createBulkAction(reset = true) {
  const onApply = fn<(selection: RowSelectionState) => void>();
  const action = {
    'data-test-id': TEST_IDS.table.bulkAction,
    label: 'Подтвердить выбор',
    icon: CheckSVG,
    onClick(state: RowSelectionState, resetRowSelection: () => void) {
      onApply(state);
      if (reset) resetRowSelection();
    },
  };
  return { action, onApply };
}

export async function checkPageRows(canvasElement: HTMLElement, { onApply }: ReturnType<typeof createBulkAction>) {
  const { canvas, counts, page, clickRow, toggle, run, selectedRows } = selectionControls(canvasElement);
  onApply.mockClear();
  await counts(2, 10);
  await page(2);
  await counts(0, 5);
  expect(canvas.queryByTestId(TEST_IDS.table.bulkAction)).not.toBeInTheDocument();
  await clickRow(0);
  await clickRow(1);
  await counts(2, 5);
  await toggle();
  await counts(5, 5);
  expect(selectedRows()).toHaveLength(5);
  await run();
  expect(onApply).toHaveBeenCalledWith({ 'u-11': true, 'u-12': true, 'u-13': true, 'u-14': true, 'u-15': true });
  await counts(0, 5);
  await page(1);
  await counts(2, 10);
  expect(selectedRows().map(row => row.getAttribute('data-row-id'))).toEqual(['u-1', 'u-3']);
}

// Сервис хранит общий выбор, а по команде «Выбрать всё» добавляет результаты текущего поиска.
export function useSelectionAcrossSearches(matches: User[]): ServerRowSelection<User> {
  const [state, setState] = useState<RowSelectionState>({});

  return {
    enable: true,
    multiRow: true,
    state,
    selectedCount: Object.values(state).filter(Boolean).length,
    totalCount: SAMPLE_USERS.length,
    onChange(next, action) {
      if (action === ROW_SELECTION_ACTION.SelectAll) {
        const added = Object.fromEntries(matches.map(user => [user.id, true]));
        setState(current => ({ ...current, ...added }));
      } else {
        setState(next);
      }
    },
  };
}
