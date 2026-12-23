import { createContext } from 'react';

export type SelectAllCheckboxContextValue = {
  checked: boolean;
  indeterminate: boolean;
  disabled: boolean;
  toggle(): void;
};

export const SelectAllCheckboxContext = createContext<SelectAllCheckboxContextValue | undefined>(undefined);
