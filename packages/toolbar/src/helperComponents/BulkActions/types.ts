import { TooltipProps } from '@ds/tooltip';
import { WithSupportProps } from '@ds/utils';
import { JSXElementConstructor, RefObject } from 'react';

export type BulkAction = WithSupportProps<{
  label: string;
  icon: JSXElementConstructor<{ className?: string }>;
  disabled?: boolean;
  tooltip?: TooltipProps['tip'];
  onClick?(): void;
}>;

export type BulkActionsProps = WithSupportProps<{
  /** Список массовых действий */
  actions?: BulkAction[];
  /** Колбек смены значения чекбокса */
  onCheck?(): void;
  /** Значение чекбокса */
  checked?: boolean;
  /** Состояние частичного выбора */
  indeterminate?: boolean;
  /** Показывать чекбокс слева (Figma: showBulkCheckbox) @default true */
  showBulkCheckbox?: boolean;
  /** Число выбранных элементов. При положительном значении панель показывает действия независимо от чекбокса. Без счётчика панель учитывает `checked` и `indeterminate`. */
  selectedCount?: number;
  /** Общее число элементов. Если оно меньше `selectedCount`, панель показывает только число выбранных. */
  totalCount?: number;
}>;

export type BulkActionsComponentProps = BulkActionsProps & {
  resizingContainerRef?: RefObject<HTMLDivElement>;
};
