import { Dropzone, SIZE as DROPZONE_SIZE } from '@ds/dropzone';
import { ReactNode } from 'react';

import { TEST_IDS } from '../../constants';
import { aiFieldInputLocale } from '../../locale';
import styles from './styles.module.scss';

export type FileDropZoneProps = {
  /** Заголовок. Не задан — текст из локали. */
  title?: string;
  /** Описание под заголовком. */
  description?: ReactNode;
  /** Поле принимает несколько файлов: заголовок по умолчанию во множественном числе. */
  multiple: boolean;
  onFilesUpload(files: File[]): void;
};

/**
 * Зона сброса поверх рамки поля на время перетаскивания файла. Сброс принимает корень поля
 * (`useFileDrag`), зона только показывает, куда отпускать.
 */
export function FileDropZone({ title, description, multiple, onFilesUpload }: FileDropZoneProps) {
  const { t } = aiFieldInputLocale.useTranslations();

  return (
    <div className={styles.root}>
      <Dropzone
        className={styles.zone}
        size={DROPZONE_SIZE.S}
        onFilesUpload={onFilesUpload}
        data-test-id={TEST_IDS.dropZone}
      >
        <span className={styles.content}>
          <span className={styles.title}>{title ?? t(multiple ? 'dropZoneTitleMultiple' : 'dropZoneTitle')}</span>
          {description && <span className={styles.description}>{description}</span>}
        </span>
      </Dropzone>
    </div>
  );
}
