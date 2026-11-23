import { SiteVideoProps } from '@ds/site-media';
import { WithSupportProps } from '@ds/utils';

import { MediaPosition, SectionContentButton, SectionMediaContent } from '../../types';
import { SectionBasicProps } from '../SectionBasic';

/**
 * Пропсы, общие для `SectionContent`, `SectionContentList` и `SectionContentTabs`. `data-test-id` и `aria-*` уходят
 * на `<section>`: например, `aria-label` или `aria-labelledby` делают секцию landmark-регионом.
 */
export type SectionContentBaseProps = WithSupportProps<
  Pick<SectionBasicProps, 'container' | 'background' | 'containerBackground' | 'id' | 'className'>
> &
  Pick<SiteVideoProps, 'onPlay' | 'onError'> & {
    /** Сторона медиа на desktop. На tablet и mobile медиа всегда под текстом. */
    mediaPosition?: MediaPosition;
  };

/** Кнопка под текстом: `SectionContent` и `SectionContentTabs`. У списка в Figma кнопки нет. */
export type SectionContentButtonProps = {
  /** Кнопка действия под текстом (Figma `showButton`). */
  button?: SectionContentButton;
};

/** Медиа секции рядом с текстом: `SectionContent` и `SectionContentList`. */
export type SectionContentMediaProps = {
  /** Изображение или видео 16:9 рядом с текстом. */
  media: SectionMediaContent;
};
