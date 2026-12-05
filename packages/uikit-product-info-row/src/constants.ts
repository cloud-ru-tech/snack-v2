/** Позиция строки в mobile-раскладке `InfoRow`: влияет на padding и разделители. */
export const POSITION = {
  Inner: 'inner',
  First: 'first',
  Last: 'last',
} as const;

export const TEST_IDS = {
  desktopInfoRowDivider: 'desktop-info-row-divider',
  renderHelpersTruncateString: 'render-helpers-truncate-string',
  renderHelpersTooltipQuestionTooltip: 'render-helpers-tooltip-question-tooltip',
  renderHelpersQuestionTooltip: 'render-helpers-question-tooltip',
  renderHelpersTipTooltip: 'render-helpers-tip-tooltip',
  renderHelpersButton: 'render-helpers-button',
  renderHelpersSkeletonText: 'render-helpers-skeleton-text',
  mobileInfoRowTipTooltip: 'mobile-info-row-tip-tooltip',
  mobileInfoRowButton: 'mobile-info-row-button',
  mobileInfoRowDivider: 'mobile-info-row-divider',
  mobileInfoRowTruncateString: 'mobile-info-row-truncate-string',
  mobileInfoRowLabelTooltipQuestionTooltip: 'mobile-info-row-label-tooltip-question-tooltip',
  mobileInfoRowQuestionTooltip: 'mobile-info-row-question-tooltip',
  mobileInfoRowSkeletonText: 'mobile-info-row-skeleton-text',
  infoGroup: 'info-group',
  infoRow: 'info-row',
} as const;
