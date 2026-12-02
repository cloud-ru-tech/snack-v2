import { defineLocale, defineMessages } from '@ds/locale';

const CAROUSEL_MESSAGES = defineMessages({
  'en-GB': {
    prev: 'Previous page',
    next: 'Next page',
  },
  'ru-RU': {
    prev: 'Предыдущая страница',
    next: 'Следующая страница',
  },
});

export type CarouselMessages = (typeof CAROUSEL_MESSAGES)['en-GB'];

export const carouselLocale = defineLocale('@ds/carousel', CAROUSEL_MESSAGES);
