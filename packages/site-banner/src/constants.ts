const PREFIX = 'site-banner';

/** Оформление баннера (Figma `appearance`). */
export const BANNER_APPEARANCE = {
  /** Подложка из набора `backgroundPredefined` (проп `background`). */
  Decor: 'decor',
  /** Акцентный цвет бренда. */
  Brand: 'brand',
  /** Тёмная тема в поддереве баннера. */
  Dark: 'dark',
} as const;

/** Тип баннера: задаёт раскладку и состав слотов. Публично выражается выбором компонента. */
export const BANNER_TYPE = {
  Primary: 'primary',
  Secondary: 'secondary',
  Tertiary: 'tertiary',
} as const;

export const TEST_IDS = {
  title: `${PREFIX}__title`,
  description: `${PREFIX}__description`,
  tags: `${PREFIX}__tags`,
  tag: `${PREFIX}__tag`,
  tagTooltip: `${PREFIX}__tag-tooltip`,
  tagTooltipContent: `${PREFIX}__tag-tooltip-content`,
  media: `${PREFIX}__media`,
  image: `${PREFIX}__image`,
  buttonPrimary: `${PREFIX}__button-primary`,
  buttonSecondary: `${PREFIX}__button-secondary`,
  erid: `${PREFIX}__erid`,
  eridTag: `${PREFIX}__erid-tag`,
  /** Контейнер подсказки «Реклама» в портале: есть в DOM, только пока подсказка открыта. */
  eridTip: `${PREFIX}__erid-tip`,
} as const;
