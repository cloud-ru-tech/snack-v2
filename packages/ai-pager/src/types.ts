import { WithSupportProps } from '@ds/utils';
import { HTMLAttributes, MouseEvent, ReactNode, Ref } from 'react';

export type AiPagerAction = {
  /** Дополнительно блокирует переход независимо от текущего номера. @default false */
  disabled?: boolean;
  /** Сообщает о нажатии доступной стрелки после onChange. */
  onClick?(event: MouseEvent<HTMLButtonElement>): void;
  /** Подсказка при наведении и фокусе. Без значения подсказки нет. */
  tooltip?: ReactNode;
  /** Доступное имя кнопки. По умолчанию — локализованное направление перехода. */
  'aria-label'?: string;
};

export type AiPagerProps = WithSupportProps<
  {
    /** Текущий элемент, начиная с 1. Значение хранит и обновляет потребитель. */
    currentItem: number;
    /** Количество элементов. Целое число не меньше 1. */
    itemsCount: number;
    /** Разделитель чисел в подписи. По умолчанию — локализованное «из». */
    separator?: string;
    /** Вызывается с номером соседнего элемента при нажатии доступной стрелки. */
    onChange(currentItem: number): void;
    /** Настройки кнопки перехода назад. */
    previousAction?: AiPagerAction;
    /** Настройки кнопки перехода вперёд. */
    nextAction?: AiPagerAction;
    /** Ссылка на корневой элемент. */
    innerRef?: Ref<HTMLDivElement>;
  } & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'>
>;
