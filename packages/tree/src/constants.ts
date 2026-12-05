export const SELECTION_MODE = {
  Single: 'single',
  Multiple: 'multiple',
} as const;

export const SIZE = {
  S: 's',
  M: 'm',
  L: 'l',
} as const;

export const TRANSITION_TIMING = {
  accordionFolding: 200,
} as const;

export const TEST_IDS = {
  nodeContent: (id: string) => `tree-node-content-${id}`,
  treeNode: 'tree-node',
  treeNodeActionsDroplist: 'tree-node-actions-droplist',
  treeNodeSpinner: 'tree-node-spinner',
  treeNodeTreeNodeTitleTypography: 'tree-node-tree-node-title-typography',
  node: 'tree__node',
  line: 'tree__node__line',
  item: 'tree__node__item',
  chevron: 'tree__node__chevron',
  checkbox: 'tree__node__checkbox',
  radio: 'tree__node__radio',
  icon: 'tree__node__icon',
  title: 'tree__node__title',
  droplistTrigger: 'tree__node__droplist-trigger',
  expandable: 'tree__node__expandable',
  expandableContent: 'tree__node__expandable-content',
  link: 'tree__node__link',
} as const;
