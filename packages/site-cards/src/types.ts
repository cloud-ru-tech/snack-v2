import { SiteImageProps } from '@ds/site-media';
import { WithSupportProps } from '@ds/utils';
import { HTMLAttributeAnchorTarget, MouseEventHandler } from 'react';

import { CARD_RELATION_TYPE } from './constants';

type RelationContent =
  | {
      /** Предстоящее мероприятие с датой и регистрацией. */
      type: typeof CARD_RELATION_TYPE.EventUpcoming;
      /** Дата начала в формате для показа. */
      date: string;
      /** Уточнение даты, например «через 3 дня». */
      dateHint?: string;
      /** Число зарегистрированных участников. */
      participantsCount?: number;
    }
  | {
      /** Прошедшее мероприятие. */
      type: typeof CARD_RELATION_TYPE.EventPast;
      /** Показывает отметку о доступной записи. */
      hasRecording?: boolean;
    }
  | {
      /** Статья или учебный курс. */
      type: typeof CARD_RELATION_TYPE.Blog | typeof CARD_RELATION_TYPE.Course;
    };

export type CardRelationProps = WithSupportProps<
  RelationContent & {
    /** Заголовок материала. */
    title: string;
    /** Категория, формат и другие сведения о материале одной строкой. */
    meta: string;
    /** Обложка материала. Для декоративного изображения передайте пустой alt. */
    image: Pick<SiteImageProps, 'src' | 'alt'>;
    /** Адрес материала или страницы регистрации. */
    href: string;
    /** Подпись ссылки. По умолчанию зависит от типа материала и языка интерфейса. */
    actionLabel?: string;
    /** Где открыть материал. По умолчанию ссылка открывается в текущей вкладке. */
    target?: HTMLAttributeAnchorTarget;
    /** Обработчик нажатия на ссылку материала. */
    onClick?: MouseEventHandler<HTMLAnchorElement>;
    /** Уровень заголовка. По умолчанию h3. */
    titleTag?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    /** Дополнительный класс карточки. */
    className?: string;
  }
>;
