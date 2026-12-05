export const TEST_IDS = {
  useDrawerResizeDraggerTooltip: 'use-drawer-resize-dragger-tooltip',
  closeButton: 'drawer__close-button',
  header: 'drawer__header',
  title: 'drawer__title',
  image: 'drawer__image',
  tooltip: 'drawer__title-tooltip',
  subtitle: 'drawer__subtitle',
  body: 'drawer__body',
  footer: 'drawer__footer',
  footerApprove: 'drawer__footer-approve',
  footerCancel: 'drawer__footer-cancel',
  footerAdditional: 'drawer__footer-additional',
  nestedDrawer: 'drawer__nested',
  /** Зарезервирован: rc-drawer отдаёт для маски только `classNames`/`styles`, атрибут навесить нечем. */
  overlay: 'drawer__overlay',
} as const;

export const WIDTH = {
  S: 's',
  M: 'm',
  L: 'l',
} as const;

export const WIDTH_AS_VALUES: string[] = Object.values(WIDTH);

export const POSITION = {
  Left: 'left',
  Right: 'right',
  Top: 'top',
  Bottom: 'bottom',
} as const;

/** Значение `resizable.max`: растягивать до ширины окна за вычетом двойного отступа обёртки. */
export const RESIZABLE_MAX_FULL = 'full';

/** Горизонтальный отступ `content-wrapper`. */
export const FULL_WIDTH_OFFSET = 24;
