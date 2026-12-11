import { isBrowser } from '@ds/utils';

import { ColumnDefinition } from './types';

export type ExportTableData<TData> = {
  data: TData[];
  columnDefinitions: ColumnDefinition<TData>[];
  fileName?: string;
  /** Рассчитать ширину колонок в XLSX по содержимому */
  autoFitColumns?: boolean;
};

type ExportActionData<TData> = Required<Pick<ExportTableData<TData>, 'fileName' | 'data' | 'columnDefinitions'>>;

export type ExportMenuItem<TData> = {
  /** Название команды */
  label: string;
  /** Отключить команду */
  disabled?: boolean;
  /** Выполнить экспорт */
  onClick(options: ExportActionData<TData>): void | string | Promise<void | string>;
};

export type ExportSettings<TData> = {
  /** Имя файла */
  fileName: string;
  /** Экспортировать строки текущей страницы с учётом фильтров. По умолчанию true. */
  filterData?: boolean;
  /** Дополнительные команды меню экспорта после CSV и XLSX */
  items?: ExportMenuItem<TData>[];
  /** Обработчик экспорта в CSV */
  exportToCSV?(options: ExportActionData<TData>): void | string | Promise<void | string>;
  /** Обработчик экспорта в XLSX */
  exportToXLSX?(options: ExportActionData<TData>): void | Promise<void>;
};

const EXPORT_MAX_COLUMN_WIDTH = 50;
const EXPORT_COLUMN_PADDING = 4;

function createKeyAccessor(key: string) {
  const path = key.split('.');
  return (row: object): unknown => {
    let value: unknown = row;
    for (const field of path) {
      if (value == null) {
        return undefined;
      }
      value = (value as Record<string, unknown>)[field];
    }
    return value;
  };
}

function prepareExportRows<TData extends object>({ data, columnDefinitions }: ExportTableData<TData>) {
  const columns = columnDefinitions.flatMap(column => {
    if (column.meta?.skipOnExport) {
      return [];
    }

    const key = 'accessorKey' in column && typeof column.accessorKey === 'string' ? column.accessorKey : '';
    const accessor = 'accessorFn' in column ? column.accessorFn : undefined;
    const getValue = accessor ?? (key ? createKeyAccessor(key) : undefined);
    if (!getValue) {
      return [];
    }

    const header = typeof column.header === 'string' && column.header ? column.header : key || column.id || '';
    return [{ getValue, header }];
  });

  return [
    columns.map(({ header }) => header),
    ...data.map((row, index) =>
      columns.map(({ getValue }) => {
        const value = getValue(row, index);
        if ((typeof value === 'number' && Number.isFinite(value)) || typeof value === 'boolean') {
          return value;
        }
        return Array.isArray(value) ? value.join(', ') : String(value ?? '');
      }),
    ),
  ];
}

function download(blob: Blob, fileName: string, extension: 'csv' | 'xlsx') {
  if (isBrowser()) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName.toLowerCase().endsWith(`.${extension}`) ? fileName : `${fileName}.${extension}`;
    try {
      link.click();
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 0);
    }
  }
}

// OWASP CSV Injection: Excel может вычислить формулу даже внутри двойных кавычек.
const CSV_FORMULA_PREFIX = /^\s*[=+@＝＋－＠\t\r\n-]/;

function serializeCsvCell(value: string | number | boolean): string {
  const prefix = typeof value === 'string' && CSV_FORMULA_PREFIX.test(value) ? '\t' : '';
  return `"${prefix}${String(value).replaceAll('"', '""')}"`;
}

/** Скачать CSV в браузере и вернуть его содержимое без BOM */
export function exportToCSV<TData extends object>(options: ExportTableData<TData>): string {
  if (!isBrowser()) {
    return '';
  }

  const csv = prepareExportRows(options)
    .map(row => row.map(serializeCsvCell).join(','))
    .join('\n');
  download(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }), options.fileName ?? 'Table', 'csv');
  return csv;
}

/** Сформировать и скачать XLSX в браузере */
export async function exportToXLSX<TData extends object>(options: ExportTableData<TData>): Promise<void> {
  if (!isBrowser()) {
    return;
  }

  const rows = prepareExportRows(options);
  const columns = options.autoFitColumns
    ? rows[0].map((_, index) => {
        let width = 0;
        for (const row of rows) {
          width = Math.max(width, String(row[index]).length);
          if (width >= EXPORT_MAX_COLUMN_WIDTH) {
            break;
          }
        }
        return { width: Math.min(width, EXPORT_MAX_COLUMN_WIDTH) + EXPORT_COLUMN_PADDING };
      })
    : undefined;

  const { default: writeExcelFile } = await import('write-excel-file/browser');
  const blob = await writeExcelFile(rows, { columns }).toBlob();
  download(blob, options.fileName ?? 'Table', 'xlsx');
}
