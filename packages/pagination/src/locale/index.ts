import { defineLocale, defineMessages } from '@ds/locale';

const PAGINATION_MESSAGES = defineMessages({
  'en-GB': {
    slider: { navigation: 'Pagination slider', page: 'Page {{page}}' },
  },
  'ru-RU': {
    slider: { navigation: 'Навигация по страницам', page: 'Страница {{page}}' },
  },
});

export type PaginationMessages = (typeof PAGINATION_MESSAGES)['en-GB'];

export const paginationLocale = defineLocale('@ds/pagination', PAGINATION_MESSAGES);
