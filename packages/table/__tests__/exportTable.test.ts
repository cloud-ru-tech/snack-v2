import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ExportTableData, exportToCSV, exportToXLSX } from '../src/exportTable';

const writeExcelFile = vi.hoisted(() => vi.fn(() => ({ toBlob: async () => new Blob() })));
vi.mock('write-excel-file/browser', () => ({ default: writeExcelFile }));

type Row = { profile: { user: { name: string } } | null; active: boolean };

const options: ExportTableData<Row> = {
  data: [
    { profile: { user: { name: 'A "B"' } }, active: false },
    { profile: null, active: true },
  ],
  columnDefinitions: [
    { accessorKey: 'profile.user.name', header: 'Name' },
    { accessorKey: 'active' },
    { id: 'index', accessorFn: (_, index) => index },
    { header: 'Computed', accessorFn: row => (row.active ? ['a', 'b'] : null) },
    { id: 'actions', header: 'Actions' },
    { id: 'private', accessorFn: () => 'secret', meta: { skipOnExport: true } },
  ],
};

describe('table export', () => {
  beforeEach(() => {
    vi.stubGlobal('URL', { createObjectURL: vi.fn(() => 'blob:test'), revokeObjectURL: vi.fn() });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should escape nested values and export computed columns in CSV', () => {
    expect(exportToCSV(options)).toBe(
      '"Name","active","index","Computed"\n"A ""B""","false","0",""\n"","true","1","a, b"',
    );
  });

  it.each(['=1+2', '+1', '-42', '@name', '\ttext', '\rtext', '\ntext', '  =1', '＝1', '＋1', '－1', '＠name'])(
    'should prefix formula-like CSV headers and values with a tab for %j',
    value => {
      const csv = exportToCSV({
        data: [{ value }],
        columnDefinitions: [{ accessorKey: 'value', header: value }],
      });

      expect(csv).toBe(`"\t${value}"\n"\t${value}"`);
    },
  );

  it('should escape computed CSV text and preserve negative numbers and ordinary text', () => {
    const csv = exportToCSV({
      data: [{ amount: -42, email: 'user@example.com' }],
      columnDefinitions: [
        { accessorKey: 'amount' },
        { accessorKey: 'email' },
        { header: 'Note', accessorFn: () => '=1,"quoted";\nnext' },
      ],
    });

    expect(csv).toBe('"amount","email","Note"\n"-42","user@example.com","\t=1,""quoted"";\nnext"');
  });

  it('should prefer accessorFn over accessorKey even for empty results', () => {
    expect(
      exportToCSV<Row>({
        data: options.data,
        columnDefinitions: [{ accessorKey: 'active', accessorFn: () => undefined }],
      }),
    ).toBe('"active"\n""\n""');
  });

  it('should preserve numbers and booleans and use empty cells for missing paths in XLSX', async () => {
    await exportToXLSX({ ...options, autoFitColumns: true });

    expect(writeExcelFile).toHaveBeenCalledWith(
      [
        ['Name', 'active', 'index', 'Computed'],
        ['A "B"', false, 0, ''],
        ['', true, 1, 'a, b'],
      ],
      { columns: [{ width: 9 }, { width: 10 }, { width: 9 }, { width: 12 }] },
    );
  });
});
