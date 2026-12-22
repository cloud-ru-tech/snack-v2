import { WithSupportProps } from '@ds/utils';
import { MouseEvent, ReactNode } from 'react';

import { HeroAspectRatio } from './constants';

export type HeroPageActionOptions = {
  /** Показывает, добавлена ли страница в закладки. */
  saved: boolean;
  /** При нажатии передаёт приложению новое значение. Кнопка обновится после изменения saved. */
  onSavedChange(saved: boolean): void;
};

export type HeroAction = WithSupportProps<{
  /** Подпись действия. */
  label: string;
  /** Адрес перехода. Без него действие отображается кнопкой. */
  href?: string;
  /** Цель ссылки, например `_blank`. */
  target?: string;
  /** Обработчик нажатия на кнопку или ссылку. */
  onClick?(event: MouseEvent<HTMLElement>): void;
  /** Отключить действие и исключить его из порядка обхода клавишей Tab. */
  disabled?: boolean;
  /** Иконка перед подписью. */
  icon?: ReactNode;
}>;

export type HeroMedia = {
  /** Адрес изображения. */
  src: string;
  /** Описание изображения. Для декоративной иллюстрации передайте пустую строку. */
  alt: string;
  /** Пропорции контейнера. По умолчанию `16/10`. */
  aspectRatio?: HeroAspectRatio;
};
