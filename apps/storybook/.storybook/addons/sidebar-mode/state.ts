import { useSyncExternalStore } from 'react';

import { DEFAULT_SIDEBAR_MODE, SIDEBAR_MODE, SidebarMode, STORAGE_KEY } from './constants';

type Listener = () => void;

/** Минимальное внешнее хранилище: значение + подписка, для `useSyncExternalStore`. */
function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<Listener>();
  return {
    get: () => value,
    set(next: T) {
      if (next === value) return;
      value = next;
      listeners.forEach(listener => listener());
    },
    subscribe(listener: Listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

function readMode(): SidebarMode {
  try {
    const stored = globalThis.localStorage?.getItem(STORAGE_KEY);
    return stored === SIDEBAR_MODE.Alphabetical || stored === SIDEBAR_MODE.Categories ? stored : DEFAULT_SIDEBAR_MODE;
  } catch {
    return DEFAULT_SIDEBAR_MODE;
  }
}

export function writeMode(mode: SidebarMode): void {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, mode);
  } catch {
    // localStorage недоступен (приватный режим, запрет политики) — режим живёт до перезагрузки.
  }
}

/** Выбранное представление сайдбара. */
export const modeStore = createStore<SidebarMode>(readMode());

/**
 * Где сейчас стоит переключатель: `sidebar` — у поля поиска, `toolbar` — запасное место,
 * когда поле поиска не найдено (сайдбар скрыт или Storybook поменял разметку).
 */
export type Placement = 'sidebar' | 'toolbar';
export const placementStore = createStore<Placement>('toolbar');

export function useStoreValue<T>(store: ReturnType<typeof createStore<T>>): T {
  return useSyncExternalStore(store.subscribe, store.get);
}
