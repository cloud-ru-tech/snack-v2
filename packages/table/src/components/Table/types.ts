import { SelectAllCheckboxContextValue } from '../../contexts';

export type TableSelection = SelectAllCheckboxContextValue & {
  selectedCount: number;
  totalCount: number | undefined;
};
