import Fuse from 'fuse.js';

import { FUZZY_SEARCH_THRESHOLD, SearchGroupsAccessor } from '../searchConstants';
import { InnerLink, LinksGroup } from '../types';
import { toggleLayout } from './search';

/** Индексирует карточки одной группы по всем их поисковым алиасам. */
function indexItemsByAlias(group: LinksGroup): Map<string, InnerLink[]> {
  const itemsByAlias = new Map<string, InnerLink[]>();
  for (const item of group.items) {
    for (const alias of item.aliases) {
      const items = itemsByAlias.get(alias);
      if (items) {
        items.push(item);
      } else {
        itemsByAlias.set(alias, [item]);
      }
    }
  }
  return itemsByAlias;
}

function isGroupLabelMatch(matchKey: string | undefined): boolean {
  return (
    matchKey === SearchGroupsAccessor.GroupLabelText ||
    matchKey === SearchGroupsAccessor.GroupId ||
    matchKey === SearchGroupsAccessor.GroupAliases
  );
}

export function filterLinksGroupsFuzzy(searchValue: string, links: LinksGroup[]): LinksGroup[] {
  if (!searchValue) {
    return links;
  }

  const linksFuse = new Fuse(links, {
    keys: Object.values(SearchGroupsAccessor),
    includeMatches: true,
    threshold: FUZZY_SEARCH_THRESHOLD,
  });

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
    const itemsByAlias = indexItemsByAlias(group);
    const matchedItems = new Map<string, InnerLink>();
    const matchedAliases = new Set<string>();

    fuseResult.matches.forEach(match => {
      if (match.refIndex === undefined) {
        return;
      }

      switch (match.key) {
        case SearchGroupsAccessor.ItemLabelText:
        case SearchGroupsAccessor.ItemId: {
          const item = links[originalGroupIndex].items[match.refIndex];

          if (item) {
            matchedItems.set(item.id, item);
          }

          break;
        }

        case SearchGroupsAccessor.ItemAliases: {
          const alias = match.value;
          // Fuse может вернуть общий алиас несколько раз. Достаточно одного обхода всех его карточек.
          if (alias && !matchedAliases.has(alias)) {
            matchedAliases.add(alias);
            for (const item of itemsByAlias.get(alias) ?? []) {
              matchedItems.set(item.id, item);
            }
          }

          break;
        }

        case SearchGroupsAccessor.GroupLabelText:
        case SearchGroupsAccessor.GroupId:
        default:
          return;
      }
    });

    const items = [...matchedItems.values()];

    if (items.length > 0) {
      accResult.push({
        ...group,
        items,
      });
    }

    return accResult;
  }, [] as LinksGroup[]);
}
