import DOMPurify from 'isomorphic-dompurify';
import { useMemo } from 'react';

import { TabsSegmentedItem } from '../../types';

// Внутри кнопки допустимо только строчное оформление без ссылок и других элементов управления.
const LABEL_CONFIG = {
  ALLOWED_TAGS: ['br', 'wbr', 'b', 'strong', 'i', 'em', 'u', 's', 'mark', 'sub', 'sup', 'code'],
  ALLOWED_ATTR: [],
  ALLOW_ARIA_ATTR: false,
  ALLOW_DATA_ATTR: false,
};

export function SegmentLabel({ label, className }: Pick<TabsSegmentedItem, 'label' | 'className'>) {
  const html = useMemo(() => DOMPurify.sanitize(label, LABEL_CONFIG), [label]);

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
