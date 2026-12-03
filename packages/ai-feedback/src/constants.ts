export const FORM_STATE = {
  Default: 'default',
  Ready: 'ready',
  Loading: 'loading',
  Error: 'error',
} as const;

export const TEST_IDS = {
  trigger: 'ai-feedback-dislike',
  form: 'ai-feedback-dislike-form',
  title: 'ai-feedback-dislike-form__title',
  reasons: 'ai-feedback-dislike-form__reasons',
  comment: 'ai-feedback-dislike-form__comment',
  submit: 'ai-feedback-dislike-form__submit',
  alert: 'ai-feedback-dislike-form__alert',
} as const;
