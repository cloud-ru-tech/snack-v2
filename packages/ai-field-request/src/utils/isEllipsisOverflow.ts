export function isEllipsisOverflow(element: Element | null): boolean {
  return (
    element instanceof HTMLElement &&
    (element.offsetHeight < element.scrollHeight || element.offsetWidth < element.scrollWidth)
  );
}
