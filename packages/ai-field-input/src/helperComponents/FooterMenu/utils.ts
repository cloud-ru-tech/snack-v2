import { ItemProps } from '@ds/list';

import { TEST_IDS } from '../../constants';
import { AiFieldInputFooterMenuItem } from '../../types';

export function filterMenuItems(items: AiFieldInputFooterMenuItem[], query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return items;
  }

  return items.filter(item => item.label.toLowerCase().includes(normalizedQuery));
}

export function toDroplistItems(items: AiFieldInputFooterMenuItem[], onSelect?: (id: string) => void): ItemProps[] {
  return items.map(({ id, label, description }) => ({
    id,
    content: { 'data-test-id': TEST_IDS.utilsOptionContent(id), label, description },
    'data-test-id': TEST_IDS.menuItem,
    onClick: () => onSelect?.(id),
  }));
}
