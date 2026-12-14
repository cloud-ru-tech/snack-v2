const PRODUCT = {
  fileKey: 'VWNiBRIUmVXIWYlLzMxcs6',
  fileName: 'Product-UI-Kit--variables-',
} as const;
/** Legacy Header / navigation (FF-8692). */
const PRODUCT_HEADER_LEGACY = {
  fileKey: 'te3bVXwakjuUc3QTOfu9Mm',
  fileName: 'FF-8692--navigation-',
} as const;
/** Сквозной поиск (FF-9259). Перенести на PRODUCT, когда мастер kbd появится в Product UI Kit. */
const CROSS_SEARCH = { fileKey: 'kAa6Shr4vT6p3mtKzqD9y5', fileName: 'FF-9259--Сквозной-поиск-' } as const;

export const UIKIT_PRODUCT_FIGMA_NODES = {
  'uikit-product-copy': {
    _: { ...PRODUCT, nodeId: '2184:2737' }, // uikit-product-copy → Copy
    'copy-button': { ...PRODUCT, nodeId: '2212:613' }, // uikit-product-copy/copy-button → CopyButton
    'copy-line': { ...PRODUCT, nodeId: '2212:888' }, // uikit-product-copy/copy-line → CopyLine
  },
  'uikit-product-error-pages': { ...PRODUCT, nodeId: '6557:2619' }, // uikit-product-error-pages → ErrorPage
  'uikit-product-config-selector': { ...PRODUCT, nodeId: '3036:14232' }, // uikit-product-config-selector → ConfigSelector
  'uikit-product-info-row': { ...PRODUCT, nodeId: '3040-21176' }, // uikit-product-info-row → InfoRow
  'uikit-product-kbd': { ...CROSS_SEARCH, nodeId: '19636:82467' }, // uikit-product-kbd → kbd
  'uikit-product-layout': {
    _: { ...PRODUCT, nodeId: '3070:32389' }, // layout canvas
    'empty-block': { ...PRODUCT, nodeId: '3957:129' }, // layout/empty-block → EmptyBlock
    'no-access': { ...PRODUCT, nodeId: '4267:16495' }, // layout/no-access → NoAccess
  },
  'uikit-product-block-predefined': { ...PRODUCT, fileKey: 'h2vH1QMGqmeDsGdp6Z9Fok', nodeId: '20946:541' },
  'uikit-product-switch-row': { ...PRODUCT, nodeId: '3019:5599' }, // uikit-product-switch-row → SwitchRow
  'uikit-product-toggles-predefined': { ...PRODUCT, nodeId: '2863:49' }, // uikit-product-toggles-predefined → togglesPredefined
  'uikit-product-load-status': { ...PRODUCT, nodeId: '3024-4357' }, // uikit-product-load-status → loadStatus
  'uikit-product-promo-tag-predefined': {
    _: { ...PRODUCT, nodeId: '2853-49' }, // promoTagPredefined canvas
    'preview-service': { ...PRODUCT, nodeId: '2861-787' },
    'preview-functional': { ...PRODUCT, nodeId: '2861-1054' },
    connecting: { ...PRODUCT, nodeId: '2861-672' },
    partner: { ...PRODUCT, nodeId: '2853-990' }, // Figma layer misnamed "connecting"
  },
  'uikit-product-button-predefined': {
    _: { ...PRODUCT, nodeId: '3060-29186' }, // button-dropdown → ButtonDropdown
    'button-dropdown': { ...PRODUCT, nodeId: '3060-29186' },
  },
  'uikit-product-modal-predefined': {
    _: { ...PRODUCT, nodeId: '3179:1987' }, // modalPredefined
    'delete-modal': { ...PRODUCT, nodeId: '3179:9134' }, // deleteModal
    'recall-modal': { ...PRODUCT, nodeId: '3179:9389' }, // recallModal
    'delete-modal-confirmable': { ...PRODUCT, nodeId: '3179:9135' }, // deleteModalConfirmable
    'recall-modal-confirmable': { ...PRODUCT, nodeId: '3179:9390' }, // recallModalConfirmable
    'release-notes': { ...PRODUCT, nodeId: '3181:10621' }, // releaseNotes (desktop surface); mobile sheet — 3181:14803
  },
  'uikit-product-fields-predefined': {
    _: { ...PRODUCT, nodeId: '3033:1708' }, // fieldPredefined (root)
    'field-phone': { ...PRODUCT, nodeId: '3033:16372' },
    'field-chat': { ...PRODUCT, nodeId: '3033:16662' },
    'field-select-create': { ...PRODUCT, nodeId: '3033:16497' },
    // FieldMask Figma-ноды в 3033:1708 нет — стили из существующих токенов sn/field/*
  },
  'uikit-product-header-legacy': {
    _: { ...PRODUCT_HEADER_LEGACY, nodeId: '11755-156778' }, // privateElements
    'header-layout': { ...PRODUCT_HEADER_LEGACY, nodeId: '11755-132133' }, // headerOld
    'platform-logo': { ...PRODUCT_HEADER_LEGACY, nodeId: '11755-234475' }, // platformSelectorIcons
    'platform-selector': { ...PRODUCT_HEADER_LEGACY, nodeId: '11755-138272' }, // navigationOldPlatformSelector
    logo: { ...PRODUCT_HEADER_LEGACY, nodeId: '11755-131753' }, // buttonSimpleNeutral + CloudLogo
    'referral-banner': { ...PRODUCT_HEADER_LEGACY, nodeId: '11755-234868' }, // refferalBanner (desktop)
    'marketplace-banner': { ...PRODUCT_HEADER_LEGACY, nodeId: '11755-234869' }, // marketplaceBanner (desktop)
    'services-category': { ...PRODUCT_HEADER_LEGACY, nodeId: '11860-40249' }, // servicesCategory
    'navigation-search': { ...PRODUCT_HEADER_LEGACY, nodeId: '11755-133944' }, // navigationOldSearch
    'main-menu': { ...PRODUCT_HEADER_LEGACY, nodeId: '11755-155845' }, // navigationOldDrawer
    'main-menu-mobile': { ...PRODUCT_HEADER_LEGACY, nodeId: '11778-41494' }, // navigationOldDrawerMobile
    'new-navigation-banner': { ...PRODUCT_HEADER_LEGACY, nodeId: '11932-39781' }, // newNavigation
  },
  'uikit-product-price-summary': {
    _: { ...PRODUCT, nodeId: '2909-6589' },
    'price-summary': {
      fileKey: 'ZZ4F5KwqE0zH5k7bmwsEJj',
      fileName: 'PDS-4721-Price-Summary',
      nodeId: '23643-6367',
    },
    'price-summary-small': { ...PRODUCT, nodeId: '2909-8947' },
  },
  'uikit-product-title-clickable': { ...PRODUCT, nodeId: '3024-193' }, // uikit-product-title-clickable → TitleClickable
  'uikit-product-widget': { ...PRODUCT, nodeId: '3024:760' }, // uikit-product-widget → widget
  'uikit-product-welcome-tour': { ...PRODUCT, nodeId: '3295:3217' }, // uikit-product-welcome-tour → onboarding
  'uikit-product-card-predefined': {
    _: { ...PRODUCT, nodeId: '2171-287' }, // canvas root
    'card-banner': { ...PRODUCT, nodeId: '2171-1507' },
    'card-service': { ...PRODUCT, nodeId: '2174-319' },
    'card-service-small': { ...PRODUCT, nodeId: '2176-3032' },
    'card-service-light': { ...PRODUCT, nodeId: '3226-23362' },
    'card-suggest': { ...PRODUCT, nodeId: '3792-69244' },
  },
  'uikit-product-avatar-detail': { ...PRODUCT, nodeId: '2157:3642' }, // uikit-product-avatar-detail → AvatarDetail
  'uikit-product-quota': {
    _: { ...PRODUCT, nodeId: '2917-49' }, // quota canvas
    'quota-widget': { ...PRODUCT, nodeId: '2934-13857' }, // quotaDropdown
    'quota-widget-mini': { ...PRODUCT, nodeId: '2950-5077' }, // quotaMini
    'quota-widget-card': { ...PRODUCT, nodeId: '2921-16397' }, // quotaCard
  },
  'uikit-product-page-layout': {
    _: { ...PRODUCT, nodeId: '2004:1133' }, // pageLayout canvas
    'page-services': { ...PRODUCT, nodeId: '3334:55254' }, // pageLayoutService
    'page-catalog': { ...PRODUCT, nodeId: '3449:33369' }, // pageLayoutCatalog
    'page-form': { ...PRODUCT, nodeId: '3912:5153' }, // pageLayoutForm
    'tree-navigation': { ...PRODUCT, nodeId: '4302:20315' }, // pageLayoutTreeNavigation
  },
  'uikit-product-notification': {
    _: { ...PRODUCT, nodeId: '2924:49' }, // canvas: notification
    'notification-card': { ...PRODUCT, nodeId: '2924:6367' }, // notificationCard (status variants)
    'notification-panel-content': { ...PRODUCT, nodeId: '2924:6572' }, // контент панели (content=data)
    'notification-drawer': { ...PRODUCT, nodeId: '3165:4972' }, // обёртка: notificationDrawer (desktop)
    'notification-bottom-sheet': { ...PRODUCT, nodeId: '3166:6162' }, // notificationBottomSheet (mobile)
  },
} as const;
