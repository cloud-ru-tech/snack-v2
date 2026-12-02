import { TagProps } from '@ds/tag';
import { ValueOf } from '@ds/utils';
import { JSXElementConstructor, ReactNode } from 'react';

import { APPEARANCE } from './constants';

export type Appearance = ValueOf<typeof APPEARANCE>;

export type CardFeatureIconComponent = JSXElementConstructor<{
  /** Размер иконки в пикселях. */
  size?: number;
  /** CSS-класс иконки. */
  className?: string;
}>;

export type CardFeatureIconImage = {
  /** Адрес изображения, которое заменяет иконку. */
  src: string;
  /** Текстовое описание изображения для скринридера. */
  alt?: string;
};

export type CardFeatureIcon = ReactNode | CardFeatureIconComponent | CardFeatureIconImage;

export type CardFeatureTag = Omit<TagProps, 'size'>;
