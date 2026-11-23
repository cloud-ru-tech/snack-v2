import {
  SECTION_BACKGROUND_FILL,
  SECTION_CONTAINER_BACKGROUND_TYPE,
  SectionBackground,
  SectionBackgroundFill,
  SectionContainerBackground,
  SectionContainerBackgroundType,
} from '@ds/site-section';
import { COLOR_SCHEME, ColorScheme } from '@ds/theme';
import { ArgTypes } from '@storybook/react';

import { SAMPLE_IMAGE } from '../SectionBasic/fixtures';

/** Плоские story-контролы слоёв фона секции: тема и заливка на каждый слой, как в Figma. */
export type BackgroundStoryArgs = {
  backgroundColorScheme?: ColorScheme;
  backgroundFill: SectionBackgroundFill;
  containerColorScheme?: ColorScheme;
  containerType: SectionContainerBackgroundType;
  containerFill: SectionBackgroundFill;
};

type SectionBackgroundProps = { background: SectionBackground; containerBackground: SectionContainerBackground };

export const BACKGROUND_STORY_ARGS: BackgroundStoryArgs = {
  backgroundFill: SECTION_BACKGROUND_FILL.NeutralBackground,
  containerType: SECTION_CONTAINER_BACKGROUND_TYPE.Bg,
  containerFill: SECTION_BACKGROUND_FILL.NeutralBackground,
};

/** Контролы слоёв фона; сами пропсы `background` и `containerBackground` скрываются — их собирает `getBackgrounds`. */
export const BACKGROUND_ARG_TYPES: Partial<ArgTypes<BackgroundStoryArgs & SectionBackgroundProps>> = {
  backgroundColorScheme: {
    name: '[Stories]: background.theme.colorScheme',
    control: 'select',
    options: Object.values(COLOR_SCHEME),
  },
  backgroundFill: {
    name: '[Stories]: background.fill',
    control: 'select',
    options: Object.values(SECTION_BACKGROUND_FILL),
  },
  containerColorScheme: {
    name: '[Stories]: containerBackground.theme.colorScheme',
    control: 'select',
    options: Object.values(COLOR_SCHEME),
  },
  containerType: {
    name: '[Stories]: containerBackground.type',
    control: 'radio',
    options: Object.values(SECTION_CONTAINER_BACKGROUND_TYPE),
  },
  containerFill: {
    name: '[Stories]: containerBackground.fill',
    control: 'select',
    options: Object.values(SECTION_BACKGROUND_FILL),
    if: { arg: 'containerType', eq: SECTION_CONTAINER_BACKGROUND_TYPE.Bg },
  },
  background: { table: { disable: true } },
  containerBackground: { table: { disable: true } },
};

function getContainerBackground(
  type: SectionContainerBackgroundType,
  fill: SectionBackgroundFill,
  colorScheme?: ColorScheme,
): SectionContainerBackground {
  const theme = colorScheme ? { colorScheme } : undefined;

  switch (type) {
    case SECTION_CONTAINER_BACKGROUND_TYPE.Image:
      return { type, src: SAMPLE_IMAGE, theme };
    case SECTION_CONTAINER_BACKGROUND_TYPE.Accent:
      return { type, theme };
    default:
      return { type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg, fill, theme };
  }
}

/** Пропсы `background` и `containerBackground` из плоских story-контролов. */
export function getBackgrounds({
  backgroundColorScheme,
  backgroundFill,
  containerColorScheme,
  containerType,
  containerFill,
}: BackgroundStoryArgs): SectionBackgroundProps {
  return {
    background: {
      fill: backgroundFill,
      theme: backgroundColorScheme ? { colorScheme: backgroundColorScheme } : undefined,
    },
    containerBackground: getContainerBackground(containerType, containerFill, containerColorScheme),
  };
}
