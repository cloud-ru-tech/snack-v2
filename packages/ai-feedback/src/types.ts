import { ValueOf } from '@ds/utils';
import { ComponentPropsWithoutRef } from 'react';

import { FORM_STATE } from './constants';

export type FormState = ValueOf<typeof FORM_STATE>;

export type DislikeReason = {
  /** Идентификатор причины. */
  id: string;
  /** Подпись причины. */
  label: string;
};

export type DislikeSubmitValue = {
  /** Текст комментария. */
  comment: string;
  /** Выбранный `id` из `reasons`. */
  reason?: string;
};

export type DislikeFormProps = {
  /** Состояние формы: default, ready, loading или error. */
  state?: FormState;
  /** Показать поле комментария. */
  showComment?: boolean;
  /** Список причин `{ id, label }`. Рисуются чипами размера s. Без пропа блок не показывается. */
  reasons?: DislikeReason[];
  /** Выбранный `id` из `reasons`. */
  reason?: string;
  /** Начальный выбранный `id` из `reasons`. */
  defaultReason?: string;
  /** Вызывается при смене выбранной причины. */
  onReasonChange?(reason?: string): void;
  /** Текст комментария. */
  comment?: string;
  /** Начальный текст комментария. */
  defaultComment?: string;
  /** Вызывается при изменении комментария. */
  onCommentChange?(comment: string): void;
  /** Показать кнопку «В поддержку» в состоянии error. */
  showSupport?: boolean;
  /** Вызывается по нажатию «Отправить». В аргументе — комментарий и выбранный `id` из `reasons`. */
  onSubmit?(value: DislikeSubmitValue): void;
  /** Вызывается по нажатию «В поддержку». */
  onSupport?(): void;
  /** Дополнительный класс корня формы. */
  className?: string;
  /** Идентификатор для тестов. */
  'data-test-id'?: string;
};

type DislikeOwnProps = {
  /** Идентификатор для тестов. */
  'data-test-id'?: string;
  /** Ответ отмечен как плохой. */
  checked?: boolean;
  /** Начальная отметка. */
  defaultChecked?: boolean;
  /** Вызывается при смене отметки. */
  onCheckedChange?(checked: boolean): void;
  /**
   * Отзыв уже отправлен.
   * На десктопе наведение на отмеченную кнопку не открывает форму.
   * @default false
   */
  submitted?: boolean;
  /**
   * Раскрывать форму по нажатию.
   * При false нажатие меняет только отметку.
   * @default true
   */
  disclosure?: boolean;
  /** Форма открыта. */
  open?: boolean;
  /** Начальное состояние формы. */
  defaultOpen?: boolean;
  /** Вызывается при открытии и закрытии формы. */
  onOpenChange?(open: boolean): void;
} & Omit<DislikeFormProps, 'className' | 'data-test-id'>;

export type DislikeProps = DislikeOwnProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof DislikeOwnProps | 'children'>;
