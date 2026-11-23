import { SectionContentTab } from './SectionContentTabs';

/**
 * Вкладка, медиа которой показывает секция: вкладка со значением `value`, а если такой нет — первая доступная.
 * Запасной вариант нужен, когда `items` пришли после монтирования, сменились или `value` не совпадает ни с одной
 * вкладкой: без него панель осталась бы пустой и ни одна вкладка не была бы выбрана.
 */
export function resolveSelectedTab(items: SectionContentTab[], value: string | undefined) {
  return items.find(item => item.value === value) ?? items.find(item => !item.disabled);
}
