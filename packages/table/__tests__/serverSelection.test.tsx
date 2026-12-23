/* eslint-disable @cloud-ru/ssr-safe-react/domApi -- проверяем события и отметки реальной таблицы в jsdom. */
import { CheckSVG } from '@ds/icons/interface/system';
import { TEST_IDS as TOOLBAR_IDS } from '@ds/toolbar';
import { DataPersistStorage } from '@ds/utils';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { act, StrictMode, useEffect, useState } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';

import { createRequestPayload, parseQueryParamsString } from '@cloud-ru/ft-request-payload-transform';

import {
  getSelectionCellColumnDef,
  getTreeColumnDef,
  ServerTable,
  ServerTableProps,
  Table,
  TEST_IDS,
  ToolbarCheckBoxMode,
  useEntitiesTableState,
} from '../src';
import { SEARCH_DELAY } from '../src/components/ServerTable/constants';

type Item = { id: string; enabled?: boolean; children?: Item[] };
type Props = ServerTableProps<Item>;
type AllRowsProps = Extract<Props, { toolbarCheckBoxMode: 'allRows' }>;
type PageRowsProps = Extract<Props, { toolbarCheckBoxMode?: 'pageRows' }>;

const first = [{ id: 'match-1' }, { id: 'other-1' }];
const second = [{ id: 'match-2' }, { id: 'other-2' }];
const localRows = ['A', 'B', 'C', 'D'].map(id => ({ id }));
const tree = {
  items: [{ id: 'root', children: [{ id: 'leaf' }] }],
  total: 1,
  expanding: {
    getSubRows: (row: Item) => row.children,
    expandingColumnDefinition: { accessorKey: 'id', showToggle: true },
  },
};
const siblings = [{ id: 'root', children: [{ id: 'a' }, { id: 'b' }] }];
const nested = [{ id: 'root', children: [{ id: 'group', children: siblings[0].children }] }];
const onChange = vi.fn();
const selection: AllRowsProps['rowSelection'] = {
  enable: true,
  multiRow: true,
  state: {},
  onChange,
  selectedCount: 0,
  totalCount: 4,
};
const props: AllRowsProps = {
  columnDefinitions: [{ accessorKey: 'id', header: 'ID' }],
  items: first,
  limit: 2,
  total: 4,
  getRowId: item => item.id,
  onChangePage: vi.fn(),
  toolbarCheckBoxMode: ToolbarCheckBoxMode.AllRows,
  rowSelection: selection,
};
const env = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
let root: Root;
let container: HTMLDivElement;

function render(overrides: Partial<AllRowsProps> = {}) {
  act(() => root.render(<ServerTable {...props} {...overrides} />));
}

function renderSearchParent() {
  const onSearch = vi.fn();
  const load = vi.fn<(query: string, resolve: (items: Item[]) => void) => void>();
  const rowSelection = { ...selection, state: { 'match-1': true }, selectedCount: 1 };

  function Parent() {
    const { search, onSearchChange, onReset } = useEntitiesTableState({});
    const [items, setItems] = useState<Item[]>(first);

    useEffect(() => {
      if (!search) return;
      let active = true;
      load(search, rows => {
        if (active) setItems(rows);
      });
      return () => {
        active = false;
      };
    }, [search]);

    return (
      <>
        <button type='button' data-test-id='reset-search' onClick={onReset}>
          Reset
        </button>
        <ServerTable
          {...props}
          items={items}
          rowSelection={rowSelection}
          search={{
            state: search,
            onChange(value) {
              onSearchChange(value);
              onSearch(value);
            },
          }}
        />
      </>
    );
  }

  act(() => root.render(<Parent />));
  return { onSearch, load };
}

function renderPageTree(overrides: Partial<PageRowsProps> = {}) {
  act(() =>
    root.render(
      <ServerTable
        {...props}
        {...tree}
        items={siblings}
        toolbarCheckBoxMode='pageRows'
        rowSelection={{ enable: true, multiRow: true, onChange }}
        manualFiltering={false}
        {...overrides}
      />,
    ),
  );
}

function element(id: string, scope: HTMLElement = container) {
  const node = scope.querySelector<HTMLElement>(`[data-test-id="${id}"]`);
  if (!node) throw new Error(`Missing ${id}`);
  return node;
}

function toggle() {
  act(() => element(TEST_IDS.selectAll).click());
}

const standaloneColumns = [getSelectionCellColumnDef<Item>(true)];
const standaloneTreeColumns = [
  getTreeColumnDef<Item>({ accessorKey: 'id', header: 'Inner', enableSelection: true, showToggle: true }),
];

function Standalone({
  items = localRows,
  columns = standaloneColumns,
}: {
  items?: Item[];
  columns?: typeof standaloneColumns;
}) {
  const table = useReactTable<Item>({
    data: items,
    columns,
    getSubRows: tree.expanding.getSubRows,
    getCoreRowModel: getCoreRowModel(),
    getRowId: row => row.id,
  });
  const header = table.getFlatHeaders()[0];
  return (
    <div data-test-id='standalone' data-selection={JSON.stringify(table.getState().rowSelection)}>
      {flexRender(header.column.columnDef.header, header.getContext())}
      {table.getRowModel().rows.map(row => {
        const cell = row.getVisibleCells()[0];
        return (
          <div key={row.id} data-row-id={`inner-${row.id}`}>
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </div>
        );
      })}
    </div>
  );
}

function renderPinnedPage(overrides: Partial<PageRowsProps> = {}) {
  act(() =>
    root.render(
      <ServerTable
        {...props}
        items={localRows}
        manualPagination={false}
        offset={2}
        rowPinning={{ top: ['A'] }}
        keepPinnedRows
        enableSelectPinned
        toolbarCheckBoxMode='pageRows'
        rowSelection={{ enable: true, multiRow: true, onChange }}
        {...overrides}
      />,
    ),
  );
}

function clickSelection(id: string, shiftKey = false, occurrence = 0) {
  const cells = container.querySelectorAll(`[data-row-id="${id}"] [data-test-id="${TEST_IDS.rowSelect}"]`);
  act(() => {
    cells[occurrence].dispatchEvent(new MouseEvent('click', { bubbles: true, shiftKey }));
  });
}

function searchInput() {
  const input = element(TOOLBAR_IDS.search).querySelector('input');
  if (!input) throw new Error('Missing search input');
  return input;
}

