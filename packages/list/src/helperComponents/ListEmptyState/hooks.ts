import { CrossSVG, SearchSVG } from '@ds/icons/interface/system';
import { useMemo } from 'react';

import { TEST_IDS } from '../../constants';
import { listLocale } from '../../locale';
import { EmptyStateProps } from './ListEmptyState';

export function useEmptyState({
  noDataState: noDataStateProp,
  noResultsState: noResultsStateProp,
  errorDataState: errorDataStateProp,
}: {
  noDataState?: EmptyStateProps;
  noResultsState?: EmptyStateProps;
  errorDataState?: EmptyStateProps;
}) {
  const { t } = listLocale.useTranslations();

  return useMemo(() => {
    const noDataState: EmptyStateProps = {
      'data-test-id': TEST_IDS.noDataState,
      icon: {
        'data-test-id': TEST_IDS.listEmptyStateSearchIcon,
        icon: SearchSVG,
        appearance: 'neutral',
        background: true,
      },
      content: t('noData.description'),
      ...noDataStateProp,
    };

    const noResultsState: EmptyStateProps = {
      'data-test-id': TEST_IDS.noResultsState,
      content: t('noResults.description'),
      ...noResultsStateProp,
    };

    const errorDataState: EmptyStateProps = {
      'data-test-id': TEST_IDS.errorDataState,
      icon: {
        'data-test-id': TEST_IDS.listEmptyStateCrossIcon,
        icon: CrossSVG,
        appearance: 'neutral',
        background: true,
      },
      content: t('errorData.description'),
      ...errorDataStateProp,
    };

    return {
      noDataState,
      noResultsState,
      errorDataState,
    };
  }, [errorDataStateProp, noDataStateProp, noResultsStateProp, t]);
}
