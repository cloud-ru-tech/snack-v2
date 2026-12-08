import { TEST_IDS as COMPONENT_TEST_IDS } from '../src/constants';

export const TEST_IDS = {
  ...COMPONENT_TEST_IDS,
  bannerPrimary: { root: 'banner-primary' },
  bannerSecondary: { root: 'banner-secondary' },
  bannerTertiary: { root: 'banner-tertiary' },
  /** Содержимое подсказки тега в stories. */
  tagTip: 'site-banner-story__tag-tip',
  /** Триггер `QuestionTooltip`; синхронно с `TEST_IDS.questionTooltip.triggerOpen` в `@ds/tooltip` (наружу не экспортируется). */
  questionTooltipTrigger: 'question-tooltip-trigger',
} as const;
