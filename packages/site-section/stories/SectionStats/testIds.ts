import { TEST_IDS as COMPONENT_TEST_IDS } from '../../src/constants';

export const TEST_IDS = {
  root: 'section-stats',
  footnote: COMPONENT_TEST_IDS.statFootnote,
  items: new RegExp(`^${COMPONENT_TEST_IDS.statItem}-[0-9]+$`),
  item0: `${COMPONENT_TEST_IDS.statItem}-0`,
  item3: `${COMPONENT_TEST_IDS.statItem}-3`,
} as const;
