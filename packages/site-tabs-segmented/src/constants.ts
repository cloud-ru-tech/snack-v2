/** Размер вкладок. */
export const SIZE = {
  S: 's',
  M: 'm',
  L: 'l',
} as const;

/** Оформление вкладок. */
export const APPEARANCE = {
  /** Для светлого и тёмного фона по теме: выбранная вкладка инвертирована. */
  Default: 'default',
  /** Для тёмного акцентного фона: ряд в тёмной теме, выбранная вкладка — акцентная. */
  OnAccent: 'onAccent',
} as const;

/** Направление вкладок. */
export const ORIENTATION = {
  /** «Сшитый» ряд коротких подписей в общей обводке. */
  Horizontal: 'horizontal',
  /** Боковое меню: вкладки столбцом, выбранная раскрывает описание и ссылку. */
  Vertical: 'vertical',
} as const;

export const TEST_IDS = {
  root: 'tabs-segmented',
  /** Описание выбранной вертикальной вкладки. */
  itemDescription: 'tabs-segmented__item-description',
  /** Ссылка «Подробнее» выбранной вертикальной вкладки, если у ссылки не задан свой `data-test-id`. */
  itemLink: 'tabs-segmented__item-link',
} as const;
