import { SectionContentTab } from './SectionContentTabs';

/**
 * Секция показывает доступную вкладку со значением `value` или первую доступную вкладку.
 * Запасной вариант нужен, когда `items` пришли после монтирования, сменились или `value` не совпадает ни с одной
 * вкладкой: без него панель осталась бы пустой и ни одна вкладка не была бы выбрана.
 */
export function resolveSelectedTabIndex(items: SectionContentTab[], value: string | undefined) {
  const index = items.findIndex(item => item.value === value && !item.disabled);

  return index === -1 ? items.findIndex(item => !item.disabled) : index;
}
