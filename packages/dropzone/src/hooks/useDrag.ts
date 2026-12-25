import { debounce } from '@ds/utils';
import { DragEventHandler, useCallback, useEffect, useMemo, useState } from 'react';

import { isFileDrag } from '../utils';

type UseDragResult = {
  events: Record<'onDragLeave' | 'onDragOver' | 'onDrop', DragEventHandler<HTMLElement>>;
  isOver: boolean;
};

export function useDrag(disabled: boolean): UseDragResult {
  const [isOver, setIsOver] = useState(false);

  const debouncedSetIsOver = useMemo(() => debounce(setIsOver, 5), []);

  const handleDragLeave = useCallback<DragEventHandler<HTMLElement>>(
    e => {
      if (!disabled) {
        e.preventDefault();
        debouncedSetIsOver(false);
      }
    },
    [debouncedSetIsOver, disabled],
  );

  const handleDragOver = useCallback<DragEventHandler<HTMLElement>>(
    e => {
      if (!disabled) {
        e.preventDefault();
        debouncedSetIsOver(isFileDrag(e.dataTransfer));
      }
    },
    [debouncedSetIsOver, disabled],
  );

  const handleDrop = useCallback<DragEventHandler<HTMLElement>>(
    e => {
      if (!disabled) {
        e.preventDefault();
        debouncedSetIsOver(false);
      }
    },
    [debouncedSetIsOver, disabled],
  );

  useEffect(() => () => debouncedSetIsOver.cancel(), [debouncedSetIsOver]);

  const events = { onDragLeave: handleDragLeave, onDragOver: handleDragOver, onDrop: handleDrop };

  return { events, isOver };
}
