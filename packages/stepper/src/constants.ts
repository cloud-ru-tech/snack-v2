export const STEP_STATE = {
  Completed: 'completed',
  Current: 'current',
  Loading: 'loading',
  Waiting: 'waiting',
  Rejected: 'rejected',
} as const;

export const TEST_IDS = {
  title: (parentId: string) => `${parentId}_element-title`,
  description: (parentId: string) => `${parentId}_element-description`,
  desktopStepTitleTypography: 'desktop-step-title-typography',
  desktopStepDescriptionTypography: 'desktop-step-description-typography',
  mobileStepSun: 'mobile-step-sun',
  mobileStepperTitleTypography: 'mobile-stepper-title-typography',
  mobileStepperDescriptionTypography: 'mobile-stepper-description-typography',
  stepIconSun: 'step-icon-sun',
  stepIconTypography: 'step-icon-typography',
  root: 'stepper',
  stepSuffix: '_element-step',
  tailSuffix: '_element-tail',
  titleSuffix: '_element-title',
  descriptionSuffix: '_element-description',
} as const;

/** Сборка test-id'а конкретного шага по root testId и индексу. */
export function getStepTestId(rootTestId: string): string {
  return `${rootTestId}${TEST_IDS.stepSuffix}`;
}

/** Сборка test-id'а tail-линии по root testId. */
export function getTailTestId(rootTestId: string): string {
  return `${rootTestId}${TEST_IDS.tailSuffix}`;
}
