import type { DataTestIdProps } from '@ds/utils';
export const APPEARANCE = {
  Default: 'default',
  Error: 'error',
  Warning: 'warning',
  Success: 'success',
} as const;

export const TEST_IDS = {
  notificationDateSkeleton: 'notification-date-skeleton',
  notificationIconSkeleton: 'notification-icon-skeleton',
  notificationTitleSkeleton: 'notification-title-skeleton',
  notificationBodySkeleton: 'notification-body-skeleton',
  notificationActionSkeleton: 'notification-action-skeleton',
  notificationStatusSkeleton: 'notification-status-skeleton',
  notificationCardNotificationCardLabelTypography: 'notification-card-notification-card-label-typography',
  notificationCardNotificationCardTitleTextTypography: 'notification-card-notification-card-title-text-typography',
  notificationCardNotificationCardFooterTypography: 'notification-card-notification-card-footer-typography',
  notificationCardStackTitleTypography: 'notification-card-stack-title-typography',
  notificationPanelGroupTypography: 'notification-panel-group-typography',
  notificationPanelGroupTitleTruncateString: 'notification-panel-group-title-truncate-string',
  notificationPanelNotificationCardSkeleton: 'notification-card__skeleton',
  actionTag: (parentId: DataTestIdProps['data-test-id']) => parentId && `${parentId}-tag`,
  card: {
    root: 'notification-card',
    label: 'notification-card__label',
    title: 'notification-card__title',
    description: 'notification-card__description',
    link: 'notification-card__link',
    date: 'notification-card__date',
    statusIndicator: 'notification-card__status-indicator',
    skeleton: 'notification-card__skeleton',
    actions: {
      wrapper: 'notification-card__actions',
      droplist: 'notification-card__droplist',
      droplistTrigger: 'notification-card__droplist-trigger',
      droplistAction: 'notification-card__droplist-action',
    },
    primaryButton: 'notification-card__primary-button',
    secondaryButton: 'notification-card__secondary-button',
  },
  panel: {
    root: 'notification-panel',
    title: 'notification-panel__title',
    segments: 'notification-panel__segments',
    chipToggle: 'notification-panel__chip-toggle',
    settings: {
      droplist: 'notification-panel__settings__droplist',
      droplistTrigger: 'notification-panel__settings__droplist-trigger',
      droplistAction: 'notification-panel__settings__droplist-action',
    },
    readAll: 'notification-panel__read-all',
    footerButton: 'notification-panel__footer-button',
    blank: 'notification-panel__blank',
    error: 'notification-panel__error',
    group: {
      root: 'notification-panel__group',
      title: 'notification-panel__group__title',
    },
    cardStack: {
      headline: 'notification-panel__card-stack__headline',
      wrapper: 'notification-panel__card-stack__wrapper',
      title: 'notification-panel__card-stack__title',
      openButton: 'notification-panel__card-stack__open-button',
      actions: {
        wrapper: 'notification-panel__card-stack__actions',
        droplist: 'notification-panel__card-stack__droplist',
        droplistTrigger: 'notification-panel__card-stack__droplist-trigger',
        droplistAction: 'notification-panel__card-stack__droplist-action',
      },
    },
  },
} as const;

export const TOOLTIP_HOVER_DELAY_OPEN = 300;
