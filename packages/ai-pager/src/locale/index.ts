import { defineLocale, defineMessages } from '@ds/locale';

const AI_PAGER_MESSAGES = defineMessages({
  'en-GB': { previous: 'Previous item', next: 'Next item', separator: 'of' },
  'ru-RU': { previous: 'Предыдущий элемент', next: 'Следующий элемент', separator: 'из' },
});

export type AiPagerMessages = (typeof AI_PAGER_MESSAGES)['en-GB'];

export const aiPagerLocale = defineLocale('@ds/ai-pager', AI_PAGER_MESSAGES);
