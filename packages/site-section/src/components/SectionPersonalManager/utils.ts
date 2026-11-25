import { SectionPersonalManagerItem } from './types';

export function orderPersonalManagerItems(items: SectionPersonalManagerItem[], usePriorityOrder: boolean) {
  return usePriorityOrder ? [...items.filter(item => item.priority), ...items.filter(item => !item.priority)] : items;
}
