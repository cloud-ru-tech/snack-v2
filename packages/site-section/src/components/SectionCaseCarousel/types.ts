import { SiteImageProps } from '@ds/site-media';
import { WithSupportProps } from '@ds/utils';
import { HTMLAttributeAnchorTarget, MouseEventHandler } from 'react';

export type SectionCaseCarouselItem = WithSupportProps<{
  /** Уникальный идентификатор кейса, например slug. */
  id: string;
  /** Логотип компании. Если название уже есть в заголовке, передайте пустой alt. */
  logo: Pick<SiteImageProps, 'src' | 'alt'>;
  /** Отрасли компании в порядке показа. Пустые значения пропускаются. */
  categories?: string[];
  /** Заголовок кейса. Выделите результат проекта тегом `<mark>`. */
  title: string;
  /** Адрес страницы кейса. */
  href: string;
  /** Где открыть кейс. По умолчанию ссылка открывается в текущей вкладке. */
  target?: HTMLAttributeAnchorTarget;
  /** Обработчик нажатия на карточку. */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}>;
