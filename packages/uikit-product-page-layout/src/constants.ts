/** id глобального хост-контейнера single-spa, по которому PageServices считает высоту */
export const GLOBAL_CONTAINER_ID = 'single-spa-wrapper';

/** Варианты основной кнопки футера PageForm. Лейбл резолвится через locale `PageForm.<variant>`. */
export const BUTTON_PRIMARY_VARIANT = {
  Continue: 'continue',
  Create: 'create',
  Save: 'save',
  Rent: 'rent',
  Send: 'send',
  Restore: 'restore',
  Add: 'add',
} as const;

/** Варианты вторичной кнопки футера PageForm. */
export const BUTTON_SECONDARY_VARIANT = {
  Cancel: 'cancel',
  Back: 'back',
} as const;

/**
 * Режим отображения меню TreeNavigation.
 * `fixed` соответствует Figma-состоянию `treeMenu=fixed` (постоянно раскрытый aside).
 */
export const TREE_NAVIGATION_MODE = {
  Popover: 'popover',
  Aside: 'aside',
  Fixed: 'fixed',
} as const;

/** Тип элемента сайдбара с вложенностью. */
export const SIDEBAR_ITEM_TYPE = {
  Collapse: 'collapse',
  Group: 'group',
} as const;

/** Тип шапки сайдбара. */
export const SIDEBAR_HEADER_TYPE = {
  Title: 'title',
  Back: 'back',
} as const;

/** data-test-id mobile-триггеров, которые компонент ставит сам (публичны для stories и e2e). */
export const TEST_IDS = {
  sideBlockMenu: 'side-block-menu',
  sidebarItemLabel: (id: string | number) => `sidebar-item-label-${id}`,
  useItemsCreatorPinTop: 'use-items-creator-pin-top',
  useItemsCreatorContent: 'use-items-creator-content',
  desktopActions: 'desktop-actions',
  defaultSubtitleLabelTooltipQuestionTooltip: 'default-subtitle-label-tooltip-question-tooltip',
  headlineTitleTypography: 'headline-title-typography',
  headlineTitleTruncateString: 'headline-title-truncate-string',
  desktopPageCatalogHeadline: 'desktop-page-catalog-headline',
  mobilePageCatalogHeadline: 'mobile-page-catalog-headline',
  desktopPageFormBlock: 'desktop-page-form-block',
  desktopPageFormHeadline: 'desktop-page-form-headline',
  mobilePageFormHeadline: 'mobile-page-form-headline',
  mobilePageFormButton: 'mobile-page-form-button',
  mobilePageFormModalCustom: 'mobile-page-form-modal-custom',
  mobilePageFormModalCustomBody: 'modal__body',
  mobilePageFormPriceSummaryTextTypography: 'mobile-page-form-price-summary-text-typography',
  mobilePageFormTypography: 'mobile-page-form-typography',
  mobilePageFormButtonGroup: 'mobile-page-form-button-group',
  pageLoadingSpinner: 'page-loading-spinner',
  desktopPageServicesHeadline: 'desktop-page-services-headline',
  mobilePageServicesHeadline: 'mobile-page-services-headline',
  sidebarSearchValueSearch: 'sidebar-search-value-search',
  sidebarSearchToggleTooltip: 'sidebar-search-toggle-tooltip',
  sidebarSelectDisabledTooltip: (id: string | number) => `sidebar-select-disabled-tooltip-${id}`,
  sidebarSelectDroplist: 'sidebar-select-droplist',
  sidebarSelectTriggerTextTruncateString: 'sidebar-select-trigger-text-truncate-string',
  sidebarTitleIconPredefined: 'sidebar-title-icon-predefined',
  sidebarTitleTypography: 'sidebar-title-typography',
  sidebarTitleTruncateString: 'sidebar-title-truncate-string',
  sidebarDisabledTooltip: (id: string | number) => `sidebar-disabled-tooltip-${id}`,
  pageSidebarList: 'page-sidebar-list',
  conditionalPopoverContentPopover: 'conditional-popover-content-popover',
  menuTypography: 'menu-typography',
  menuButton: 'menu-button',
  menuTree: 'menu-tree',
  treeNavigationButton: 'tree-navigation-button',
  treeNavigationTitleTypography: 'tree-navigation-title-typography',
  treeNavigationDescriptionTypography: 'tree-navigation-description-typography',
  mobileActions: { root: 'page-layout__mobile-actions', trigger: 'page-layout__mobile-actions-trigger' },
  sidebarSelect: { trigger: 'page-layout__sidebar-select-trigger' },
  sidebarSearch: { trigger: 'page-layout__sidebar-search-trigger' },
  sidebarToggle: {
    collapse: 'page-layout__sidebar-collapse',
    expand: 'page-layout__sidebar-expand',
  },
  pageForm: {
    priceSummaryTrigger: 'page-form__price-summary-trigger',
    priceSummarySheet: 'page-form__price-summary-sheet',
  },
} as const;
