const SITE = { fileKey: 'pPmEDn55ttzYFGxTUBDNh7', fileName: '-LIB--SITE--Product-UI-Kit-Snack-v2' } as const;
const HR_PORTAL = {
  fileKey: 'OWs2qGFYto945j5TEJmQgV',
  fileName: 'HR-Portal-Renovate',
} as const;

export const SITE_FIGMA_NODES = {
  'site-banner': {
    _: { ...SITE, nodeId: '2424-1138' }, // banner
    'banner-primary': { ...SITE, nodeId: '2437-1196' },
    'banner-secondary': { ...SITE, nodeId: '2437-1725' },
    'banner-tertiary': { ...SITE, nodeId: '2439-1568' },
  },
  'site-button': { ...SITE, nodeId: '4003-5732' },
  'site-card-vacancy': { ...HR_PORTAL, nodeId: '766-17256' }, // site-card-vacancy → cardVacancy
  'site-hero': {
    _: { ...SITE, nodeId: '3087-14470' },
    'hero-main': { fileKey: 'Z6xUroSD0RMbKXXXPZkwlB', fileName: 'PD-8546-HeroMain-V2', nodeId: '7883-207329' },
    'hero-webinar': { ...SITE, nodeId: '5998-21649' },
  },
  'site-media': {
    _: { fileKey: 'MvHKasIHFlsoJywtl4ncLE', fileName: 'upd-brand-mode', nodeId: '4254-16240' },
    'site-video': { fileKey: 'MvHKasIHFlsoJywtl4ncLE', fileName: 'upd-brand-mode', nodeId: '4254-16167' },
  },
  'site-cards': { ...SITE, nodeId: '4541-17280' },
  'site-card-feature': { ...SITE, nodeId: '5565-924' },
  'site-cta-accent-card': { ...SITE, nodeId: '2136-6230' },
  'site-navbar': { ...SITE, nodeId: '3552-1053' },
  'site-section': {
    'section-cards-benefits-promo': { ...SITE, nodeId: '4376-83982' },
    'section-catalog-block': { ...SITE, nodeId: '3492-72429' },
    'section-tariffs': { ...SITE, nodeId: '3985-5677' },
    'card-tariff': { ...SITE, nodeId: '3972-3104' },
    'section-products': { ...SITE, nodeId: '3652-13402' },
    'section-case-carousel': { ...SITE, nodeId: '9721-26323' },
    'section-relations-carousel': { ...SITE, nodeId: '4542-86601' },
    'section-partners': { ...SITE, nodeId: '2596-10208' },
    'section-personal-manager': { ...SITE, nodeId: '2665-4576' },
    'section-benefits': { ...SITE, nodeId: '5730-38586' },
    'product-stats-column': { ...SITE, nodeId: '3670-76228' },
    'section-leading': { ...SITE, nodeId: '4533-16343' },
    _: { ...SITE, nodeId: '229-10362' }, // sectionBasic
    'section-media': { ...SITE, nodeId: '4254-16240' }, // sectionMedia
    'section-accordion': { ...SITE, fileKey: 'MvHKasIHFlsoJywtl4ncLE', nodeId: '2473-656' },
    'section-stats': { ...SITE, nodeId: '4295-45235' },
    'section-table': { ...SITE, nodeId: '4116-3192' }, // sectionTable, device=desktop
    // Секция `sectionContent` (сет `sectionContent` по `device`): вид секции задаёт вложенный `sectionContentType.type`
    // (titleDescription / list / tabs), поэтому у трёх компонентов узел общий.
    'section-content': { ...SITE, nodeId: '2807-4732' },
    'section-content-list': { ...SITE, nodeId: '2807-4732' },
    'section-content-tabs': { ...SITE, nodeId: '2807-4732' },
    'section-experts': { ...SITE, nodeId: '4128-81451' },
  },
  'site-section-title': { ...SITE, nodeId: '2874-3271' }, // sectionTitle
  'site-tabs-segmented': { ...SITE, nodeId: '4625-6531' }, // tabsSegmentedV2
} as const;
