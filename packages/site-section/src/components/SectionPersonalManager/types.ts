import { CtaAccentCardProps } from '@ds/site-cta-accent-card';
import { SiteImageProps } from '@ds/site-media';
import { IconSource } from '@ds/site-utils';

export type SectionPersonalManagerInfo = {
  /** Заголовок карточки менеджера. */
  title: string;
  /** Текст под заголовком карточки, например описание помощи менеджера. */
  description?: string;
  /** Темы консультации, которые показываются тегами. Если список пуст или не задан, теги не показываются. */
  tags?: string[];
  /** Изображение менеджера. Доступны поля `src`, `alt`, `loading` и `onError` из `SiteImageProps`. Передайте пустой alt, если изображение декоративное и не требует описания. */
  image?: Pick<SiteImageProps, 'src' | 'alt' | 'loading' | 'onError'>;
};

export type SectionPersonalManagerItem = {
  /** Уникальный идентификатор преимущества. */
  id: string;
  /** Текст на карточке преимущества. */
  content: string;
  /** Иконка преимущества размером 40 пикселей. Принимает JSX, компонент иконки, URL или объект с src и alt. */
  icon?: IconSource;
  /** Показывает это преимущество перед остальными на телефоне. На других экранах сохраняется порядок из items. */
  priority?: boolean;
};

/** Содержимое и обработчики акцентной карточки консультации. Размер подбирается секцией для каждого типа экрана. */
export type SectionPersonalManagerPromo = Pick<
  CtaAccentCardProps,
  'title' | 'caption' | 'value' | 'compactTitle' | 'href' | 'target' | 'onClick' | 'disabled'
>;
