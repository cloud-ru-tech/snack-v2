import { CardFeatureProps } from '@ds/site-card-feature';
import { TagProps } from '@ds/tag';
import { DataTestIdProps, WithSupportProps } from '@ds/utils';
import { MouseEvent, ReactNode } from 'react';

export type SectionCatalogAction = WithSupportProps<{
  /** Текст ссылки или кнопки. */
  label: string;
  /** Короткая подпись только для mobile. Если не задана, на всех экранах используется label. Счётчик добавляется отдельно. */
  shortLabel?: string;
  /** Число в скобках после текста. Остаётся видимым, даже если длинный текст обрезается. */
  count?: number;
  /** Адрес ссылки. Без него отображается кнопка. */
  href?: string;
  /** Где открыть ссылку. Например, _blank — в новой вкладке. */
  target?: string;
  /** Вызывается при клике по ссылке или кнопке. */
  onClick?(event: MouseEvent<HTMLElement>): void;
}>;

export type CategoryElementTag = DataTestIdProps & {
  /** Текст тега. Имеет приоритет над label. */
  text?: string;
  /** Подпись тега. Используется, если не задан text. */
  label?: string;
  /** Цветовое оформление тега. По умолчанию primary. */
  appearance?: TagProps['appearance'];
  /** Подсказка, которая появляется при наведении на тег. */
  tip?: ReactNode;
  /** Скрывает тег в каталоге. */
  hideInCatalog?: boolean;
  /** CSS-класс тега. */
  className?: string;
};

export type CategoryElementItem = WithSupportProps<{
  /** Уникальный идентификатор карточки. */
  id?: string;
  /** Название продукта или сервиса на карточке. */
  title: string;
  /** Описание под заголовком. */
  description?: string;
  /** Иконка или изображение карточки: React-элемент, компонент иконки, адрес изображения или объект с src и alt. */
  icon?: CardFeatureProps['icon'];
  /** Теги в правом верхнем углу карточки. Показываются первые два тега, которые не скрыты и содержат текст. */
  tags?: CategoryElementTag[];
  /** Адрес страницы, на которую ведёт карточка. */
  href?: string;
  /** Где открыть ссылку. Например, _blank — в новой вкладке. */
  target?: string;
  /** Запрещает переход по ссылке и вызов обработчика клика по карточке. */
  disabled?: boolean;
  /** Показывает иконку карточки. По умолчанию true. */
  showIcon?: boolean;
  /** CSS-класс карточки. */
  className?: string;
  /** Вызывается при клике по карточке. Переход по ссылке можно отменить через event.preventDefault(). */
  onClickElement?(event: MouseEvent<HTMLDivElement | HTMLAnchorElement>): void;
}>;

export type CategoryElement = {
  /** Уникальный идентификатор группы карточек. */
  id: string;
  /** Название группы в данных каталога. Сохраняется для совместимости с прежним форматом. */
  label: string;
  /** Заголовок над группой карточек. */
  title: string;
  /** Сколько карточек показать в группе. Если не задано или равно 0, показываются все карточки. */
  maxLength?: number;
  /** Карточки группы в порядке отображения. */
  items: CategoryElementItem[];
  /** Ссылка или кнопка справа от заголовка, например «Ещё продукты». Если не задана или равна false, не показывается. */
  moreButton?: SectionCatalogAction | false;
};

export type ProductCategory = {
  /** Уникальный идентификатор категории. Передаётся в onCategorySelect при выборе. */
  id: string;
  /** Название категории в фильтре и заголовке списка. */
  label: string;
  /** Группы карточек категории. */
  list: CategoryElement[];
  /** Делает категорию недоступной для выбора в фильтре. */
  disabled?: boolean;
};
