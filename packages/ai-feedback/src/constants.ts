export const FORM_STATE = {
  Default: 'default',
  Ready: 'ready',
  Loading: 'loading',
  Error: 'error',
} as const;

export const TEST_IDS = {
  dislikeTooltip: 'dislike-tooltip',
  dislikeSheetThemeBottomSheet: 'bottom-sheet',
  dislikePopover: 'dislike-popover',
  dislikeFormChipToggle: (id: string | number) => `dislike-form-chip-toggle-${id}`,
  trigger: 'ai-feedback-dislike',
  form: 'ai-feedback-dislike-form',
  title: 'ai-feedback-dislike-form__title',
  reasons: 'ai-feedback-dislike-form__reasons',
  fieldTextAreaScrollArea: 'field-textarea__scroll-area',
  fieldTextAreaInput: 'field-textarea__input',
  comment: 'ai-feedback-dislike-form__comment',
  submit: 'ai-feedback-dislike-form__submit',
  alert: 'ai-feedback-dislike-form__alert',
} as const;
