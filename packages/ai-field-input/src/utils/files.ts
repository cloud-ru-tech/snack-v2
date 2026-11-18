import { partitionFiles, PartitionResult, UPLOAD_MODE } from '@ds/dropzone';

import { AiFieldInputFiles } from '../types';

/**
 * Тащат ли файлы: из файловой системы или из другого окна. Выделенный текст, ссылки и чипы редактора
 * дают другие типы данных, а не `Files`.
 */
export function isFileDrag(dataTransfer: DataTransfer | null | undefined): boolean {
  return Boolean(dataTransfer && Array.from(dataTransfer.types).includes('Files'));
}

/**
 * Отбор файлов, пришедших в поле перетаскиванием, через «плюс» или из буфера: в режиме `single` остаётся
 * первый файл, затем проверка `accept` и `maxSize`.
 */
export function pickFiles(
  files: File[],
  { mode, accept, maxSize }: Pick<AiFieldInputFiles, 'mode' | 'accept' | 'maxSize'>,
): PartitionResult {
  const picked = mode === UPLOAD_MODE.Single ? files.slice(0, 1) : files;
  return partitionFiles(picked, { accept, maxSize });
}
