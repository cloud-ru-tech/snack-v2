import { API_PreparedStoryIndex } from 'storybook/internal/types';
import { API } from 'storybook/manager-api';

import { toAlphabeticalIndex } from './alphabetical';
import { SIDEBAR_MODE, SidebarMode } from './constants';
import { setFolderIconNodes } from './folderIcons';
import {
  alphabeticalLevel,
  categoriesLevel,
  collapseSameNameComponent,
  PackageLevel,
  topLevelComponentNodeIds,
} from './packageFolders';
import { modeStore, writeMode } from './state';

/**
 * Сервер (индексатор в main.ts) всегда отдаёт дерево по категориям. Аддон перестраивает его
 * на клиенте: подменяет `title` и порядок записей индекса manager'а через `api.setIndex`.
 * - алфавитный режим — разделы-домены с плоским списком пакетов (alphabetical.ts);
 * - оба режима — пакет с одним одноимённым компонентом без дублирующего уровня, а узлы пакетов
 *   верхнего уровня с иконкой папки (packageFolders.ts, folderIcons.ts).
 * `id` записей не меняются, поэтому story ID, URL и e2e-хелперы одинаковы в обоих режимах;
 * preview продолжает видеть исходные title.
 */

type Derived = { index: API_PreparedStoryIndex; folderNodeIds: string[] };

function finalize(index: API_PreparedStoryIndex, level: PackageLevel): Derived {
  const collapsed = collapseSameNameComponent(index, level).index;
  return { index: collapsed, folderNodeIds: topLevelComponentNodeIds(collapsed, level) };
}

const TRANSFORMS: Record<SidebarMode, (source: API_PreparedStoryIndex) => Derived> = {
  [SIDEBAR_MODE.Alphabetical]: source => finalize(toAlphabeticalIndex(source), alphabeticalLevel),
  [SIDEBAR_MODE.Categories]: source => finalize(source, categoriesLevel),
};

/** Индексы, выставленные аддоном, → исходный (серверный) индекс, из которого они получены. */
const derivedToSource = new WeakMap<API_PreparedStoryIndex, API_PreparedStoryIndex>();
/** Мемо по режимам: исходный индекс → его версия (один объект на источник, без циклов setIndex). */
const derivedBySource: Record<SidebarMode, WeakMap<API_PreparedStoryIndex, Derived>> = {
  [SIDEBAR_MODE.Alphabetical]: new WeakMap(),
  [SIDEBAR_MODE.Categories]: new WeakMap(),
};

function derive(source: API_PreparedStoryIndex, mode: SidebarMode): Derived {
  const cached = derivedBySource[mode].get(source);
  if (cached) return cached;
  const derived = TRANSFORMS[mode](source);
  derivedBySource[mode].set(source, derived);
  if (derived.index !== source) derivedToSource.set(derived.index, source);
  return derived;
}

/** Приводит индекс manager'а к выбранному режиму. Идемпотентна: без изменений ничего не делает. */
export function syncIndex(api: API): void {
  const current = api.getIndex();
  if (!current) return;
  const source = derivedToSource.get(current) ?? current;
  const desired = derive(source, modeStore.get());
  setFolderIconNodes(desired.folderNodeIds);
  if (desired.index !== current) api.setIndex(desired.index);
}

/**
 * Manager заново выставляет исходный индекс асинхронно (загрузка index.json при HMR,
 * `SET_INDEX` от preview), поэтому после события режим применяется повторно в течение окна.
 */
export function syncAfterEvent(api: API, windowMs = 5000, stepMs = 100): void {
  let elapsed = 0;
  const timer = setInterval(() => {
    syncIndex(api);
    elapsed += stepMs;
    if (elapsed >= windowMs) clearInterval(timer);
  }, stepMs);
}

export function setMode(api: API, mode: SidebarMode): void {
  modeStore.set(mode);
  writeMode(mode);
  syncIndex(api);
}
