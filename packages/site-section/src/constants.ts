import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';
import type { DataTestIdProps } from '@ds/utils';

const PREFIX = 'section-basic';

/**
 * Ширина и отступы секции. Временная настройка на период редизайна: задаётся явно в каждом месте использования.
 */
export const CONTAINER = {
  /** Целевой вид: секция шире, отступы меньше. */
  New: 'new',
  /** Визуальная совместимость со страницами до редизайна. */
  Old: 'old',
} as const;

/**
 * Подложка фона секции (Figma `sectionBackground.appearance`): набор `BACKGROUND_PREDEFINED_FILL` из `@ds/materials`
 * и `neutralBackground` — подложка секции по умолчанию.
 */
export const SECTION_BACKGROUND_FILL = {
  ...BACKGROUND_PREDEFINED_FILL,
  NeutralBackground: 'neutralBackground',
} as const;

/** Тип фона блока по ширине `container` (Figma `bgLocal.type`). */
export const SECTION_CONTAINER_BACKGROUND_TYPE = {
  /** Подложка из `SECTION_BACKGROUND_FILL`. */
  Bg: 'bg',
  /** Картинка во весь блок. */
  Image: 'image',
  /** Акцентный цвет бренда. */
  Accent: 'accent',
} as const;

/** Тип медиа в секциях `SectionMedia` и `SectionContent*`. */
export const MEDIA_TYPE = { Image: 'image', Video: 'video' } as const;

/** Сторона медиа в секциях `SectionContent*` на desktop (Figma `sectionContentContent`: `desktop left` / `desktop right`). */
export const MEDIA_POSITION = {
  /** Медиа слева, текст справа. */
  Left: 'left',
  /** Медиа справа, текст слева. */
  Right: 'right',
} as const;

export const TEST_IDS = {
  categoryTab: (id: string | number) => `category-tab-${id}`,
  sectionAccordionRichText: 'section-accordion-rich-text',
  sectionAccordionItemTitleTypography: 'section-accordion-item-title-typography',
  listItemDescription: (parentId: DataTestIdProps['data-test-id']) => parentId && `${parentId}-description`,
  expertCardNameTypography: 'expert-card-name-typography',
  expertCardPositionTypography: 'expert-card-position-typography',
  sectionExpertsCarousel: 'section-experts-carousel',
  sectionStatsTitleTypography: 'section-stats-title-typography',
  mediaContentSiteVideo: 'site-video',
  productCardTitleTruncateString: 'product-card-title-truncate-string',
  productCardDescriptionTruncateString: 'product-card-description-truncate-string',
  productStatsColumnLoadTag: 'product-stats-column-load-tag',
  sectionWrapperBackgroundLayer: 'section-wrapper-background-layer',
  statItemTypography: 'stat-item-typography',
  statItemUnitTypography: 'stat-item-unit-typography',
  statItemDescriptionTypography: 'stat-item-description-typography',
  statItemRichText: 'stat-item-rich-text',
  section: 'section-media',
  image: 'section-media__image',
  root: PREFIX,
  sectionTitle: `${PREFIX}__section-title`,
  tabs: `${PREFIX}__tabs`,
  filters: `${PREFIX}__filters`,
  containerBackground: `${PREFIX}__container-background`,
  footer: `${PREFIX}__footer`,
  pagination: `${PREFIX}__pagination`,
  moreButton: `${PREFIX}__more-button`,
  item: 'section-accordion__item',
  table: 'section-table__table',
  caption: 'section-table__caption',
  experts: 'section-experts',
  expert: 'section-experts__card',
  sectionContent: 'section-content',
  sectionContentList: 'section-content-list',
  sectionContentTabs: 'section-content-tabs',
  /** Раскладка «медиа + текст» секций `SectionContent*`: на ней `data-media-position`. */
  contentLayout: 'section-content__layout',
  /** Медиа секций `SectionContent*`. */
  media: 'section-content__media',
  /** Кнопка действия под текстом `SectionContent` и `SectionContentTabs`. */
  actionButton: 'section-content__button',
  /** Пункт списка `SectionContentList`. */
  listItem: 'section-content__list-item',
  /** Заголовок пункта списка `SectionContentList`. */
  listItemTitle: 'section-content__list-item-title',
  /** Вкладки `SectionContentTabs`. */
  contentTabs: 'section-content__tabs',
  /** Панель выбранной вкладки `SectionContentTabs`. */
  contentTabPanel: 'section-content__tab-panel',
  contentTabSubtitle: (parentId: DataTestIdProps['data-test-id']) => `${parentId ?? 'section-content__tab'}-subtitle`,
  contentTabDescription: (parentId: DataTestIdProps['data-test-id']) =>
    `${parentId ?? 'section-content__tab'}-description`,
  contentTabLink: (parentId: DataTestIdProps['data-test-id']) => `${parentId ?? 'section-content__tab'}-link`,
  statItem: 'section-stats__item',
  statFootnote: 'section-stats__footnote',
} as const;

export const CATALOG_TEST_IDS = {
  tagTooltip: (parentId: string) => `${parentId}-tooltip`,
  root: 'section-catalog-block',
  filter: 'section-catalog-filter',
  list: 'section-catalog-list',
  categoryTitle: 'section-catalog-list__title',
  group: 'section-catalog-list__group',
  moreButton: 'catalog-more',
  card: 'section-catalog-list__card',
  links: 'section-catalog-block__links',
} as const;

export const PRODUCTS_TEST_IDS = {
  root: 'section-products',
  tabs: 'section-products__tabs',
  content: 'section-products__content',
  card: 'section-products__card',
  featured: 'section-products__featured',
  promo: 'section-products__promo',
  tariff: 'product-stats-column',
  resources: 'product-stats-column__resources',
} as const;

export const PERSONAL_MANAGER_TEST_IDS = {
  root: 'section-personal-manager',
  manager: 'section-personal-manager__manager',
  managerTitle: 'section-personal-manager__manager-title',
  image: 'section-personal-manager__image',
  tags: 'section-personal-manager__tags',
  tag: 'section-personal-manager__tag',
  benefits: 'section-personal-manager__benefits',
  item: 'section-personal-manager__item',
  promo: 'section-personal-manager__promo',
} as const;

export const BENEFITS_TEST_IDS = {
  root: 'section-benefits',
  tabs: 'section-benefits__tabs',
  content: 'section-benefits__content',
  card: 'section-benefits__card',
  footnote: 'section-benefits__footnote',
} as const;
