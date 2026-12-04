import { TEST_IDS as COMPONENT_TEST_IDS } from '../../src/constants';

export const TEST_IDS = {
  ...COMPONENT_TEST_IDS,
  constrainedParent: 'ai-field-request-constrained-parent',
  questionnaireCheckbox: 'ai-field-request-questionnaire-checkbox',
  questionnaireRadio: 'ai-field-request-questionnaire-radio',
  questionnaireAnswer: 'ai-field-request-questionnaire-answer',
} as const;
