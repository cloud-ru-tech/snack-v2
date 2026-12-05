import { SeparatorProps } from '../../../helperComponents';
import type { ListItemSupportProps } from '../types';

/** Поля заголовка группы, общие для сортируемого блока и его копии в `DragOverlay`. */
export type GroupHeaderContent = ListItemSupportProps &
  Pick<SeparatorProps, 'label' | 'beforeContent' | 'truncate' | 'divider' | 'groupVariant'>;
