import { ValueOf } from '@ds/utils';

export const HERO_LAYOUT = {
  Split: 'split',
  Centered: 'centered',
} as const;

export const HERO_ASPECT_RATIO = {
  Landscape: '16/10',
  Square: 'square',
} as const;

export type HeroLayout = ValueOf<typeof HERO_LAYOUT>;
export type HeroAspectRatio = ValueOf<typeof HERO_ASPECT_RATIO>;

export const TEST_IDS = {
  root: 'hero',
  breadcrumbs: 'hero__breadcrumbs',
  bookmark: 'hero__bookmark',
  title: 'hero__title',
  titleText: 'hero__title-text',
  titleTooltip: 'hero-tooltip',
  subtitle: 'hero__subtitle',
  description: 'hero__description',
  tags: 'hero__tags',
  primaryAction: 'hero__primary-action',
  secondaryAction: 'hero__secondary-action',
  media: 'hero__media',
  navBar: 'hero__nav-bar',
} as const;
