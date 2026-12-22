import { isMobileLayout, LAYOUT_TYPE, LayoutType } from '@ds/adaptive';

export function isTabletOrMobileLayout(layoutType: LayoutType): boolean {
  return isMobileLayout(layoutType) || layoutType === LAYOUT_TYPE.Tablet;
}
