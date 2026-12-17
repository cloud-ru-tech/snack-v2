import { useLayoutEffect } from '@ds/utils';
import { useMemo, useRef } from 'react';

import { useSearchContext } from '../contexts';
import { SidebarItem } from '../types';

const matchString = (value: string, searchValue: string) =>
  value.trim().toLowerCase().includes(searchValue.trim().toLowerCase());

const filterService = (servicesList: SidebarItem[], searchValue: string): SidebarItem[] => {
  if (!searchValue) return servicesList;

  return servicesList.reduce((result, service) => {
    if (service.label && matchString(service.label, searchValue)) {
      result.push(service);
      return result;
    }

    if ('items' in service && service.items?.length) {
      const items = filterService(service.items, searchValue);

      if (items.length) {
        result.push({ ...service, items });
      }

      return result;
    }

    return result;
  }, [] as SidebarItem[]);
};

const getSidebarItemIds = (list: SidebarItem[]): (string | number)[] =>
  list.reduce(
    (result, el) => {
      result.push(el.id);
      if ('items' in el && el.items?.length) {
        const childItems = getSidebarItemIds(el.items);
        result.push(...childItems);
      }
      return result;
    },
    [] as (string | number)[],
  );

function findParentIds(items: SidebarItem[], id: SidebarItem['id']): SidebarItem['id'][] | undefined {
  for (const item of items) {
    if (item.id === id) return [];
    if (!('items' in item) || !item.items) continue;

    const parents = findParentIds(item.items, id);
    if (parents) return [item.id, ...parents];
  }
}

export const useSearchFilter = (
  list: SidebarItem[],
  selected?: SidebarItem['id'],
  expandParents?: (parents: SidebarItem['id'][]) => void,
) => {
  const { searchValue, setSearchValue } = useSearchContext();
  const previousSelected = useRef(selected);

  const filteredList = useMemo(() => filterService(list, searchValue), [list, searchValue]);
  const searchCollapseState = useMemo(() => {
    if (!searchValue) return undefined;
    return { value: getSidebarItemIds(filteredList) };
  }, [filteredList, searchValue]);

  useLayoutEffect(() => {
    if (selected === previousSelected.current) return;
    previousSelected.current = selected;
    if (selected == null || !searchCollapseState) return;

    const inResults = searchCollapseState.value.includes(selected);
    if (inResults && !expandParents) return;

    const parents = findParentIds(list, selected);
    if (!parents) {
      // Закреплённые пункты не входят в список. Для остальных повторим проверку после загрузки.
      previousSelected.current = undefined;
      return;
    }

    expandParents?.(parents);
    if (!inResults) setSearchValue('');
  }, [selected, list, searchCollapseState, setSearchValue, expandParents]);

  return { searchValue, filteredList, searchCollapseState };
};
