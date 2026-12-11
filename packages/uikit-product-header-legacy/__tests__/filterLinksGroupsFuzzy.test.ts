import { describe, expect, it } from 'vitest';

import { filterLinksGroupsFuzzy } from '../src/components/MainMenu/utils/filterLinksGroupsFuzzy';

describe('filterLinksGroupsFuzzy', () => {
  it('should return every card sharing an alias once even when the label also matches', () => {
    const onClick = () => {};
    const postgres = { id: 'postgres', label: 'PostgreSQL', aliases: ['db'], onClick };
    const document = { id: 'document', label: 'DocumentDB', aliases: ['db'], onClick };
    const storage = { id: 'storage', label: 'Storage', aliases: [], onClick };
    const group = { id: 'catalog', label: { text: 'Каталог' }, items: [postgres, document, storage] };

    const result = filterLinksGroupsFuzzy('db', [group]);

    expect(result).toHaveLength(1);
    expect(result[0].items).toHaveLength(2);
    expect(result[0].items).toEqual(expect.arrayContaining([postgres, document]));
  });
});
