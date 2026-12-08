import { defineLocale, defineMessages } from '@ds/locale';

import { webinarEn, webinarRu } from './webinar';

const SITE_HERO_MESSAGES = defineMessages({
  'en-GB': webinarEn,
  'ru-RU': webinarRu,
});

export type SiteHeroMessages = (typeof SITE_HERO_MESSAGES)['en-GB'];

export const siteHeroLocale = defineLocale('@ds/site-hero', SITE_HERO_MESSAGES);
