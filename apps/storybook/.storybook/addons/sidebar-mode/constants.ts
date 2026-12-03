export const ADDON_ID = 'ds-sidebar-mode';
export const TOOL_ID = `${ADDON_ID}/tool`;

/** Ключ localStorage, в котором запоминается выбранное представление сайдбара. */
export const STORAGE_KEY = 'ds-storybook:sidebar-mode';

export const SIDEBAR_MODE = {
  /** Плоский алфавитный список пакетов (как страницы в Figma). */
  Alphabetical: 'alphabetical',
  /** Домен → категория → пакет (как на docs-сайте); так дерево отдаёт сервер. */
  Categories: 'categories',
} as const;

export type SidebarMode = (typeof SIDEBAR_MODE)[keyof typeof SIDEBAR_MODE];

export const DEFAULT_SIDEBAR_MODE: SidebarMode = SIDEBAR_MODE.Alphabetical;

/** Селектор поля поиска сайдбара — якорь, рядом с которым встаёт переключатель. */
export const SEARCH_INPUT_SELECTOR = '#storybook-explorer-searchfield';
/** Контейнер поля поиска; его родитель — строка поиска, куда Storybook кладёт кнопку «+». */
export const SEARCH_FIELD_SELECTOR = '.search-field';
/** Дерево сайдбара: если оно есть, а поиска нет — разметка Storybook поменялась. */
export const SIDEBAR_TREE_SELECTOR = '#storybook-explorer-tree';
/** Штатная кнопка «Create a new story», которую аддон прячет. */
export const CREATE_STORY_BUTTON_SELECTOR = '.sidebar-container button[aria-label="Create a new story"]';
