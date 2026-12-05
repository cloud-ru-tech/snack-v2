import { CardNavigationProps } from '@ds/uikit-product-card-predefined';
import { MouseEventHandler } from 'react';

import { TEST_IDS } from '../../../../constants';
import { InnerLink } from '../../types';
import { getLinkEmblem } from '../../utils';

type FavoriteCardData = Pick<
  CardNavigationProps<'a'>,
  'title' | 'icon' | 'href' | 'onClick' | 'promoTag' | 'tooltip' | 'data-test-id'
>;

export function getCommonCardProps(service: InnerLink, onClick: MouseEventHandler<HTMLElement>): FavoriteCardData {
  return {
    title: service.label,
    icon: getLinkEmblem(service),
    href: service.href,
    onClick,
    promoTag: service.badge,
    'data-test-id': `header__drawer-menu__favorite-${service.id}`,
    tooltip: service.description ? { 'data-test-id': TEST_IDS.favoritesTooltip, tip: service.description } : undefined,
  };
}
