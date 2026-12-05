import { InfoBlock, InfoBlockProps } from '@ds/info-block';

import { TEST_IDS } from '../../constants';
import styles from './styles.module.scss';

export type EmptyStateProps = Pick<InfoBlockProps, 'title' | 'content' | 'icon' | 'footer' | 'className'>;

export type TableEmptyState = {
  emptyStates: {
    noDataState: EmptyStateProps;
    noResultsState: EmptyStateProps;
    errorDataState: EmptyStateProps;
  };
  dataError?: boolean;
  dataFiltered?: boolean;
  tableRowsLength: number;
};

export function TableEmptyState({ dataError, dataFiltered, tableRowsLength, emptyStates }: TableEmptyState) {
  if (tableRowsLength) {
    return null;
  }

  return (
    <div className={styles.tableEmptyStateWrapper}>
      {dataError && (
        <InfoBlock
          data-test-id={TEST_IDS.tableEmptyStateInfoBlock}
          {...emptyStates.errorDataState}
          size='s'
          align='vertical'
        />
      )}
      {!dataError && dataFiltered && (
        <InfoBlock
          data-test-id={TEST_IDS.tableEmptyStateInfoBlock}
          {...emptyStates.noResultsState}
          size='s'
          align='vertical'
        />
      )}
      {!dataError && !dataFiltered && (
        <InfoBlock
          data-test-id={TEST_IDS.tableEmptyStateInfoBlock}
          {...emptyStates.noDataState}
          size='s'
          align='vertical'
        />
      )}
    </div>
  );
}
