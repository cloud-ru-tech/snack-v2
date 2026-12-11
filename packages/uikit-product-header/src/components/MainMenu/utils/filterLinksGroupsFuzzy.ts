import Fuse from 'fuse.js';

import { FUZZY_SEARCH_THRESHOLD, SEARCH_GROUPS_ACCESSOR } from '../constants';
import { InnerLink, LinksGroup } from '../types';
import { findNestedInnerLinkParent, flatInnerLinks, hasNestedItems } from './innerLink';
import { toggleLayout } from './search';

/** Для каждого алиаса группы собирает все видимые карточки, включая вложенные. */
function indexItemsByAlias(group: LinksGroup): Map<string, InnerLink[]> {
  const itemsByAlias = new Map<string, InnerLink[]>();

  for (const item of flatInnerLinks(group.items)) {
    for (const alias of item.aliases) {
      const items = itemsByAlias.get(alias);
      // Один алиас может принадлежать нескольким карточкам, например vm у ВМ и групп автомасштабирования.
      if (items) {
        items.push(item);
      } else {
        itemsByAlias.set(alias, [item]);
      }
    }
  }

  return itemsByAlias;
}

function appendFilteredGroupItem(
  group: LinksGroup,
  itemsInnerMap: Record<string, InnerLink>,
  items: InnerLink[],
  item: InnerLink,
) {
  if (!itemsInnerMap[item.id]) {
    itemsInnerMap[item.id] = item;
    items.push(item);
  }
}

function appendNestedLeafMatch(
  group: LinksGroup,
  itemsInnerMap: Record<string, InnerLink>,
  items: InnerLink[],
  leafItem: InnerLink,
) {
  const parent = findNestedInnerLinkParent(group, leafItem.id);

  if (!parent) {
    appendFilteredGroupItem(group, itemsInnerMap, items, leafItem);
    return;
  }

  const existingParent = itemsInnerMap[parent.id];

  if (existingParent) {
    const hasLeaf = existingParent.items?.some(item => item.id === leafItem.id);

    if (!hasLeaf) {
      const nextParent = {
        ...existingParent,
        items: [...(existingParent.items ?? []), leafItem],
      };
      itemsInnerMap[parent.id] = nextParent;

      const parentIndex = items.findIndex(item => item.id === parent.id);
      if (parentIndex !== -1) {
        items[parentIndex] = nextParent;
      }
    }

    return;
  }

  itemsInnerMap[parent.id] = {
    ...parent,
    items: [leafItem],
  };
  items.push(itemsInnerMap[parent.id]);
}

function isGroupLabelMatch(matchKey: string | undefined): boolean {
  return (
    matchKey === SEARCH_GROUPS_ACCESSOR.GroupLabelText ||
    matchKey === SEARCH_GROUPS_ACCESSOR.GroupId ||
    matchKey === SEARCH_GROUPS_ACCESSOR.GroupAliases
  );
}

function searchLinksGroups(
  searchValue: string,
  links: LinksGroup[],
  aliasesByGroup: Map<string, InnerLink[]>[],
  linksFuse: Fuse<LinksGroup>,
): LinksGroup[] {
  if (!searchValue) {
    return links;
  }

  let fuseSearchResults = linksFuse.search(searchValue);

  if (fuseSearchResults.length < 1) {
    const fixedLayoutValue = toggleLayout(searchValue);
    fuseSearchResults = linksFuse.search(fixedLayoutValue);
  }

  return fuseSearchResults.reduce((accResult, fuseResult) => {
    if (!fuseResult.matches) {
      return accResult;
    }

    const isMatchByGroup = fuseResult.matches.some(match => isGroupLabelMatch(match.key));

    if (isMatchByGroup) {
      accResult.push(fuseResult.item);
      return accResult;
    }

    const group = fuseResult.item;
    const originalGroupIndex = fuseResult.refIndex;
    const itemsInnerMap: Record<string, InnerLink> = {};
    const items: InnerLink[] = [];

    // Fuse возвращает совпадение для каждой карточки. Список по общему алиасу достаточно обойти один раз.
    const matchedAliases = new Set<string>();

    fuseResult.matches.forEach(match => {
      if (match.refIndex === undefined) {
        return;
      }

      switch (match.key) {
        case SEARCH_GROUPS_ACCESSOR.ItemLabelText:
        case SEARCH_GROUPS_ACCESSOR.ItemId: {
          const item = links[originalGroupIndex].items[match.refIndex];

          if (item && !item.hidden) {
            if (hasNestedItems(item)) {
              appendFilteredGroupItem(group, itemsInnerMap, items, item);
            } else {
              appendNestedLeafMatch(group, itemsInnerMap, items, item);
            }
          }

          break;
        }

        case SEARCH_GROUPS_ACCESSOR.ItemNestedLabelText:
        case SEARCH_GROUPS_ACCESSOR.ItemNestedId: {
          // Fuse `refIndex` для `items.items.*` — индекс во вложенном массиве (или «плоский» по всем
          // nested), а не индекс родителя в `group.items`. Ищем leaf по value среди всех родителей.
          const nestedItem = links[originalGroupIndex].items
            .flatMap(parent => parent.items ?? [])
            .find(child =>
              match.key === SEARCH_GROUPS_ACCESSOR.ItemNestedLabelText
                ? child.label === match.value
                : child.id === match.value,
            );

          if (nestedItem && !nestedItem.hidden) {
            appendNestedLeafMatch(group, itemsInnerMap, items, nestedItem);
          }

          break;
        }

        case SEARCH_GROUPS_ACCESSOR.ItemNestedAliases:
        case SEARCH_GROUPS_ACCESSOR.ItemAliases: {
          const alias = match.value;
          if (alias && !matchedAliases.has(alias)) {
            matchedAliases.add(alias);
            for (const item of aliasesByGroup[originalGroupIndex].get(alias) ?? []) {
              appendNestedLeafMatch(group, itemsInnerMap, items, item);
            }
          }

          break;
        }

        case SEARCH_GROUPS_ACCESSOR.GroupLabelText:
        case SEARCH_GROUPS_ACCESSOR.GroupId:
        default:
          return;
      }
    });

    if (items.length > 0) {
      accResult.push({
        ...group,
        items,
      });
    }

    return accResult;
  }, [] as LinksGroup[]);
}

/**
 * Строит поисковый индекс по группам один раз. Индексация каталога не зависит от строки поиска,
 * поэтому вызывать `search` на каждый ввод дешевле, чем пересоздавать `Fuse` на каждый символ.
 */
export function createLinksGroupsSearcher(links: LinksGroup[]) {
  const aliasesByGroup = links.map(indexItemsByAlias);
  const linksFuse = new Fuse(links, {
    keys: Object.values(SEARCH_GROUPS_ACCESSOR),
    includeMatches: true,
    threshold: FUZZY_SEARCH_THRESHOLD,
  });

  return (searchValue: string): LinksGroup[] => searchLinksGroups(searchValue, links, aliasesByGroup, linksFuse);
}

export function filterLinksGroupsFuzzy(searchValue: string, links: LinksGroup[]): LinksGroup[] {
  if (!searchValue) {
    return links;
  }

  return createLinksGroupsSearcher(links)(searchValue);
}