function editSearch(value: string) {
  const input = searchInput();
  act(() => {
    input.setRangeText(value, 0, input.value.length, 'end');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

function flushSearch(ms = SEARCH_DELAY) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

function saveSearch(storage: DataPersistStorage, search: string) {
  const pagination = { limit: 2, offset: 0 };
  if (storage === 'queryParams') {
    const original = window.location.href;
    const url = new URL(original);
    url.searchParams.set(
      'filters',
      createRequestPayload({ search, pagination, filter: [] }).toString({ encode: false }),
    );
    window.history.replaceState({}, '', url);
    onTestFinished(() => window.history.replaceState({}, '', original));
    return () =>
      parseQueryParamsString(new URL(window.location.href).searchParams.get('filters') ?? '', { decode: false });
  }

  const key = 'review_filter';
  window[storage].setItem(key, JSON.stringify({ search, pagination, filter: {} }));
  onTestFinished(() => window[storage].removeItem(key));
  return () => JSON.parse(window[storage].getItem(key) ?? 'null');
}

function counts(selected: number, total: number) {
  expect(element(TOOLBAR_IDS.bulkTool).textContent).toMatch(new RegExp(`\\b${selected} (?:of|из) ${total}(?!\\d)`));
}

function createBulkAction() {
  Object.defineProperty(document, 'fonts', { value: new EventTarget(), configurable: true });
  onTestFinished(() => {
    Reflect.deleteProperty(document, 'fonts');
  });
  const onClick = vi.fn();
  const bulkActions = [{ label: 'Apply', icon: CheckSVG, onClick, 'data-test-id': 'apply-selection' }];
  return { onClick, bulkActions };
}

describe('ServerTable selection', () => {
  beforeEach(() => {
    env.IS_REACT_ACT_ENVIRONMENT = true;
    vi.stubGlobal('CSS', { escape: (value: string) => value });
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      },
    );
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    onChange.mockClear();
  });

  afterEach(() => {
    act(() => root.unmount());
    vi.useRealTimers();
    container.remove();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    env.IS_REACT_ACT_ENVIRONMENT = false;
  });

  it('requires stable IDs and external selection in allRows', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render({ getRowId: undefined });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('getRowId'));
    expect(container.querySelector(`[data-test-id="${TEST_IDS.rowSelect}"]`)).toBeNull();
  });

  it.each(['enable', 'multiRow', 'state', 'onChange', 'selectedCount', 'totalCount'])(
    'disables allRows without %s',
    field => {
      // Неполная конфигурация из JavaScript не должна включать локальный выбор.
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      const incomplete = { ...selection };
      Reflect.deleteProperty(incomplete, field);
      render({ rowSelection: incomplete });
      expect(warn).toHaveBeenCalledWith(expect.stringContaining(field));
      expect(container.querySelector(`[data-test-id="${TEST_IDS.selectAll}"]`)).toBeNull();
      expect(container.querySelector(`[data-test-id="${TEST_IDS.rowSelect}"]`)).toBeNull();
    },
  );

  it('should accept false but warn about a non-boolean, non-function enable', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render({ rowSelection: { ...selection, enable: false } });
    expect(warn).not.toHaveBeenCalled();
    expect(container.querySelector(`[data-test-id="${TEST_IDS.rowSelect}"]`)).toBeNull();

    const invalid = { ...selection };
    Reflect.set(invalid, 'enable', 'false');
    render({ rowSelection: invalid });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('enable'));
    expect(container.querySelector(`[data-test-id="${TEST_IDS.rowSelect}"]`)).toBeNull();
  });

  it('waits for service state after a row click, selectAll and clearAll', () => {
    const rowSelection = { ...selection, state: { 'other-2': true }, selectedCount: 1 };
    render({ rowSelection });
    act(() => element(TEST_IDS.rowSelect).click());
    expect(onChange).toHaveBeenLastCalledWith({ 'other-2': true, 'match-1': true }, 'toggle');
    counts(1, 4);
    expect(container.querySelector('[data-selected]')).toBeNull();
    toggle();
    expect(onChange).toHaveBeenLastCalledWith({ 'other-2': true, 'match-1': true, 'other-1': true }, 'selectAll');
    counts(1, 4);
    render({ rowSelection: { ...selection, state: { 'match-1': true, 'other-1': true }, selectedCount: 4 } });
    toggle();
    expect(onChange).toHaveBeenLastCalledWith({}, 'clearAll');
    counts(4, 4);
    expect(container.querySelectorAll('[data-selected]')).toHaveLength(2);
  });

  it('keeps service counts through pagination, search, sorting and refresh without inferred resets', () => {
    const rowSelection = { ...selection, state: { 'match-1': true }, selectedCount: 150, totalCount: 10000 };
    const onRefresh = vi.fn();
    render({ rowSelection });
    counts(150, 10000);
    render({ rowSelection, items: second, offset: 2 });
    counts(150, 10000);
    render({
      rowSelection,
      items: [first[0], second[0]],
      total: 2,
      search: { state: 'match', onChange: vi.fn() },
      sorting: { state: [{ id: 'id', desc: true }], onChange: vi.fn() },
      onRefresh,
    });
    act(() => element(TOOLBAR_IDS.refreshButton).click());
    expect(onRefresh).toHaveBeenCalledOnce();
    counts(150, 10000);
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each(['queryParams', 'sessionStorage', 'localStorage'] as const)(
    'restores the saved search from %s and sends it exactly once',
    storage => {
      vi.useFakeTimers();
      const onSearch = vi.fn();
      const readSaved = saveSearch(storage, 'orders');

      render({
        search: { state: '', onChange: onSearch },
        savedState: { id: 'review', filterQueryKey: 'filters', storages: [storage] },
      });
      expect(onSearch).not.toHaveBeenCalled();
      flushSearch();
      expect(searchInput().value).toBe('orders');
      expect(onSearch.mock.calls).toEqual([['orders']]);
      expect(readSaved()).toMatchObject({ search: 'orders' });
    },
  );

  it('restores the saved search once when Strict Mode replays mount effects', () => {
    vi.useFakeTimers();
    const readSaved = saveSearch('sessionStorage', 'orders');
    const onSearch = vi.fn();
    act(() =>
      root.render(
        <StrictMode>
          <ServerTable
            {...props}
            search={{ state: '', onChange: onSearch }}
            savedState={{ id: 'review', filterQueryKey: 'filters', storages: ['sessionStorage'] }}
          />
        </StrictMode>,
      ),
    );
    flushSearch();
    expect(searchInput().value).toBe('orders');
    expect(onSearch.mock.calls).toEqual([['orders']]);
    expect(readSaved()).toMatchObject({ search: 'orders' });
  });

  it.each([
    { sent: ['a', 'ab', 'a'], updates: ['a'], next: 'ac' },
    { sent: ['alpha', 'alpha '], updates: ['alpha', 'alpha'], next: 'beta' },
  ])('restores the previous query from history after repeated queries and $next', ({ sent, updates, next }) => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    const navigate = (state: string) => render({ search: { state, onChange: onSearch } });
    navigate('');
    for (const input of sent) {
      editSearch(input);
      flushSearch();
    }
    for (const value of updates) navigate(value);
    editSearch(next);
    flushSearch();
    navigate(next);
    expect(searchInput().value).toBe(next);
    navigate(updates[0]);
    flushSearch();
    expect(searchInput().value).toBe(updates[0]);
    expect(onSearch.mock.calls).toEqual([...sent, next].map(value => [value.trim()]));
  });

  it.each([
    { initial: '', sent: ['a', 'ab', 'a'] },
    { initial: 'a', sent: ['ab', 'a'] },
  ])('keeps the draft while previous submissions arrive during debounce from $initial', ({ initial, sent }) => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    const updateSearch = (state: string) => render({ search: { state, onChange: onSearch } });
    updateSearch(initial);
    for (const value of sent) {
      editSearch(value);
      flushSearch();
    }
    editSearch('ax');
    for (const value of sent) updateSearch(value);
    flushSearch();
    expect(searchInput().value).toBe('ax');
    expect(onSearch.mock.calls).toEqual([...sent, 'ax'].map(value => [value]));
  });

  it.each([{ confirmed: ['second'] }, { confirmed: ['second', 'third', 'fourth'] }])(
    'accepts an external reset after the parent skipped a clear and confirmed $confirmed',
    ({ confirmed }) => {
      vi.useFakeTimers();
      const onSearch = vi.fn();
      const updateSearch = (state: string) => render({ search: { state, onChange: onSearch } });
      updateSearch('first');
      editSearch('');
      flushSearch();
      for (const value of confirmed) {
        editSearch(value);
        flushSearch();
        updateSearch(value);
      }
      updateSearch('');
      flushSearch();
      expect(searchInput().value).toBe('');
      expect(onSearch.mock.calls).toEqual(['', ...confirmed].map(value => [value]));
    },
  );

  it('debounces rapid input and keeps spaces and selection when the service updates only the data', () => {
    vi.useFakeTimers();
    const { onSearch, load } = renderSearchParent();
    editSearch('cl');
    act(() => {
      vi.advanceTimersByTime(SEARCH_DELAY - 1);
    });
    editSearch('cloud');
    act(() => {
      vi.advanceTimersByTime(SEARCH_DELAY - 1);
    });
    expect(onSearch).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(onSearch.mock.calls).toEqual([['cloud']]);

    editSearch('cloud ');
    act(() => load.mock.calls[0][1](second));
    expect(searchInput().value).toBe('cloud ');
    editSearch(searchInput().value + 'one  ');
    expect(searchInput().value).toBe('cloud one  ');
    flushSearch();
    expect(onSearch.mock.calls).toEqual([['cloud'], ['cloud one']]);
    expect(searchInput().value).toBe('cloud one');
    counts(1, 4);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('uses the latest callback without restarting the timer and cancels input on unmount', () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    const onUpdatedSearch = vi.fn();
    render({ search: { state: 'lo', onChange: onSearch } });
    editSearch('');
    act(() => {
      vi.advanceTimersByTime(SEARCH_DELAY - 1);
    });
    render({ search: { state: 'lo', onChange: onUpdatedSearch } });
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(onSearch).not.toHaveBeenCalled();
    expect(onUpdatedSearch.mock.calls).toEqual([['']]);

    editSearch('new');
    act(() => root.render(null));
    flushSearch();
    expect(onUpdatedSearch).toHaveBeenCalledTimes(1);
  });

  it('keeps the latest query and results when the parent rejects a stale response', () => {
    vi.useFakeTimers();
    const { onSearch, load } = renderSearchParent();
    editSearch('l');
    flushSearch();
    editSearch('lo');
    flushSearch();
    expect(load.mock.calls.map(([query]) => query)).toEqual(['l', 'lo']);
    act(() => load.mock.calls[1][1](second));
    act(() => load.mock.calls[0][1](first));
    expect(element(TEST_IDS.bodyRow).getAttribute('data-row-id')).toBe('match-2');
    expect(searchInput().value).toBe('lo');
    editSearch(searchInput().value + 'w');
    flushSearch();
    expect(onSearch.mock.calls).toEqual([['l'], ['lo'], ['low']]);
    expect(searchInput().value).toBe('low');
  });

  it('keeps a pending search across an external reset and accepts a new reset after submission', () => {
    vi.useFakeTimers();
    const { onSearch, load } = renderSearchParent();
    editSearch('first');
    flushSearch();
    editSearch('second');
    act(() => element('reset-search').click());
    act(() => load.mock.calls[0][1](second));
    expect(searchInput().value).toBe('second');
    flushSearch();
    expect(onSearch.mock.calls).toEqual([['first'], ['second']]);
    act(() => element('reset-search').click());
    flushSearch();
    expect(searchInput().value).toBe('');
    expect(onSearch.mock.calls).toEqual([['first'], ['second']]);
  });

  it('accepts an external query even when it arrived after a newer submission', () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    render({ search: { state: '', onChange: onSearch } });
    editSearch('l');
    flushSearch();
    editSearch('lo');
    flushSearch();
    render({ search: { state: 'l', onChange: onSearch } });
    expect(searchInput().value).toBe('l');
    flushSearch();
    expect(onSearch.mock.calls).toEqual([['l'], ['lo']]);
  });

  it('keeps typing when the URL returns the previous query during debounce', () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    const navigate = (state: string) => render({ search: { state, onChange: onSearch } });
    navigate('');
    editSearch('l');
    flushSearch();
    editSearch('lo');
    flushSearch(100);
    navigate('l');
    expect(searchInput().value).toBe('lo');
    editSearch(searchInput().value + 'w');
    flushSearch();
    expect(searchInput().value).toBe('low');
    expect(onSearch.mock.calls).toEqual([['l'], ['low']]);
  });

  it('submits a clear on time despite a late URL update and follows history afterwards', () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    const navigate = (state: string) => render({ search: { state, onChange: onSearch } });
    navigate('');
    editSearch('low');
    flushSearch();
    editSearch('');
    const elapsed = 100;
    flushSearch(elapsed);
    navigate('low');
    expect(searchInput().value).toBe('');
    flushSearch(SEARCH_DELAY - elapsed - 1);
    expect(onSearch.mock.calls).toEqual([['low']]);
    flushSearch(1);
    expect(searchInput().value).toBe('');
    expect(onSearch.mock.calls).toEqual([['low'], ['']]);
    navigate('previous');
    flushSearch();
    expect(searchInput().value).toBe('previous');
    expect(onSearch.mock.calls).toEqual([['low'], ['']]);
  });

  it('should reset the parent card and its leaf without clearing other pages', () => {
    const { bulkActions, onClick } = createBulkAction();
    const rowSelection = { enable: true, multiRow: true, initialState: { other: true }, onChange };
    act(() =>
      root.render(
        <ServerTable
          {...props}
          {...tree}
          view='cards'
          toolbarCheckBoxMode='pageRows'
          rowSelection={rowSelection}
          bulkActions={bulkActions}
        />,
      ),
    );
    act(() => element(TEST_IDS.card).click());
    counts(1, 1);
    expect(element(TEST_IDS.card).hasAttribute('data-checked')).toBe(true);
    act(() => element('apply-selection').click());
    expect(onClick).toHaveBeenCalledWith({ leaf: true }, expect.any(Function));
    act(() => onClick.mock.calls[0][1]());
    counts(0, 1);
    expect(element(TEST_IDS.card).hasAttribute('data-checked')).toBe(false);
    expect(onChange).toHaveBeenLastCalledWith({ other: true });
  });

  describe('tree selection across renders', () => {
    it('should clear the original parent and leaves when a bulk action finishes on another page', () => {
      const { bulkActions, onClick } = createBulkAction();
      const cards = { view: 'cards', limit: 1, total: 2, bulkActions } as const;
      renderPageTree(cards);
      act(() => element(TEST_IDS.card).click());
      act(() => element('apply-selection').click());
      expect(onClick).toHaveBeenCalledWith({ a: true, b: true }, expect.any(Function));
      const reset = onClick.mock.calls[0][1];

      renderPageTree({ ...cards, items: [{ id: 'another' }], offset: 1 });
      act(() => element(TEST_IDS.card).click());
      act(() => reset());
      expect(onChange).toHaveBeenLastCalledWith({ another: true });
      counts(1, 1);
      renderPageTree(cards);
      counts(0, 2);
      expect(element(TEST_IDS.card).hasAttribute('data-checked')).toBe(false);
    });

    it.each(['table', 'cards'] as const)('selects a partial group before clearing available leaves in %s', view => {
      const retained = { hidden: true, locked: true };
      renderPageTree({
        view,
        items: [{ id: 'root', children: [{ id: 'a' }, { id: 'b' }, { id: 'locked' }] }],
        rowSelection: {
          enable: row => row.id !== 'locked',
          multiRow: true,
          initialState: { ...retained, a: true },
          onChange,
        },
      });
      const clickGroup = () => act(() => element(view === 'cards' ? TEST_IDS.card : TEST_IDS.tree.checkbox).click());
      counts(1, 2);
      clickGroup();
      counts(2, 2);
      clickGroup();
      counts(0, 2);
      expect(onChange.mock.calls).toEqual([[{ ...retained, a: true, b: true, root: true }], [retained]]);
    });

    it('should derive a checked group during local search without writing parent IDs', () => {
      const rowSelection = { enable: true, multiRow: true, initialState: { a: true }, onChange };
      const search = (state: string) =>
        renderPageTree({ items: nested, rowSelection, search: { state, onChange: vi.fn() } });
      search('');
      counts(1, 2);
      search('a');
      counts(1, 1);
      expect(onChange).not.toHaveBeenCalled();
      expect(element(TEST_IDS.tree.checkbox).querySelector('input')?.checked).toBe(true);
      search('');
      counts(1, 2);
      expect(onChange).not.toHaveBeenCalled();
      expect(element(TEST_IDS.tree.checkbox).querySelector('input')?.indeterminate).toBe(true);
    });

    it('should leave controlled leaf IDs unchanged on mount and when items are replaced', () => {
      const rowSelection = { enable: true, multiRow: true, state: { a: true, b: true }, onChange };
      renderPageTree({ items: nested, rowSelection });
      expect(onChange).not.toHaveBeenCalled();
      renderPageTree({ items: [...nested], rowSelection });
      expect(onChange).not.toHaveBeenCalled();
      expect(element(TEST_IDS.tree.checkbox).querySelector('input')?.checked).toBe(true);
    });

    it('should update both ancestors in the same change as the clicked leaf', () => {
      renderPageTree({ items: nested, expanding: { ...tree.expanding, initialState: true } });
      const clickLeaf = (id: string) => {
        const checkbox = container.querySelector<HTMLElement>(
          `[data-row-id="${id}"] [data-test-id="${TEST_IDS.tree.checkbox}"]`,
        );
        if (!checkbox) throw new Error(`Missing checkbox for ${id}`);
        act(() => checkbox.click());
      };
      clickLeaf('a');
      clickLeaf('b');
      clickLeaf('a');
      expect(onChange.mock.calls).toEqual([
        [{ a: true }],
        [{ a: true, b: true, group: true, root: true }],
        [{ b: true }],
      ]);
      counts(1, 2);
    });

    it('should expose a checked parent to onRowClick when the service supplies only leaves', () => {
      const onRowClick = vi.fn<NonNullable<AllRowsProps['onRowClick']>>((_, row) => row.toggleSelected());
      render({
        ...tree,
        items: nested,
        rowSelection: { ...selection, state: { a: true, b: true }, selectedCount: 2, totalCount: 2 },
        onRowClick,
      });
      expect(element(TEST_IDS.bodyRow).hasAttribute('data-selected')).toBe(true);
      act(() => element(TEST_IDS.bodyRow).click());
      expect(onRowClick.mock.calls[0][1].selected).toBe(true);
      expect(onChange.mock.calls).toEqual([[{}, 'toggle']]);
    });

    it('should uncheck a partially selected card after clearing search and select both leaves on click', () => {
      const search = (state: string) => renderPageTree({ view: 'cards', search: { state, onChange: vi.fn() } });
      search('a');
      counts(0, 1);
      act(() => element(TOOLBAR_IDS.checkbox).querySelector('input')?.click());
      counts(1, 1);
      expect(element(TEST_IDS.card).hasAttribute('data-checked')).toBe(true);
      search('');
      counts(1, 2);
      expect(element(TEST_IDS.card).hasAttribute('data-checked')).toBe(false);
      expect(onChange).toHaveBeenCalledTimes(1);
      act(() => element(TEST_IDS.card).click());
      counts(2, 2);
      expect(onChange).toHaveBeenLastCalledWith({ root: true, a: true, b: true });
    });

    it('should deselect a card when the service supplies all leaf IDs without parents', () => {
      render({
        ...tree,
        view: 'cards',
        items: nested,
        rowSelection: { ...selection, state: { a: true, b: true, other: true }, selectedCount: 2, totalCount: 2 },
      });
      counts(2, 2);
      expect(element(TEST_IDS.card).hasAttribute('data-checked')).toBe(true);
      act(() => element(TEST_IDS.card).click());
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({ other: true }, 'toggle');
    });

    it('should disable an empty group for selection while allowing expansion', () => {
      render({
        ...tree,
        items: siblings,
        rowSelection: { ...selection, enable: row => row.id === 'root', totalCount: 0 },
      });
      expect(element(TEST_IDS.tree.checkbox).querySelector('input')?.disabled).toBe(true);
      act(() => element(TEST_IDS.tree.node).click());
      act(() => element(TEST_IDS.tree.chevron).click());
      expect(container.querySelectorAll(`[data-test-id="${TEST_IDS.tree.node}"]`)).toHaveLength(3);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('should not count a group as a leaf when only its name matches the search', () => {
      const options = {
        items: nested,
        search: { state: 'group', onChange: vi.fn() },
        rowSelection: {
          enable: true,
          multiRow: true,
          initialState: { root: true, group: true, a: true, b: true },
          onChange,
        },
      };
      renderPageTree(options);
      counts(0, 0);
      expect(element(TEST_IDS.tree.checkbox).querySelector('input')?.disabled).toBe(true);
      toggle();
      act(() => element(TEST_IDS.tree.node).click());
      renderPageTree({ ...options, view: 'cards' });
      expect(element(TEST_IDS.card).hasAttribute('data-checked')).toBe(false);
      act(() => element(TEST_IDS.card).click());
      expect(onChange).not.toHaveBeenCalled();
      renderPageTree({ ...options, view: 'cards', search: { state: '', onChange: vi.fn() } });
      counts(2, 2);
      expect(element(TEST_IDS.card).hasAttribute('data-checked')).toBe(true);
    });

    it('should keep the same selection across views and skip disabled branches on keyboard selection', () => {
      const items = [
        {
          id: 'root',
          children: [
            { id: 'empty', children: [{ id: 'disabled' }] },
            { id: 'group', children: [{ id: 'a' }] },
          ],
        },
      ];
      const rowSelection: PageRowsProps['rowSelection'] = {
        enable: row => row.id !== 'disabled',
        multiRow: true,
        onChange,
      };
      renderPageTree({ items, rowSelection, view: 'cards' });
      act(() => {
        element(TEST_IDS.card).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      });
      expect(onChange).toHaveBeenCalledWith({ root: true, group: true, a: true });
      renderPageTree({ items, rowSelection, view: 'table' });
      counts(1, 1);
      expect(element(TEST_IDS.tree.checkbox).querySelector('input')?.checked).toBe(true);
      expect(onChange).toHaveBeenCalledTimes(1);
      act(() => element(TEST_IDS.tree.checkbox).click());
      expect(onChange).toHaveBeenLastCalledWith({});
    });
  });

  it('should update all parents and eligible leaves in a single pageRows change per click', () => {
    const items = [{ id: 'root', children: [{ id: 'branch', children: [{ id: 'leaf' }, { id: 'disabled' }] }] }];
    const rowSelection = { multiRow: true, initialState: { other: true }, onChange };
    act(() =>
      root.render(
        <ServerTable
          {...props}
          {...tree}
          items={items}
          toolbarCheckBoxMode='pageRows'
          rowSelection={{ ...rowSelection, enable: row => row.id !== 'disabled' }}
        />,
      ),
    );
    toggle();
    counts(1, 1);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({ other: true, root: true, branch: true, leaf: true });
    toggle();
    counts(0, 1);
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenLastCalledWith({ other: true });
  });

  it('should respect changed permissions for the same items when toggling a parent', () => {
    const items = [{ id: 'root', children: [{ id: 'a' }, { id: 'b' }] }];
    render({ ...tree, items });
    render({ ...tree, items, rowSelection: { ...selection, enable: row => row.id !== 'b', totalCount: 1 } });
    act(() => element(TEST_IDS.tree.checkbox).click());
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({ root: true, a: true }, 'toggle');
  });

  it('should select available children after a data error clears without replacing items', () => {
    render({ ...tree, dataError: true });
    render({ ...tree, dataError: false });
    act(() => element(TEST_IDS.tree.checkbox).click());
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({ root: true, leaf: true }, 'toggle');
  });

  it('should update a partially checked group when its unselected leaf becomes unavailable', () => {
    const items = [{ id: 'root', children: [{ id: 'branch', children: [{ id: 'a' }, { id: 'b' }] }] }];
    const rowSelection = { ...selection, state: { a: true }, selectedCount: 1, totalCount: 2 };
    const parent = () => element(TEST_IDS.tree.checkbox).querySelector('input');
    render({ ...tree, items, rowSelection });
    expect(parent()?.indeterminate).toBe(true);

    render({ ...tree, items, rowSelection: { ...rowSelection, enable: row => row.id !== 'b', totalCount: 1 } });
    expect(parent()?.checked).toBe(true);
    expect(parent()?.indeterminate).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('should derive the parent checkbox from external selection without emitting a toggle', () => {
    const items = [{ id: 'root', children: [{ id: 'branch', children: [{ id: 'leaf' }] }] }];
    const renderTree = () =>
      render({
        ...tree,
        items,
        rowSelection: { ...selection, state: { leaf: true }, selectedCount: 1, totalCount: 1 },
      });

    renderTree();
    expect(element(TEST_IDS.selectAll).querySelector('input')?.checked).toBe(true);
    expect(element(TEST_IDS.tree.checkbox).querySelector('input')?.checked).toBe(true);
    expect(element(TEST_IDS.tree.checkbox).querySelector('input')?.indeterminate).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
    act(() => element(TEST_IDS.tree.chevron).click());
    expect(container.querySelectorAll(`[data-test-id="${TEST_IDS.tree.checkbox}"]`)).toHaveLength(2);
    act(() => element(TEST_IDS.tree.chevron).click());
    renderTree();
    expect(onChange).not.toHaveBeenCalled();

    act(() => element(TEST_IDS.tree.checkbox).click());
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({}, 'toggle');
  });

  it('only proposes eligible IDs from the current items and leaves earlier pages to the service', () => {
    const rowSelection: AllRowsProps['rowSelection'] = {
      ...selection,
      enable: row => row.original.enabled !== false,
    };
    render({ rowSelection });
    render({ rowSelection, items: [second[0], { ...second[1], enabled: false }], offset: 2 });
    toggle();
    expect(onChange).toHaveBeenCalledWith({ 'match-2': true }, 'selectAll');
    counts(0, 4);
  });

  it('blocks selecting on loading, error and zero available rows', () => {
    for (const props of [{ loading: true }, { dataError: true }]) {
      render(props);
      expect(container.querySelector(`[data-test-id="${TEST_IDS.selectAll}"] input:enabled`)).toBeNull();
      expect(container.querySelector(`[data-test-id="${TEST_IDS.rowSelect}"] input:enabled`)).toBeNull();
    }
    render({ rowSelection: { ...selection, totalCount: 0 } });
    toggle();
    counts(0, 0);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('keeps external actions available when search results shrink below the service selection count', () => {
    const { bulkActions, onClick } = createBulkAction();
    const state = { 'match-1': true, 'other-1': true, 'match-2': true };
    const rowSelection = { ...selection, state, selectedCount: 3, totalCount: 4 };
    render({ rowSelection, bulkActions });

    render({
      search: { state: 'match', onChange: vi.fn() },
      items: [first[0], second[0]],
      total: 2,
      rowSelection: { ...rowSelection, totalCount: 2 },
      bulkActions,
    });
    act(() => element('apply-selection').click());
    expect(onClick).toHaveBeenCalledWith(state, expect.any(Function));
    expect(onChange).not.toHaveBeenCalled();
    expect(element(TOOLBAR_IDS.bulkTool).textContent).toMatch(/3Apply$/);
    expect(element(TEST_IDS.selectAll).querySelector('[aria-checked="mixed"]')).not.toBeNull();

    render({ items: [], total: 0, rowSelection: { ...rowSelection, totalCount: 0 }, bulkActions });
    act(() => element('apply-selection').click());
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(onClick).toHaveBeenLastCalledWith(state, expect.any(Function));
    render({ rowSelection, bulkActions: [] });
    expect(container.querySelector('[data-test-id="apply-selection"]')).toBeNull();

    render({ rowSelection, bulkActions });
    expect(element(TOOLBAR_IDS.bulkTool).textContent).toMatch(/3 (?:of|из) 4Apply$/);
  });

  it('requests selectAll instead of clearing hidden IDs when equal counts contradict the search results', () => {
    const state = { 'other-1': true, 'other-2': true };
    const rowSelection = { ...selection, state, selectedCount: 2, totalCount: 4 };
    render({ rowSelection });
    render({
      search: { state: 'match', onChange: vi.fn() },
      items: [first[0], second[0]],
      total: 2,
      rowSelection: { ...rowSelection, totalCount: 2 },
    });
    expect(onChange).not.toHaveBeenCalled();
    toggle();
    expect(onChange).toHaveBeenCalledWith({ ...state, 'match-1': true, 'match-2': true }, 'selectAll');
  });

  it.each([
    { scope: 'all records', selectedCount: 2, totalCount: 3 },
    { scope: 'search results', selectedCount: 1, totalCount: 2 },
  ])('requests selectAll on both pages when both counters cover $scope', ({ selectedCount, totalCount }) => {
    const state = { A: true, X: true };
    for (const [offset, id] of ['A', 'B'].entries()) {
      render({
        items: [{ id }],
        limit: 1,
        offset,
        total: 2,
        search: { state: 'search', onChange: vi.fn() },
        rowSelection: { ...selection, state, selectedCount, totalCount },
      });
      counts(selectedCount, totalCount);
      toggle();
    }
    expect(onChange.mock.calls).toEqual([
      [state, 'selectAll'],
      [{ ...state, B: true }, 'selectAll'],
    ]);
  });

  it.each([0, 2])('clears all when only local page IDs are provided at offset %i', offset => {
    const state = Object.fromEntries(localRows.slice(offset, offset + 2).map(({ id }) => [id, true]));
    render({
      items: localRows,
      manualPagination: false,
      offset,
      rowSelection: { ...selection, state, selectedCount: 4 },
    });
    expect(container.querySelectorAll(`[data-test-id="${TEST_IDS.rowSelect}"] input:checked`)).toHaveLength(2);
    expect(element(TEST_IDS.selectAll).querySelector('input')?.checked).toBe(true);
    counts(4, 4);
    toggle();
    expect(onChange.mock.calls).toEqual([[{}, 'clearAll']]);
  });

  it('checks pinned rows for conflicts and proposes IDs from all local pages on selectAll', () => {
    render({
      items: localRows,
      manualPagination: false,
      offset: 2,
      rowPinning: { top: ['A'] },
      keepPinnedRows: true,
      enableSelectPinned: true,
      rowSelection: { ...selection, state: { C: true, D: true }, selectedCount: 4 },
    });
    expect(element(TEST_IDS.selectAll).querySelector('input')?.indeterminate).toBe(true);
    toggle();
    expect(onChange.mock.calls).toEqual([[{ A: true, B: true, C: true, D: true }, 'selectAll']]);
  });

  it('ignores a filtered pinned row and an unavailable result when checking service counts', () => {
    render({
      items: [...first, ...second],
      manualPagination: false,
      manualFiltering: false,
      search: { state: 'other', onChange: vi.fn() },
      rowPinning: { top: ['match-1'] },
      keepPinnedRows: true,
      enableSelectPinned: true,
      rowSelection: {
        ...selection,
        state: { 'other-1': true },
        enable: row => row.id !== 'other-2',
        selectedCount: 1,
        totalCount: 1,
      },
    });
    counts(1, 1);
    toggle();
    expect(onChange.mock.calls).toEqual([[{}, 'clearAll']]);
  });

  it('keeps selection in a nested Table independent of the outer service', () => {
    const innerChange = vi.fn();
    render({
      rowSelection: { ...selection, state: { 'match-1': true, 'other-1': true }, selectedCount: 4 },
      toolbarAfter: (
        <Table
          data-test-id='inner-table'
          data={second}
          getRowId={props.getRowId}
          columnDefinitions={props.columnDefinitions}
          toolbarCheckBoxMode='allRows'
          rowSelection={{ enable: true, multiRow: true, onChange: innerChange }}
        />
      ),
    });
    const innerToggle = element('inner-table').querySelector<HTMLElement>(`[data-test-id="${TEST_IDS.selectAll}"]`);
    act(() => innerToggle?.click());
    expect(innerChange.mock.calls).toEqual([[{ 'match-2': true, 'other-2': true }]]);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('requests clearAll on both pages when the service confirms all results with only the visible IDs', () => {
    for (const [offset, id] of ['A', 'B'].entries()) {
      render({
        items: [{ id }],
        limit: 1,
        offset,
        total: 2,
        rowSelection: { ...selection, state: { [id]: true }, selectedCount: 2, totalCount: 2 },
      });
      counts(2, 2);
      toggle();
    }
    expect(onChange.mock.calls).toEqual([
      [{}, 'clearAll'],
      [{}, 'clearAll'],
    ]);
  });

  it('excludes rows that become disabled on deselection even when enable is stable', () => {
    const rowSelection: PageRowsProps['rowSelection'] = {
      enable: row => row.id !== 'match-1' || row.getIsSelected(),
      multiRow: true,
      initialState: { 'match-1': true },
      onChange,
    };
    act(() => root.render(<ServerTable {...props} toolbarCheckBoxMode='pageRows' rowSelection={rowSelection} />));
    counts(1, 2);
    act(() => element(TEST_IDS.rowSelect).click());
    counts(0, 1);
    toggle();
    expect(onChange.mock.calls).toEqual([[{}], [{ 'other-1': true }]]);
    counts(1, 1);
  });

  it('rechecks permissions for counts and bulk actions when the same enable function reads new permissions', () => {
    const { bulkActions, onClick } = createBulkAction();
    const allowed = new Set(first.map(item => item.id));
    const page: PageRowsProps = {
      ...props,
      toolbarCheckBoxMode: 'pageRows',
      rowSelection: {
        enable: row => allowed.has(row.id),
        multiRow: true,
        state: { 'match-1': true, 'other-1': true },
        onChange,
      },
      bulkActions,
    };
    act(() => root.render(<ServerTable {...page} />));
    counts(2, 2);
    allowed.delete('match-1');
    act(() => root.render(<ServerTable {...page} />));
    counts(1, 1);
    act(() => element('apply-selection').click());
    expect(onClick).toHaveBeenCalledWith({ 'other-1': true }, expect.any(Function));
    allowed.clear();
    act(() => root.render(<ServerTable {...page} />));
    counts(0, 0);
    expect(container.querySelector('[data-test-id="apply-selection"]')).toBeNull();
    toggle();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('keeps the default page selection scoped to the current page', () => {
    const pageProps = {
      ...props,
      toolbarCheckBoxMode: undefined,
      rowSelection: { enable: true, multiRow: true, onChange },
    };
    act(() => root.render(<ServerTable {...pageProps} />));
    toggle();
    counts(2, 2);
    act(() => root.render(<ServerTable {...pageProps} items={second} offset={2} />));
    counts(0, 2);
    act(() => root.render(<ServerTable {...pageProps} />));
    counts(2, 2);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it.each([
    { from: 'C', to: 'A', expected: { A: true, C: true } },
    { from: 'A', to: 'D', expected: { A: true, C: true, D: true } },
  ])('selects the displayed Shift range from $from to $to across pinned and center rows', ({ from, to, expected }) => {
    renderPinnedPage();
    clickSelection(from);
    clickSelection(to, true);
    expect(onChange).toHaveBeenLastCalledWith(expected);
  });

  it.each(['pageRows', 'allRows'] as const)(
    'retains the Shift anchor when a controlled %s parent recreates columns',
    mode => {
      function Parent() {
        const [state, setState] = useState<AllRowsProps['rowSelection']['state']>({});
        const rowSelection = {
          enable: true,
          multiRow: true as const,
          state,
          onChange(next: typeof state) {
            setState(next);
            onChange(next);
          },
          selectedCount: Object.values(state).filter(Boolean).length,
          totalCount: 4,
        };
        return (
          <ServerTable
            {...props}
            columnDefinitions={[{ accessorKey: 'id', header: 'ID' }]}
            items={localRows}
            offset={2}
            manualPagination={false}
            keepPinnedRows
            enableSelectPinned
            rowPinning={{ top: ['A'] }}
            toolbarCheckBoxMode={mode}
            rowSelection={rowSelection}
          />
        );
      }
      act(() => root.render(<Parent />));
      clickSelection('A');
      clickSelection('D', true);
      expect(onChange.mock.calls).toEqual([[{ A: true }], [{ A: true, C: true, D: true }]]);
    },
  );

  it('distinguishes the pinned row and its copy in a Shift range', () => {
    renderPinnedPage({
      rowPinning: { top: ['D'] },
      copyPinnedRows: true,
      rowSelection: { enable: true, multiRow: true, initialState: { C: true }, onChange },
    });
    clickSelection('D');
    counts(2, 2);
    clickSelection('D', true, 1);
    counts(0, 2);
    expect(onChange).toHaveBeenLastCalledWith({ C: false, D: false });
  });

  it('isolates Shift ranges in standalone tables sharing one selection column', () => {
    act(() =>
      root.render(
        <>
          <Standalone />
          <Standalone />
        </>,
      ),
    );
    clickSelection('inner-A');
    clickSelection('inner-C', false, 1);
    clickSelection('inner-D', true);
    expect(container.children[0].querySelectorAll('[data-row-id] input:checked')).toHaveLength(4);
    expect(container.children[1].querySelectorAll('[data-row-id] input:checked')).toHaveLength(1);
  });

  it.each(['header', 'cell'])('isolates the standalone checkbox in the outer %s', placement => {
    const inHeader = placement === 'header';
    render({
      items: [{ id: 'outer' }],
      rowSelection: { ...selection, state: { outer: true }, selectedCount: 4 },
      columnDefinitions: [
        {
          accessorKey: 'id',
          header: () => inHeader && <Standalone items={first} />,
          cell: () => !inHeader && <Standalone items={tree.items} columns={standaloneTreeColumns} />,
        },
      ],
    });
    const inner = element('standalone');
    const id = inHeader ? TEST_IDS.selectAll : TEST_IDS.tree.node;
    act(() => element(id, inner).click());
    expect(onChange).not.toHaveBeenCalled();
    expect(JSON.parse(inner.dataset.selection ?? '{}')).toEqual(
      inHeader ? { 'match-1': true, 'other-1': true } : { root: true, leaf: true },
    );
  });

  it.each(['toolbar', 'pinned row'])('uses the nested standalone row order in the outer %s', placement => {
    const inner = <Standalone items={localRows.filter(row => row.id !== 'B')} />;
    render({
      items: localRows.filter(row => row.id !== 'C'),
      total: 3,
      limit: 3,
      rowPinning: placement === 'pinned row' ? { top: ['A'] } : undefined,
      toolbarAfter: placement === 'toolbar' ? inner : undefined,
      columnDefinitions: [
        { accessorKey: 'id', cell: ({ row }) => (placement === 'pinned row' && row.id === 'A' ? inner : row.id) },
      ],
    });
    clickSelection('inner-A');
    clickSelection('inner-D', true);
    expect(JSON.parse(element('standalone').dataset.selection ?? '{}')).toEqual({ A: true, C: true, D: true });
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each(['filtered', 'disabled'])('starts a new Shift range if the pinned anchor is %s', reason => {
    const items = [{ id: 'A' }, { id: 'X1' }, { id: 'X2' }];
    renderPinnedPage({ items, offset: 0, limit: 3, manualFiltering: false });
    clickSelection('A');
    renderPinnedPage({
      items,
      offset: 0,
      limit: 3,
      manualFiltering: false,
      search: { state: reason === 'filtered' ? 'X' : '', onChange: vi.fn() },
      rowSelection: { enable: row => reason !== 'disabled' || row.id !== 'A', multiRow: true, onChange },
    });
    clickSelection('X2', true);
    expect(onChange).toHaveBeenLastCalledWith({ A: true, X2: true });
    counts(1, 2);
  });

  it('ignores a missing anchor after paging and skips disabled rows in a Shift range', () => {
    renderPinnedPage({ offset: 0 });
    clickSelection('B');
    renderPinnedPage({ rowSelection: { enable: row => row.id !== 'C', multiRow: true, onChange } });
    clickSelection('A', true);
    expect(onChange).toHaveBeenLastCalledWith({ B: true, A: true });
    clickSelection('D', true);
    expect(onChange).toHaveBeenLastCalledWith({ B: true, A: true, D: true });
  });

  it('should update page actions when pinned rows from another page appear or disappear', () => {
    const { bulkActions, onClick } = createBulkAction();
    const pageProps: Props = {
      ...props,
      items: [...first, ...second],
      offset: 2,
      manualPagination: false,
      toolbarCheckBoxMode: ToolbarCheckBoxMode.PageRows,
      rowPinning: { top: ['match-1'] },
      enableSelectPinned: true,
      rowSelection: { enable: true, multiRow: true, onChange },
      bulkActions,
    };

    act(() => root.render(<ServerTable {...pageProps} keepPinnedRows />));
    act(() => element(TEST_IDS.rowSelect).click());
    counts(1, 3);
    act(() => element('apply-selection').click());
    expect(onClick).toHaveBeenCalledWith({ 'match-1': true }, expect.any(Function));

    act(() => root.render(<ServerTable {...pageProps} keepPinnedRows={false} />));
    counts(0, 2);
    expect(container.querySelector('[data-test-id="apply-selection"]')).toBeNull();
    act(() => root.render(<ServerTable {...pageProps} keepPinnedRows />));
    counts(1, 3);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('should block single selection during loading and data errors, then restore it', () => {
    const singleProps: Props = {
      ...props,
      toolbarCheckBoxMode: ToolbarCheckBoxMode.PageRows,
      rowSelection: { enable: true, onChange },
    };
    const enabledRadio = `[data-test-id="${TEST_IDS.rowSelect}"] input:enabled`;

    act(() => root.render(<ServerTable {...singleProps} loading />));
    expect(container.querySelector(enabledRadio)).toBeNull();

    act(() => root.render(<ServerTable {...singleProps} dataError />));
    expect(container.textContent).toContain(first[0].id);
    expect(container.querySelector(enabledRadio)).toBeNull();
    expect(onChange).not.toHaveBeenCalled();

    act(() => root.render(<ServerTable {...singleProps} />));
    act(() => element(TEST_IDS.rowSelect).click());
    expect(onChange).toHaveBeenCalledWith({ 'match-1': true });
  });

  it('should keep rows clickable on dataError when selection is not configured', () => {
    const onRowClick = vi.fn();
    const pageProps: Props = { ...props, toolbarCheckBoxMode: ToolbarCheckBoxMode.PageRows, rowSelection: undefined };
    act(() => root.render(<ServerTable {...pageProps} dataError onRowClick={onRowClick} />));
    act(() => element(TEST_IDS.bodyRow).click());
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });

  it('keeps single selection exclusive without a master checkbox', () => {
    act(() =>
      root.render(<ServerTable {...props} toolbarCheckBoxMode='pageRows' rowSelection={{ enable: true, onChange }} />),
    );
    const toggles = container.querySelectorAll<HTMLElement>(`[data-test-id="${TEST_IDS.rowSelect}"]`);
    act(() => toggles[0].click());
    act(() => toggles[1].click());
    expect(onChange).toHaveBeenLastCalledWith({ 'other-1': true });
    expect(container.querySelector(`[data-test-id="${TEST_IDS.selectAll}"]`)).toBeNull();
    expect(container.querySelector(`[data-test-id="${TOOLBAR_IDS.bulkTool}"]`)).toBeNull();
  });
});
