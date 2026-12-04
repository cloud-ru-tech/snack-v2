import { COLOR_SCHEME } from '@ds/theme';
import { ValueOf } from '@ds/utils';

import { SECTION_BACKGROUND_FILL, SECTION_CONTAINER_BACKGROUND_TYPE } from '../../constants';
import type { SectionBackground } from '../../types';

export const SECTION_COLORS = {
  NeutralBackground1Level: 'neutral-background1-level',
  NeutralBackground: 'neutral-background',
  GraphiteAccentDefault: 'graphite-accent-default',
} as const;

export const CONTAINER_BACKGROUND = {
  type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg,
  fill: SECTION_BACKGROUND_FILL.Transparent,
} as const;

export const BACKGROUND_BY_COLOR: Record<ValueOf<typeof SECTION_COLORS>, SectionBackground> = {
  [SECTION_COLORS.NeutralBackground1Level]: { fill: SECTION_BACKGROUND_FILL.NeutralBackground1Level },
  [SECTION_COLORS.NeutralBackground]: { fill: SECTION_BACKGROUND_FILL.NeutralBackground },
  [SECTION_COLORS.GraphiteAccentDefault]: {
    fill: SECTION_BACKGROUND_FILL.NeutralBackground,
    theme: { colorScheme: COLOR_SCHEME.Dark },
  },
};

export const LEADING_TEST_IDS = {
  root: 'section-leading',
  cards: 'section-leading__cards',
  card: 'section-leading__card',
  image: 'section-leading__image',
  cardTitle: 'section-leading__card-title',
  cardDescription: 'section-leading__card-description',
  footnote: 'section-leading__footnote',
} as const;
