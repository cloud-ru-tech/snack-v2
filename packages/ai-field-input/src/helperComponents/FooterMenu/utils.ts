import { ChevronRightSVG } from '@ds/icons/interface/system';
import { ItemProps } from '@ds/list';
import { createElement } from 'react';

import { TEST_IDS } from '../../constants';
import { AiFieldInputFooterMenuItem } from '../../types';

export function filterMenuItems(items: AiFieldInputFooterMenuItem[], query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return items;
  }

  return items.filter(item => item.label.toLowerCase().includes(normalizedQuery));
}

export function toDroplistItems(
  items: AiFieldInputFooterMenuItem[],
  isMobile: boolean,
  onSelect?: (id: string) => void,
): ItemProps[] {
  return items.map(({ id, label, description, drillDown }) => ({
    id,
    content: { 'data-test-id': TEST_IDS.utilsOptionContent(id), label, description },
    afterContent: isMobile && drillDown ? createElement(ChevronRightSVG, { 'aria-hidden': true }) : undefined,
    'data-test-id': TEST_IDS.menuItem,
    onClick: () => onSelect?.(id),
  }));
}
