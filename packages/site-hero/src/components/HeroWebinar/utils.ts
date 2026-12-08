import { isBrowser } from '@ds/utils';
import { MouseEvent } from 'react';

const COUNT_KEYS = {
  speakers: { one: 'speakersOne', few: 'speakersFew', other: 'speakersOther' },
  registered: { one: 'registeredOne', few: 'registeredFew', other: 'registeredMany' },
} as const;

export function getCountKey(kind: keyof typeof COUNT_KEYS, lang: string, count: number) {
  const form = new Intl.PluralRules(lang).select(count);
  const keys = COUNT_KEYS[kind];

  if (form === 'one' || form === 'few') {
    return keys[form];
  }

  return keys.other;
}

export function stickyBottom(bar: HTMLDivElement) {
  return bar.offsetHeight + (parseFloat(getComputedStyle(bar).top) || 0);
}

export function offsetWebinarAnchor(event: MouseEvent<HTMLElement>, bar: HTMLDivElement | null) {
  if (!bar || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }

  const page = event.currentTarget.ownerDocument;
  const link = event.target instanceof Element ? event.target.closest('a') : null;

  if (!link?.hash || link.href.split('#')[0] !== page.URL.split('#')[0]) {
    return;
  }

  let id: string;

  try {
    id = decodeURIComponent(link.hash.slice(1));
  } catch {
    return;
  }

  const target = page.getElementById(id);

  if (!target) {
    return;
  }

  const inset = stickyBottom(bar);

  if ((parseFloat(getComputedStyle(target).scrollMarginTop) || 0) >= inset) {
    return;
  }

  // Учитываем высоту панели до стандартного перехода браузера по якорю.
  const previousMargin = target.style.scrollMarginTop;
  target.style.scrollMarginTop = `${inset}px`;

  if (isBrowser()) {
    window.requestAnimationFrame(() => {
      target.style.scrollMarginTop = previousMargin;
    });
  }
}

export function formatTimestamp(time: number) {
  const seconds = Number.isFinite(time) ? Math.floor(time) : 0;
  const minutes = Math.floor(seconds / 60);
  const remainder = String(seconds % 60).padStart(2, '0');

  return minutes < 60
    ? `${minutes}:${remainder}`
    : `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}:${remainder}`;
}
