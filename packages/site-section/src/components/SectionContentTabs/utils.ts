import { SectionContentTab } from './SectionContentTabs';

/**
 * Секция показывает доступную вкладку со значением `value` или первую доступную вкладку.
 * Запасной вариант нужен, когда `items` пришли после монтирования, сменились или `value` не совпадает ни с одной
 * вкладкой: без него панель осталась бы пустой и ни одна вкладка не была бы выбрана.
 */
export function resolveSelectedTab(items: SectionContentTab[], value: string | undefined) {
  return items.find(item => item.value === value && !item.disabled) ?? items.find(item => !item.disabled);
}
