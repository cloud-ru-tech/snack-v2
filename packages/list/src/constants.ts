export const ITEM_PREFIXES = {
  default: '~main',
  pinTop: '~pinTop',
  pinBottom: '~pinBottom',
  footer: '~footer',
  search: '~search',
  dropFocus: '~dropFocus',
} as const;

export const SIZE = {
  S: 's',
  M: 'm',
  L: 'l',
} as const;

export const DEFAULT_SIZE = SIZE.M;

export const MODE = {
  None: 'none',
  Single: 'single',
  Multiple: 'multiple',
} as const;

export const COLLAPSE_TOGGLE_ON = {
  Item: 'item',
  ExpandIcon: 'expandIcon',
} as const;

export const DEFAULT_COLLAPSE_TOGGLE_ON = COLLAPSE_TOGGLE_ON.Item;

export const ITEM_TYPE = {
  NextList: 'next-list',
  Collapse: 'collapse',
  Group: 'group',
  GroupSelect: 'group-select',
  Simple: 'simple',
} as const;

export const TEST_IDS = {
  noDataState: 'no-data-state',
  noResultsState: 'no-results-state',
  errorDataState: 'error-data-state',
  listEmptyStateSearchIcon: 'list-empty-state-search-icon',
  listEmptyStateCrossIcon: 'list-empty-state-cross-icon',
  baseItemContentItemContent: 'base-item-content-item-content',
  nextListItemDropdown: 'next-list-item-dropdown',
  nextListItemListPrivate: 'next-list-item-list-private',
  pinGroupItemDivider: 'pin-group-item-divider',
  searchItemSearchPrivate: 'search-item-search-private',
  simpleGroupBlockDragGhost: 'simple-group-block-drag-ghost',
  simpleItemDragGhost: 'simple-item-drag-ghost',
  listPrivateSpinner: 'list-private-spinner',
  listPrivateScroll: 'list-private-scroll',
  desktopDroplistDropdown: 'desktop-droplist-dropdown',
  mobileDroplistReorderableList: 'mobile-droplist-reorderable-list',
  mobileDroplistList: 'mobile-droplist-list',
  mobileDroplistBottomSheet: 'bottom-sheet',
  separatorDivider: 'separator-divider',
  separatorTruncateString: 'separator-truncate-string',
  root: 'list',
  loader: 'list__loader',
  noData: 'list__no-data',
  noResults: 'list__no-results',
  error: 'list__error',
  baseItem: 'list__base-item',
  baseItemMarker: 'list__base-item-marker',
  baseItemCheckbox: 'list__base-item-checkbox',
  baseItemSwitch: 'list__base-item-switch',
  baseItemLabel: 'list__base-item-label',
  baseItemDescription: 'list__base-item-description',
  searchItem: 'list__search-item',
  bulkSelectButton: 'list__bulk-select-button',
  pinTopGroupItem: 'list__pin-top-group-item',
  pinBottomGroupItem: 'list__pin-bottom-group-item',
  accordionItem: 'list__accordion-item',
  groupIndicator: 'list__group-indicator',
  dragHandle: 'list__drag-handle',
  dragOverlay: 'list__drag-overlay',
  mobileDroplistRoot: 'list__mobile-droplist-root',
  mobileDroplistTrigger: 'list__mobile-droplist-trigger',
} as const;

export const getBaseItemTestId = (id: string | number) => `${TEST_IDS.baseItem}_${id}`;
