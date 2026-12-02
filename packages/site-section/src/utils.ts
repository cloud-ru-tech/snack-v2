import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { SIZE } from '@ds/site-tabs-segmented';

const NESTED_HEADING_TAG = { h1: 'h2', h2: 'h3', h3: 'h4', h4: 'h5', h5: 'h6', h6: 'h6' } as const;

export function getNestedHeadingTag(titleTag: keyof typeof NESTED_HEADING_TAG) {
  return NESTED_HEADING_TAG[titleTag];
}

/** Desktop-раскладка секций: `desktopSmall` выглядит как `desktop`. */
export function isDesktopLayout(layoutType: LayoutType): boolean {
  return layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.DesktopSmall;
}

export function getSectionTabsSize(layoutType: LayoutType) {
  return isDesktopLayout(layoutType) ? SIZE.L : SIZE.M;
}
