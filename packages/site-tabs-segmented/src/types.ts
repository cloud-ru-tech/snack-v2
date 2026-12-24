import { IconSource } from '@ds/site-utils';
import { DataTestIdProps, ValueOf, WithSupportProps } from '@ds/utils';
import { MouseEvent } from 'react';

import { APPEARANCE, ORIENTATION, SIZE } from './constants';

export type Size = ValueOf<typeof SIZE>;

export type Appearance = ValueOf<typeof APPEARANCE>;

export type Orientation = ValueOf<typeof ORIENTATION>;

/**
 * Ссылка «Подробнее» под описанием выбранной вертикальной вкладки.
 * По умолчанию получает `data-test-id` из `TEST_IDS.itemLink`.
 */
export type TabsSegmentedItemLink = DataTestIdProps & {
  /** Текст ссылки. По умолчанию — «Подробнее» из локали пакета. */
  label?: string;
  /** Адрес. Если задан, ссылка рендерится как `<a>`, иначе как кнопка. */
  href?: string;
  /** Колбэк клика. */
  onClick?(event: MouseEvent<HTMLElement>): void;
};

export type TabsSegmentedItem = WithSupportProps<{
  /** Идентификатор кнопки для связи с панелью через `aria-labelledby`. */
  id?: string;
  /** Значение вкладки. */
  value: string;
  /** Подпись вкладки. Поддерживает строчное форматирование HTML и переносы `<br>`. */
  label: string;
  /** Иконка перед подписью. Принимает JSX, компонент иконки, URL или объект с src и alt. */
  icon?: IconSource;
  /** Вкладка недоступна для выбора. */
  disabled?: boolean;
  /** CSS-класс вкладки. */
  className?: string;
  /** Колбэк клика по вкладке. */
  onClick?(event: MouseEvent<HTMLButtonElement>): void;
}>;

export type VerticalTabsSegmentedItem = TabsSegmentedItem & {
  /** Описание под подписью, видно у выбранной вкладки. */
  description?: string;
  /** Ссылка «Подробнее» под описанием, видна у выбранной вкладки. */
  link?: TabsSegmentedItemLink;
};

type HorizontalProps = {
  /**
   * Направление вкладок.
   * @default horizontal
   */
  orientation?: typeof ORIENTATION.Horizontal;
  /** Горизонтальный ряд принимает `TabsSegmentedItem[]`, вертикальный — `VerticalTabsSegmentedItem[]`. */
  items: TabsSegmentedItem[];
  /**
   * Переносить горизонтальные вкладки на новую строку. Без переноса ряд прокручивается по горизонтали.
   * @default false
   */
  wrap?: boolean;
};

type VerticalProps = {
  orientation: typeof ORIENTATION.Vertical;
  items: VerticalTabsSegmentedItem[];
};

type CommonProps = WithSupportProps<{
  /** Значение выбранной вкладки (controlled). */
  value?: string;
  /** Значение вкладки, выбранной изначально (uncontrolled). По умолчанию — первая вкладка. */
  defaultValue?: string;
  /** Колбэк выбора вкладки. */
  onChange?(value: string): void;
  /** Размер. */
  size?: Size;
  /** Оформление. */
  appearance?: Appearance;
  /** CSS-класс корня. */
  className?: string;
}>;

export type TabsSegmentedProps = CommonProps & (HorizontalProps | VerticalProps);
