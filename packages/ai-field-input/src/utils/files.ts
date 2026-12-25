import { partitionFiles, PartitionResult, UPLOAD_MODE } from '@ds/dropzone';

import { AiFieldInputFiles } from '../types';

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
