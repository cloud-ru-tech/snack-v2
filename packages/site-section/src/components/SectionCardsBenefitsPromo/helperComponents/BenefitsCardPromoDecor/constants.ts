import { LAYOUT_TYPE } from '@ds/adaptive';

export const ICON_SIZE_BY_LAYOUT = {
  [LAYOUT_TYPE.Desktop]: 40,
  [LAYOUT_TYPE.DesktopSmall]: 40,
  [LAYOUT_TYPE.Tablet]: 32,
  [LAYOUT_TYPE.Mobile]: 32,
} as const;
