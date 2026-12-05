import { Search, SIZE } from '@ds/search';
import { useEffect, useRef } from 'react';

import { TEST_IDS } from '../../../../constants';
import { pageLayoutLocale } from '../../../../locale';
import { useSearchContext } from '../../contexts';

export function SidebarSearch() {
  const { searchValue, setSearchValue, searchOpened } = useSearchContext();

  const ref = useRef<HTMLInputElement>(null);

  const { t } = pageLayoutLocale.useTranslations();

  useEffect(() => {
    if (searchOpened) {
      ref?.current?.focus();
    }
  }, [searchOpened]);

  if (!searchOpened) return null;

  return (
    <Search
      data-test-id={TEST_IDS.sidebarSearchValueSearch}
      ref={ref}
      size={SIZE.M}
      placeholder={t('PageSidebar.searchByServices')}
      value={searchValue}
      onChange={setSearchValue}
    />
  );
}
