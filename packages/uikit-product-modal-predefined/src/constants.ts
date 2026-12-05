export const CONTENT_STATE = {
  Data: 'data',
  NoData: 'noData',
  Error: 'error',
} as const;

export const SURFACE = {
  Modal: 'modal',
  BottomSheet: 'bottomSheet',
} as const;

/**
 * Дефолтная позиция bottom sheet с новостями — по макету весь вьюпорт. Фиксированная позиция вместо
 * высоты по контенту: иначе sheet меняет размер и на переходе `loading → data`, и при переключении
 * слайдов разной длины. Переопределяется пропом `snapPoint`.
 */
export const DEFAULT_RELEASE_NOTES_SNAP_POINT = 1;

/** Состояние загрузки иллюстрации/видео в карточке новости. */
export const MEDIA_STATUS = {
  Pending: 'pending',
  Ready: 'ready',
  Error: 'error',
} as const;

export const CONFIRM_TEXT_VARIANT = {
  Name: 'name',
  Text: 'text',
} as const;

export const TEST_IDS = {
  deleteModalModalCustomFooter: 'bottom-sheet__footer',
  recallModalModalCustomFooter: 'bottom-sheet__footer',
  releaseNotesContentCrossIcon: 'release-notes-content-cross-icon',
  deleteModalTitleTooltipModalCustomHeader: 'bottom-sheet__header',
  deleteModalTitleTooltipQuestionTooltip: 'delete-modal-title-tooltip-question-tooltip',
  deleteModalBodyModalCustomBody: 'modal__body',
  deleteModalInputConfirm: 'delete-modal-input-confirm',
  recallModalTitleTooltipModalCustomHeader: 'bottom-sheet__header',
  recallModalTitleTooltipQuestionTooltip: 'recall-modal-title-tooltip-question-tooltip',
  recallModalBodyModalCustomBody: 'modal__body',
  recallModalInputConfirm: 'recall-modal-input-confirm',
  desktopReleaseNotesModalCustomHeader: 'bottom-sheet__header',
  desktopReleaseNotesBodyModalCustomBody: 'modal__body',
  desktopReleaseNotesModalCustomFooter: 'bottom-sheet__footer',
  inputConfirmValueTruncateString: 'input-confirm-value-truncate-string',
  noteItemSkeleton: 'note-item-skeleton',
  noteItemTitleTypography: 'note-item-title-typography',
  noteItemDescriptionScroll: 'note-item-description-scroll',
  noteItemMarkdownMarkdown: 'markdown',
  noteItemSkeletonSkeleton: 'note-item-skeleton',
  noteItemSkeletonText: 'note-item-skeleton-text',
  releaseNotesContentTypography: 'release-notes-content-typography',
  releaseNotesContentCarousel: 'release-notes-content-carousel',
  releaseNotesFooterSliderSkeleton: 'release-notes-footer-slider-skeleton',
  deleteModal: 'delete-modal',
  recallModal: 'recall-modal',
  releaseNotes: 'release-notes',
  approveButton: 'modal__footer-approve',
  cancelButton: 'modal__footer-cancel',
  confirmInput: 'modal-predefined__confirm-input',
  confirmCopyButton: 'modal-predefined__confirm-copy-button',
  releaseNotesItem: 'modal-predefined__release-notes-item',
  releaseNotesMedia: 'modal-predefined__release-notes-media',
  releaseNotesImage: 'modal-predefined__release-notes-image',
  releaseNotesMediaFallback: 'modal-predefined__release-notes-media-fallback',
  releaseNotesSkeleton: 'modal-predefined__release-notes-skeleton',
  releaseNotesVideo: 'modal-predefined__release-notes-video',
  releaseNotesError: 'modal-predefined__release-notes-error',
  releaseNotesNoData: 'modal-predefined__release-notes-no-data',
  releaseNotesRetryButton: 'modal-predefined__release-notes-retry-button',
  releaseNotesReadLaterButton: 'modal-predefined__release-notes-read-later-button',
  releaseNotesPaginationSlider: 'modal-predefined__release-notes-pagination-slider',
  releaseNotesPrevButton: 'modal-predefined__release-notes-prev-button',
  releaseNotesNextButton: 'modal-predefined__release-notes-next-button',
} as const;
