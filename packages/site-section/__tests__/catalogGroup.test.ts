import { describe, expect, it } from 'vitest';

import { CategoryElement } from '../src';
import { getVisibleCatalogItems } from '../src/helperComponents/CatalogGroup/utils';

const GROUP: CategoryElement = {
  id: 'products',
  label: 'сервисы',
  title: 'Сервисы',
  items: [{ title: 'Первый' }, { title: 'Второй' }, { title: 'Третий' }],
};

describe('catalog group items', () => {
  it('keeps all items when the legacy limit is absent or zero', () => {
    expect(getVisibleCatalogItems(GROUP)).toEqual(GROUP.items);
    expect(getVisibleCatalogItems({ ...GROUP, maxLength: 0 })).toEqual(GROUP.items);
  });

  it('limits visible items without changing the original data', () => {
    expect(getVisibleCatalogItems({ ...GROUP, maxLength: 2 })).toEqual(GROUP.items.slice(0, 2));
    expect(GROUP.items).toHaveLength(3);
  });

  it('preserves legacy index comparisons for fractional and negative limits', () => {
    expect(getVisibleCatalogItems({ ...GROUP, maxLength: 1.5 })).toEqual(GROUP.items.slice(0, 2));
    expect(getVisibleCatalogItems({ ...GROUP, maxLength: -1 })).toEqual([]);
  });
});
