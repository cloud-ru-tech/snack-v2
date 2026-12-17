import { ListProps } from '@ds/list';
import { useUncontrolledProp } from '@ds/utils';
import { useCallback } from 'react';

import { SidebarItem } from '../types';

export function useSidebarCollapse(collapse?: ListProps['collapse']) {
  const [expanded, setExpanded] = useUncontrolledProp(
    collapse?.value,
    collapse?.defaultValue ?? [],
    collapse?.onChange,
  );

  const expandParents = useCallback(
    (parents: SidebarItem['id'][]) => {
      const missing = parents.filter(id => !expanded.includes(id));
      if (missing.length) setExpanded([...expanded, ...missing]);
    },
    [expanded, setExpanded],
  );

  if (collapse?.value !== undefined) return { defaultCollapse: collapse };

  return {
    defaultCollapse: { ...collapse, value: expanded, onChange: setExpanded },
    expandParents,
  };
}
