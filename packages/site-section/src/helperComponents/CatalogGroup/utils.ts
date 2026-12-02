import { CategoryElement } from '../../components';

export function getVisibleCatalogItems({ items, maxLength }: CategoryElement) {
  return maxLength ? items.filter((_, index) => index < maxLength) : items;
}
