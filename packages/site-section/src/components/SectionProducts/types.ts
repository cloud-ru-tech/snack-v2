import { WithSupportProps } from '@ds/utils';
import { MouseEvent, ReactElement, ReactNode } from 'react';

export type SectionProductIcon = ReactElement<{
  /** CSS-класс, который компонент передаёт иконке или изображению. */
  className?: string;
  /** Размер иконки в пикселях. */
  size?: number;
}>;

export type SectionProduct = WithSupportProps<{
  /** Уникальный идентификатор продукта. */
  id: string;
  /** Название продукта. */
  title: string;
  /** Описание продукта. На компьютере у кликабельной карточки раскрывается при наведении или фокусе. */
  description?: string;
  /** Иконка или изображение продукта, например `<CloudSVG />`. Должна принимать className и size. */
  icon?: SectionProductIcon;
  /** Адрес страницы продукта. */
  href?: string;
  /** Где открыть ссылку. Например, _blank — в новой вкладке. */
  target?: string;
  /** Вызывается при клике по карточке продукта. */
  onClick?(event: MouseEvent<HTMLElement>): void;
  /** Запрещает переход по ссылке и вызов onClick. */
  disabled?: boolean;
}>;

export type SectionProductsFeatured = WithSupportProps<{
  /** Название продукта на большой карточке. */
  title: string;
  /** Описание под названием продукта на большой карточке. */
  description?: string;
  /** Иконка или изображение продукта, например `<CloudSVG />`. Должна принимать className и size. */
  icon?: SectionProduct['icon'];
  /** Адрес страницы продукта. Ссылкой становится только его название. */
  href?: string;
  /** Где открыть ссылку. Например, _blank — в новой вкладке. */
  target?: string;
  /** Содержимое под описанием продукта: например, тарифы, форма или таблица. */
  content?: ReactNode;
  /** Подпись над content, например «Доступные тарифы». Показывается только вместе с content. */
  contentTitle?: ReactNode;
}>;

export type SectionProductsPromo = WithSupportProps<{
  /** Заголовок акцентной карточки. */
  title: string;
  /** Подпись над заголовком. Показывается на компьютере. */
  caption?: string;
  /** Крупное число или другой React-элемент вверху карточки. Показывается на компьютере. */
  value?: ReactNode;
  /** Короткий заголовок для планшета и телефона. Если не задан, используется title. */
  compactTitle?: string;
  /** Адрес страницы, на которую ведёт акцентная карточка. */
  href?: string;
  /** Где открыть ссылку. Например, _blank — в новой вкладке. */
  target?: string;
  /** Вызывается при клике по акцентной карточке. */
  onClick?(event: MouseEvent<HTMLElement>): void;
  /** Запрещает переход по ссылке и вызов onClick. */
  disabled?: boolean;
}>;

export type SectionProductsCategory = {
  /** Уникальное значение категории. Используется в value, defaultValue и onChange секции. */
  value: string;
  /** Название категории на вкладке. */
  label: string;
  /** Карточки продуктов в порядке отображения. */
  items: SectionProduct[];
  /** Большая карточка продукта с дополнительным содержимым под описанием. */
  featured?: SectionProductsFeatured;
  /** Отключает выбор категории. */
  disabled?: boolean;
};

export type ProductTariffResource = {
  /** Название и объём ресурса над шкалой, например «4 GB RAM». */
  label: string;
  /** Заполнение шкалы в процентах, от 0 до 100. Значения вне диапазона ограничиваются. */
  value: number;
  /** Из скольких сегментов состоит шкала: от 1 до 20. По умолчанию 5. Дробное значение округляется вниз. */
  segments?: number;
};
