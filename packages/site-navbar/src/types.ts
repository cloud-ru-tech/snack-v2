import { ReactNode } from 'react';

export type NavBarItem = {
  /** HTML-идентификатор раздела без символа #. */
  id: string;
  /** Название раздела. */
  label: string;
  /** Иконка после названия. */
  icon?: ReactNode;
  /** Запретить переход к разделу. */
  disabled?: boolean;
};
