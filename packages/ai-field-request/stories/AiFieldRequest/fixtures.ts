import { AiFieldRequestPager } from '@ds/ai-field-request';

export const CONTENT_TEXT = 'Text in several lines with the ability to reveal everything';

export const LONG_CONTENT = Array.from({ length: 11 }, () => CONTENT_TEXT).join('. ');

export const QUESTION_PAGER_ACTIONS = {
  previousAction: { tooltip: 'Предыдущий вопрос', 'aria-label': 'Предыдущий вопрос' },
  nextAction: { tooltip: 'Следующий вопрос', 'aria-label': 'Следующий вопрос' },
} satisfies Pick<AiFieldRequestPager, 'previousAction' | 'nextAction'>;
