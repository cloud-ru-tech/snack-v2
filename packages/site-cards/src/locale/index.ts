import { defineLocale, defineMessages } from '@ds/locale';

const SITE_CARDS_MESSAGES = defineMessages({
  'en-GB': {
    eventUpcoming: 'Register',
    eventPast: 'Learn more',
    blog: 'Read article',
    course: 'Course details',
    participants: 'Participants',
    recording: 'Recording available',
  },
  'ru-RU': {
    eventUpcoming: 'Регистрация',
    eventPast: 'Подробнее',
    blog: 'Читать статью',
    course: 'Подробнее о курсе',
    participants: 'Участники',
    recording: 'Есть запись',
  },
});

export const siteCardsLocale = defineLocale('@ds/site-cards', SITE_CARDS_MESSAGES);
