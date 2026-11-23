import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { SIZE } from '@ds/site-tabs-segmented';

/** Desktop-раскладка секций: `desktopSmall` выглядит как `desktop`. */
export function isDesktopLayout(layoutType: LayoutType): boolean {
  return layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.DesktopSmall;
}

export function getSectionTabsSize(layoutType: LayoutType) {
  return isDesktopLayout(layoutType) ? SIZE.L : SIZE.M;
}
