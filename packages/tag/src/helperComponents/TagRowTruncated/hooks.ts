import { useEffect, useRef, useState } from 'react';

import { Size, TagRowItemInner } from '../../types';
import { getGapWidth } from './utils';

type TagRowMeasurements = {
  maxWidth: number;
  moreButtonWidth: number;
  gapWidth: number;
  measuredTags: { item: TagRowItemInner; width: number }[];
};

export function useTagRowMeasurements(items: TagRowItemInner[], size: Size) {
  const rowRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [measurements, setMeasurements] = useState<TagRowMeasurements>();

  useEffect(() => {
    const row = rowRef.current;
    const button = buttonRef.current;
    if (!row || !button) return;

    const tags = Array.from(row.children);
    const elements = [row, button, ...tags];
    const widths = new Map<Element, number>();
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        widths.set(entry.target, entry.borderBoxSize[0].inlineSize);
      }
      const maxWidth = widths.get(row);
      const moreButtonWidth = widths.get(button);
      if (!maxWidth || moreButtonWidth === undefined || widths.size < elements.length) return;

      setMeasurements({
        maxWidth,
        moreButtonWidth,
        gapWidth: getGapWidth(row),
        measuredTags: items.map((item, index) => ({ item, width: widths.get(tags[index]) ?? 0 })),
      });
    });

    elements.forEach(element => observer.observe(element, { box: 'border-box' }));
    return () => observer.disconnect();
  }, [items, size]);

  return { rowRef, buttonRef, measurements };
}
