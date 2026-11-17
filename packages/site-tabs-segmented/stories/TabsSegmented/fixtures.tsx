import { PlaceholderSVG } from '@ds/icons/interface/system';
import { TabsSegmentedItem, VerticalTabsSegmentedItem } from '@ds/site-tabs-segmented';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { ReactNode } from 'react';

import styles from './styles.module.scss';
import { TEST_IDS } from './testIds';

function item(value: string, label: string, extra?: Partial<TabsSegmentedItem>): TabsSegmentedItem {
  return { value, label, 'data-test-id': `${TEST_IDS.itemPrefix}-${value}`, ...extra };
}

// Иконка, описание и ссылка видны только у orientation=vertical; horizontal их не рендерит.
const ICON = <PlaceholderSVG />;
const DESCRIPTION = 'Виртуальные машины, сети и хранилища для запуска сервисов в облаке.';
const LINK = { href: '#details' };

export const ITEMS: TabsSegmentedItem[] = [
  item('infrastructure', 'Инфраструктура'),
  item('data', 'Данные'),
  item('ai', 'Искусственный интеллект'),
];

/** Вкладки с иконкой, описанием и ссылкой — полный вид вертикальной вкладки. */
function withDetails(tab: TabsSegmentedItem): VerticalTabsSegmentedItem {
  return {
    ...tab,
    icon: ICON,
    description: DESCRIPTION,
    link: LINK,
  };
}

export const RICH_ITEMS = ITEMS.map(withDetails);

export const MANY_ITEMS: TabsSegmentedItem[] = [
  ...ITEMS,
  item('security', 'Безопасность'),
  item('network', 'Сеть'),
  item('support', 'Поддержка'),
];

export const MANY_VERTICAL_ITEMS = MANY_ITEMS.map(withDetails);

export const ITEMS_WITH_DISABLED: TabsSegmentedItem[] = [...ITEMS, item('archive', 'Архив', { disabled: true })];

/** Длинные подписи и описание без ссылки — перенос текста в вертикальной вкладке. */
export const LONG_ITEMS: VerticalTabsSegmentedItem[] = [
  {
    ...item('migration', 'Миграция инфраструктуры в облако без остановки сервисов'),
    description: 'Перенос виртуальных машин, баз данных и файловых хранилищ с минимальным простоем.',
  },
  item('backup', 'Резервное копирование и восстановление после сбоев'),
];

/** Тёмная подложка для appearance=onAccent — аналог `onAccentBackdrop` в Figma. */
export function AccentBackdrop({ children }: { children: ReactNode }) {
  return (
    <ChildThemeProvider value={{ colorScheme: COLOR_SCHEME.Dark }} className={styles.backdrop}>
      {children}
    </ChildThemeProvider>
  );
}
