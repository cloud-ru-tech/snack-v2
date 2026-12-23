import { createContext, Dispatch, SetStateAction, useContext } from 'react';

import { RowAppearance } from '../../components/types';

type RowContextValue = {
  isTopRow?: boolean;
  selection?: {
    checked: boolean;
    indeterminate: boolean;
    disabled: boolean;
    toggleSelected(value?: boolean): void;
  };
  dropListOpened: boolean;
  setDropListOpen: Dispatch<SetStateAction<boolean>>;
  disabledRowAppearance: RowAppearance;
};

export const RowContext = createContext<RowContextValue>({
  dropListOpened: false,
  setDropListOpen() {},
  disabledRowAppearance: RowAppearance.Disabled,
});

export const useRowContext = () => useContext(RowContext);
