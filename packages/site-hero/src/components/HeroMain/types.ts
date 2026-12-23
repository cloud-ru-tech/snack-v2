import { HTMLAttributeAnchorTarget, MouseEvent } from 'react';

export type HeroPromo = {
  /** Стабильный идентификатор промокарточки. */
  id: string;
  /** Заголовок промокарточки. Поддерживает строчную HTML-разметку. */
  title: string;
  /** Краткое описание промокарточки. */
  description?: string;
  /** URL иллюстрации. Кадрирование зависит от layoutType. */
  image?: string;
  /**
   * Альтернативный текст иллюстрации. По умолчанию изображение декоративное.
   * @default ""
   */
  imageAlt?: string;
  /**
   * Показывает подпись «Подробнее» с шевроном вправо на компьютере и планшете. По умолчанию включена.
   * @default true
   */
  showButton?: boolean;
  /** Адрес перехода. Без href карточка с onClick становится кнопкой. */
  href?: string;
  /** Целевое окно ссылки. */
  target?: HTMLAttributeAnchorTarget;
  /** Обработчик нажатия на промокарточку. */
  onClick?(event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>): void;
  /** Отключает взаимодействие с промокарточкой. */
  disabled?: boolean;
};

export type HeroFact = {
  /** Значение показателя. */
  value: string;
  /** Подпись к значению. */
  caption: string;
};
