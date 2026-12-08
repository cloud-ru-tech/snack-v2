import { defineLocale, defineMessages } from '@ds/locale';

const SITE_SECTION_MESSAGES = defineMessages({
  'en-GB': {
    showMore: 'Show more',
    tariffProducts: 'Products',
    tariffPlans: 'Plans',
    contentTabsLabel: 'Section content',
    catalogCategories: 'Catalog categories',
    benefitsCategories: 'Benefit categories',
    catalogMore: 'More {{label}}',
    catalogEmpty: 'Nothing found',
    catalogSearchResults: 'Search results',
    productsAvailableTariffs: 'Available plans:',
    partnersCases: 'Partner case studies',
    partnersViewCase: 'View case study',
    partnersPause: 'Pause automatic switching',
    partnersResume: 'Resume automatic switching',
  },
  'ru-RU': {
    showMore: 'Показать еще',
    tariffProducts: 'Продукты',
    tariffPlans: 'Тарифы',
    contentTabsLabel: 'Содержимое секции',
    catalogCategories: 'Категории каталога',
    benefitsCategories: 'Категории преимуществ',
    catalogMore: 'Ещё {{label}}',
    catalogEmpty: 'Ничего не найдено',
    catalogSearchResults: 'Результаты поиска',
    productsAvailableTariffs: 'Доступные тарифы:',
    partnersCases: 'Кейсы партнёров',
    partnersViewCase: 'Смотреть кейс',
    partnersPause: 'Приостановить смену кейсов',
    partnersResume: 'Продолжить смену кейсов',
  },
});

export type SiteSectionMessages = (typeof SITE_SECTION_MESSAGES)['en-GB'];

/** locale пакета: `siteSectionLocale.useTranslations()` в коде, `.extend(...)` в сервисе. */
export const siteSectionLocale = defineLocale('@ds/site-section', SITE_SECTION_MESSAGES);
