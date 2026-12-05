export const WIDGET_STATE = {
  Default: 'default',
  Loading: 'loading',
  Error: 'error',
} as const;

export const BUTTON_TYPE = {
  Filled: 'filled',
  Outline: 'outline',
  Tonal: 'tonal',
  Function: 'function',
  Simple: 'simple',
  Droplist: 'droplist',
  Kebab: 'kebab',
} as const;

export const TEST_IDS = {
  actionContent: (parentId: string) => `${parentId}-content`,
  contentInfoBlock: 'content-info-block',
  widgetActionGroup: 'widget-action-group',
  contentCrossIcon: 'content-cross-icon',
  widgetSkeletonTitleSkeleton: 'widget-skeleton-title-skeleton',
  widgetTitleClickableSimpleTitle: 'widget-title-clickable-simple-title',
  widgetSkeletonButtonSkeleton: 'widget-skeleton-button-skeleton',
  actionsSkeletonActionSkeleton: 'actions-skeleton-action-skeleton',
  actionsSkeletonIconActionSkeleton: 'actions-skeleton-icon-action-skeleton',
  actionViewButton: 'action-view-button',
  contentSkeleton: 'content-skeleton',
  controlBlockSkeletonControlSkeleton: 'control-block-skeleton-control-skeleton',
  root: 'widget',
  header: 'widget-header',
  content: 'widget-content',
  actions: 'widget-actions',
  control: 'widget-control',
  kebabButton: 'widget-kebab-button',
  kebabDroplist: 'widget-kebab-droplist',
  dropdown: 'widget-dropdown',
  errorRetry: 'widget-error-retry',
} as const;
