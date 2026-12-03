import { createRoot } from 'react-dom/client';
import { addons, API } from 'storybook/manager-api';
import { ensure, ThemeProvider } from 'storybook/theming';
import { create } from 'storybook/theming/create';

import {
  CREATE_STORY_BUTTON_SELECTOR,
  SEARCH_FIELD_SELECTOR,
  SEARCH_INPUT_SELECTOR,
  SIDEBAR_TREE_SELECTOR,
} from './constants';
import { ModeButton } from './ModeButton';
import { placementStore } from './state';

/**
 * Встраивает переключатель в строку поиска сайдбара — на место штатной кнопки «+».
 *
 * Штатного слота рядом с поиском в Storybook 10.5 нет (`searchBarContent` задаёт сам
 * `Sidebar`), поэтому кнопка рендерится в собственный React-корень внутри узла-хоста,
 * а хост вставляется в DOM строки поиска сразу после поля. Сайдбар перерисовывается
 * (сворачивание навигации, мобильная раскладка) и может пересоздать строку поиска —
 * MutationObserver находит её заново и переносит тот же хост; корень не пересоздаётся.
 *
 * Деградация: если поле поиска не найдено, хост удаляется, а `placementStore` переключается
 * в `toolbar` — кнопку рисует запасной TOOL в тулбаре. Если при этом дерево сайдбара на месте
 * (значит, поменялась разметка Storybook, а не скрыт сайдбар) — одно предупреждение в консоль.
 */

let mounted = false;

export function mountSidebarSlot(api: API): void {
  if (mounted || typeof document === 'undefined') return;
  mounted = true;

  const style = document.createElement('style');
  style.dataset.dsSidebarMode = 'hide-create-story';
  // «+» открывает мастер создания стори из файла компонента — в репозитории стори так не заводятся.
  style.textContent = `${CREATE_STORY_BUTTON_SELECTOR} { display: none !important; }`;
  document.head.appendChild(style);

  const host = document.createElement('div');
  host.dataset.dsSidebarMode = 'slot';
  // Хост не участвует в раскладке: кнопка становится прямым flex-ребёнком строки поиска
  // и получает тот же отступ, что штатная «+».
  host.style.display = 'contents';

  createRoot(host).render(
    <ThemeProvider theme={ensure(addons.getConfig().theme ?? create())}>
      <ModeButton api={api} placement='sidebar' />
    </ThemeProvider>,
  );

  let warned = false;
  const place = () => {
    const field = document.querySelector(SEARCH_INPUT_SELECTOR)?.closest(SEARCH_FIELD_SELECTOR);
    const bar = field?.parentElement;
    if (field && bar) {
      if (host.parentElement !== bar || host.previousElementSibling !== field)
        bar.insertBefore(host, field.nextSibling);
      placementStore.set('sidebar');
      return;
    }
    host.remove();
    placementStore.set('toolbar');
    if (!warned && document.querySelector(SIDEBAR_TREE_SELECTOR)) {
      warned = true;
      console.warn(
        `[ds-sidebar-mode] Поле поиска сайдбара (${SEARCH_INPUT_SELECTOR} → ${SEARCH_FIELD_SELECTOR}) не найдено, ` +
          'переключатель «по алфавиту / по категориям» перенесён в тулбар. Вероятно, изменилась разметка Storybook.',
      );
    }
  };

  let scheduled = false;
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      place();
    });
  };

  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  place();
}
