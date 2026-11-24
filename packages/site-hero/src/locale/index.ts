import { defineLocale, defineMessages } from '@ds/locale';

import { webinarEn, webinarRu } from './webinar';

const SITE_HERO_MESSAGES = defineMessages({
  'en-GB': {
    ...webinarEn,
    carousel: 'Featured offers',
    learnMore: 'Learn more',
    previous: 'Previous offers',
    next: 'Next offers',
    pagination: 'Offer pages',
    page: 'Page',
  },
  'ru-RU': {
    ...webinarRu,
    carousel: 'Предложения',
    learnMore: 'Подробнее',
    previous: 'Предыдущие предложения',
    next: 'Следующие предложения',
    pagination: 'Страницы предложений',
    page: 'Страница',
  },
});

export type SiteHeroMessages = (typeof SITE_HERO_MESSAGES)['en-GB'];

export const siteHeroLocale = defineLocale('@ds/site-hero', SITE_HERO_MESSAGES);
