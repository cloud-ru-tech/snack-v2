import { addons } from 'storybook/manager-api';
import { ensure } from 'storybook/theming';
import { create } from 'storybook/theming/create';

/**
 * Иконка папки для узлов-компонентов верхнего уровня.
 *
 * Storybook выбирает иконку узла по его типу: пакет, у которого только стори без подгрупп
 * (`Components/Block` → Playground, Visual Matrix), становится узлом-компонентом с иконкой
 * компонента, остальные пакеты — папками. Штатной настройки иконки нет (`sidebar.renderLabel`
 * меняет только подпись), поэтому для перечисленных узлов иконка подменяется CSS: собственная
 * svg-иконка узла скрывается, вместо неё рисуется папка той же формы и цвета, что у групп
 * Storybook (символ `icon--group`, цвет `TypeIcon` для `type: group`).
 *
 * Правила адресуют узел по `data-item-id` + `data-nodetype="component"`. Если разметка
 * сайдбара изменится, правила перестанут совпадать — останется штатная иконка компонента.
 */

/** Путь символа `icon--group` из Storybook 10.5 (manager/components/sidebar/IconSymbols). */
const FOLDER_PATH =
  'M6.586 3.504l-1.5-1.5H1v9h12v-7.5H6.586zm.414-1L5.793 1.297a1 1 0 00-.707-.293H.5a.5.5 0 00-.5.5v10a.5.5 0 00.5.5h13a.5.5 0 00.5-.5v-8.5a.5.5 0 00-.5-.5H7z';

const FOLDER_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14"><path fill-rule="evenodd" clip-rule="evenodd" d="${FOLDER_PATH}"/></svg>`,
)}")`;

export const FOLDER_COLOR_PROPERTY = '--ds-storybook-folder-color';

let style: HTMLStyleElement | undefined;
let applied = '';

function groupIconColor(): string {
  const theme = ensure(addons.getConfig().theme ?? create());
  return theme.base === 'dark' ? theme.color.primary : theme.color.ultraviolet;
}

export function setFolderIconNodes(ids: string[]): void {
  if (typeof document === 'undefined') return;
  const key = ids.join('\n');
  if (key === applied) return;
  applied = key;

  if (!style) {
    style = document.createElement('style');
    style.dataset.dsSidebarMode = 'folder-icons';
  }
  if (!style.isConnected) document.head.appendChild(style);
  if (ids.length === 0) {
    style.textContent = '';
    return;
  }

  const node = (suffix: string) =>
    ids
      .map(id => `.sidebar-item[data-nodetype="component"][data-item-id="${CSS.escape(id)}"] > button > div${suffix}`)
      .join(',\n');

  style.textContent = `${node(' > svg')} { display: none; }
${node('::after')} {
  content: '';
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  background-color: var(${FOLDER_COLOR_PROPERTY}, ${groupIconColor()});
  mask: ${FOLDER_MASK} center / 14px 14px no-repeat;
}`;
}
