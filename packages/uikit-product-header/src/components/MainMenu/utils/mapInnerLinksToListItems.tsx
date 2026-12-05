import { BaseItemProps, getBaseItemTestId } from '@ds/list';

import { TEST_IDS } from '../../../constants';
import { InnerLink } from '../types';
import { getLinkEmblem } from './getLinkEmblem';

export function mapInnerLinksToListItems(items: InnerLink[]): BaseItemProps[] {
  return items.map(link => ({
    'data-test-id': getBaseItemTestId(link.id),
    id: link.id,
    content: { 'data-test-id': TEST_IDS.mapInnerLinksToListItemsOptionContent(link.id), label: link.label },
    beforeContent: getLinkEmblem(link),
    onClick: link.onClick,
    href: link.href,
    disabled: link.disabled,
  }));
}
