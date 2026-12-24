import { SiteImageProps, VideoPlayerProps } from '@ds/site-media';
import { ThemeAppearance } from '@ds/theme';
import { DataTestIdProps, ValueOf } from '@ds/utils';
import { HTMLAttributeAnchorTarget, MouseEvent, ReactNode } from 'react';

import {
  CONTAINER,
  MEDIA_POSITION,
  MEDIA_TYPE,
  SECTION_BACKGROUND_FILL,
  SECTION_CONTAINER_BACKGROUND_TYPE,
} from './constants';

export type SectionContainer = ValueOf<typeof CONTAINER>;

export type SectionBackgroundFill = ValueOf<typeof SECTION_BACKGROUND_FILL>;

export type SectionContainerBackgroundType = ValueOf<typeof SECTION_CONTAINER_BACKGROUND_TYPE>;

export type MediaPosition = ValueOf<typeof MEDIA_POSITION>;

export type MediaType = ValueOf<typeof MEDIA_TYPE>;

/** Содержимое секции: изображение с альтернативным текстом или источник видео. */
export type SectionMediaContent =
  | (Pick<SiteImageProps, 'src' | 'alt' | 'loading'> & {
      /** Режим изображения. */
      type: typeof MEDIA_TYPE.Image;
      /** Сохранить исходные пропорции изображения. По умолчанию оно заполняет область 16:9. */
      preserveAspectRatio?: boolean;
    })
  | (VideoPlayerProps & {
      /** Режим видео. */
      type: typeof MEDIA_TYPE.Video;
    });

/** Внешний слой фона во всю ширину экрана (Figma `sectionBackground`). */
export type SectionBackground = {
  /** Тема слоя. Не задана — тема страницы. */
  theme?: Partial<ThemeAppearance>;
  /** Заливка. По умолчанию `neutralBackground`. */
  fill?: SectionBackgroundFill;
};

/** Заливка блока по ширине `container` (Figma `bgLocal.type`). Набор полей зависит от `type`. */
export type SectionContainerFill =
  | {
      /** Подложка. */
      type: typeof SECTION_CONTAINER_BACKGROUND_TYPE.Bg;
      /** Подложка. По умолчанию `neutralBackground`. */
      fill?: SectionBackgroundFill;
    }
  | {
      /** Картинка во весь блок, кадрируется по размеру блока. */
      type: typeof SECTION_CONTAINER_BACKGROUND_TYPE.Image;
      /** URL картинки. Картинка декоративная, у `<img>` пустой `alt`. */
      src: string;
    }
  | {
      /** Акцентный цвет бренда (`primary/accent`). */
      type: typeof SECTION_CONTAINER_BACKGROUND_TYPE.Accent;
    };

/** Блок по ширине `container` (Figma `contentWrapper` + `bgLocal`): тема и заливка. */
export type SectionContainerBackground = SectionContainerFill & {
  /** Тема блока и всего содержимого. Не задана — тема внешнего слоя. */
  theme?: Partial<ThemeAppearance>;
};

export type SectionMoreButton = DataTestIdProps & {
  /** CSS-класс кнопки. */
  className?: string;
  /** Текст кнопки. По умолчанию — «Показать еще» из локали пакета. */
  label?: string;
  /** Ссылка. Если задана, кнопка рендерится как `<a>`. */
  href?: string;
  /** Где открыть ссылку. Применяется при заданном `href`. */
  target?: HTMLAttributeAnchorTarget;
  /** Колбэк клика. */
  onClick?(event: MouseEvent<HTMLElement>): void;
};

/**
 * Кнопка действия под текстом секций `SectionContent*` (Figma `buttonFilledL`, свойство `showButton`).
 * По умолчанию кнопка получает `data-test-id` из `TEST_IDS.actionButton`.
 */
export type SectionContentButton = DataTestIdProps & {
  /** Текст кнопки. */
  label: string;
  /** Ссылка. Если задана, кнопка рендерится как `<a>`. */
  href?: string;
  /** Колбэк клика. */
  onClick?(event: MouseEvent<HTMLElement>): void;
};

/** Пункт списка `SectionContentList`. */
export type SectionContentListItem = DataTestIdProps & {
  /** Заголовок пункта: простой текст, HTML не разбирается. Тег — `itemTitleTag` секции. */
  title: string;
  /** Делает заголовок пункта ссылкой. */
  titleLink?: DataTestIdProps & {
    /** Адрес перехода. */
    href: string;
    /** Где открыть ссылку. */
    target?: string;
    /** Значение атрибута rel ссылки. */
    rel?: string;
    /** Вызывается при нажатии на ссылку. */
    onClick?(event: MouseEvent<HTMLAnchorElement>): void;
  };
  /**
   * Описание пункта. Строка — HTML из CMS: рендерится через `RichText` из `@ds/site-rich-text`, который очищает
   * разметку от XSS. `ReactNode` рендерится как есть.
   */
  description?: ReactNode;
};
