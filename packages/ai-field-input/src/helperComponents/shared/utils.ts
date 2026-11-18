import { MutableRefObject, Ref } from 'react';

/** Записывает узел в ref любого вида: колбэк или объект. */
export function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') {
    ref(node);
  } else if (ref) {
    (ref as MutableRefObject<T | null>).current = node;
  }
}
