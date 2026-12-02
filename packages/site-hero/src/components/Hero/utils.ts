const NAVIGATION_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);

/** База нужна только для проверки относительных ссылок. В DOM передаётся исходный адрес. */
export function isAllowedHref(href: string): boolean {
  try {
    const url = new URL(href, 'https://example.invalid/');
    return NAVIGATION_PROTOCOLS.has(url.protocol);
  } catch {
    return false;
  }
}
