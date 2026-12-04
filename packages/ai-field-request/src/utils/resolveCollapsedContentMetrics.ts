export type CollapsedContentMetrics = {
  maxHeightPx: number;
  maxLines: number;
};

export function resolveCollapsedContentMetrics(element: HTMLElement, maxHeight: number): CollapsedContentMetrics {
  const lineHeight = parseFloat(getComputedStyle(element).lineHeight);

  if (!Number.isFinite(lineHeight) || lineHeight <= 0) {
    return { maxHeightPx: maxHeight, maxLines: 1 };
  }

  const maxLines = Math.max(1, Math.floor(maxHeight / lineHeight));

  return {
    maxHeightPx: Math.min(maxHeight, maxLines * lineHeight),
    maxLines,
  };
}
