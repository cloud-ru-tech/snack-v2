import { expectTypeOf } from 'vitest';

import type { EntitiesTableProps, ServerTableProps, ToEntitiesTablePropsInput } from '../src';

type Item = { id: string };
type AllRows<T> = Extract<T, { toolbarCheckBoxMode: 'allRows' }>;
type Props = AllRows<ServerTableProps<Item>>;
type Selection = Props['rowSelection'];

// В allRows обязательны getRowId, управляемый выбор и оба счётчика.
expectTypeOf<undefined>().not.toMatchTypeOf<Props['getRowId']>();
expectTypeOf<{ enable: true; multiRow: true }>().not.toMatchTypeOf<Selection>();
expectTypeOf<Omit<Selection, 'totalCount'>>().not.toMatchTypeOf<Selection>();
expectTypeOf<Omit<Selection, 'selectedCount'>>().not.toMatchTypeOf<Selection>();

// Обе обёртки EntitiesTable сохраняют вариант allRows и его обязательные пропсы.
type RequiredProps = Pick<Props, 'getRowId' | 'rowSelection'>;
expectTypeOf<AllRows<EntitiesTableProps<Item>>>().not.toBeNever();
expectTypeOf<AllRows<ToEntitiesTablePropsInput<Item>>>().not.toBeNever();
expectTypeOf<AllRows<EntitiesTableProps<Item>>>().toMatchTypeOf<RequiredProps>();
expectTypeOf<AllRows<ToEntitiesTablePropsInput<Item>>>().toMatchTypeOf<RequiredProps>();
