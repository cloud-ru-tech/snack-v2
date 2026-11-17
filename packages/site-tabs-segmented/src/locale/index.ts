import { defineLocale, defineMessages } from '@ds/locale';

const SITE_TABS_SEGMENTED_MESSAGES = defineMessages({
  'en-GB': { linkLabel: 'Learn more' },
  'ru-RU': { linkLabel: 'Подробнее' },
});

export type SiteTabsSegmentedMessages = (typeof SITE_TABS_SEGMENTED_MESSAGES)['en-GB'];

/** locale пакета: `siteTabsSegmentedLocale.useTranslations()` в коде, `.extend(...)` в сервисе. */
export const siteTabsSegmentedLocale = defineLocale('@ds/site-tabs-segmented', SITE_TABS_SEGMENTED_MESSAGES);
