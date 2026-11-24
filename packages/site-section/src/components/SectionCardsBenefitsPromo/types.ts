import { IconSource } from '@ds/site-utils';
import { WithSupportProps } from '@ds/utils';
import { MouseEvent } from 'react';

export type SectionCardsBenefitsPromoItem = WithSupportProps<{
  /** Иконка карточки. Принимает JSX, компонент иконки, URL или объект изображения с полями src и alt. */
  icon: IconSource;
  /** Заголовок карточки. */
  title: string;
  /** Текст под заголовком с поддержкой HTML и ссылок. У статичных карточек виден сразу. У карточек с действием на компьютере раскрывается при наведении или фокусе, на планшете и телефоне виден сразу. */
  description: string;
  /** Запрещает переход по ссылкам и вызов onClick. */
  disabled?: boolean;
  /** CSS-класс карточки. */
  className?: string;
  /** Адрес страницы, на которую ведёт карточка. Ссылки внутри description работают отдельно. */
  link?: string;
  /** Адрес фонового изображения, которое появляется при наведении или фокусе. Если не задан, используется стандартный узор. */
  background?: string;
  /** Вызывается при клике по карточке или её основной ссылке. Ссылки внутри description его не вызывают. Переход можно отменить через event.preventDefault(). */
  onClick?(event: MouseEvent<HTMLDivElement | HTMLAnchorElement>): void;
}>;
