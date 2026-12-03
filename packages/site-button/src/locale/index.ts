import { defineLocale, defineMessages } from '@ds/locale';

const MESSAGES = defineMessages({
  'en-GB': { calculate: 'Calculate in console', calculateWith: 'Calculate with', assistantName: 'Giga' },
  'ru-RU': { calculate: 'Рассчитать в консоли', calculateWith: 'Рассчитать с', assistantName: 'Гига' },
});

export type ButtonFilledAiMessages = (typeof MESSAGES)['en-GB'];

export const buttonFilledAiLocale = defineLocale('@ds/site-button', MESSAGES);
