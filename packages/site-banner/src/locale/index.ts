import { defineLocale, defineMessages } from '@ds/locale';

const SITE_BANNER_MESSAGES = defineMessages({
  'en-GB': { ad: 'Ad', tagTip: 'Hint for “{{label}}”', tagTipByNumber: 'Hint for tag {{number}}' },
  'ru-RU': { ad: 'Реклама', tagTip: 'Подсказка к тегу «{{label}}»', tagTipByNumber: 'Подсказка к тегу {{number}}' },
});

export type SiteBannerMessages = (typeof SITE_BANNER_MESSAGES)['en-GB'];

/** locale пакета: `siteBannerLocale.useTranslations()` в коде, `.extend(...)` в сервисе. */
export const siteBannerLocale = defineLocale('@ds/site-banner', SITE_BANNER_MESSAGES);
