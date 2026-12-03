import { useEffect } from 'react';
import { SET_INDEX, STORY_INDEX_INVALIDATED } from 'storybook/internal/core-events';
import { addons, types, useStorybookApi, useStorybookState } from 'storybook/manager-api';

import { ADDON_ID, TOOL_ID } from './constants';
import { syncAfterEvent, syncIndex } from './indexSync';
import { ModeButton } from './ModeButton';
import { mountSidebarSlot } from './sidebarSlot';
import { modeStore, placementStore, useStoreValue } from './state';

/**
 * Переключатель представления сайдбара: разделы-домены с плоским алфавитным списком пакетов
 * либо домен → категория → пакет. Кнопка стоит у поля поиска (sidebarSlot.tsx), в тулбар
 * уходит только запасным вариантом, когда поле поиска не найдено.
 */

/**
 * Запасное место кнопки. Пока кнопка у поиска — рендерит пустоту, но остаётся смонтированным
 * и сверяет индекс с режимом при каждой его смене (страховка к событийной синхронизации).
 */
function ToolbarFallback() {
  const api = useStorybookApi();
  const { internal_index: index } = useStorybookState();
  const placement = useStoreValue(placementStore);
  const mode = useStoreValue(modeStore);

  useEffect(() => {
    syncIndex(api);
  }, [api, index, mode]);

  return placement === 'toolbar' ? <ModeButton api={api} placement='toolbar' /> : null;
}

addons.register(ADDON_ID, api => {
  api.on(SET_INDEX, () => syncAfterEvent(api));
  api.on(STORY_INDEX_INVALIDATED, () => syncAfterEvent(api));
  // Первичный индекс manager загружает сам (fetch index.json) — он ожидается в том же окне.
  syncAfterEvent(api, 15000);

  mountSidebarSlot(api);

  addons.add(TOOL_ID, {
    type: types.TOOL,
    title: 'Сайдбар: по алфавиту / по категориям',
    render: () => <ToolbarFallback />,
  });
});
