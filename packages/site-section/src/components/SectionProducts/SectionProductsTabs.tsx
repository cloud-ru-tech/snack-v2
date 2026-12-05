import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { SIZE, TabsSegmented } from '@ds/site-tabs-segmented';
import { useCallback } from 'react';

import { PRODUCTS_TEST_IDS, TEST_IDS } from '../../constants';
import { siteSectionLocale } from '../../locale';
import { SectionProductsCategory } from './types';

type SectionProductsTabsProps = {
  /** Категории в порядке отображения вкладок. */
  categories: SectionProductsCategory[];
  /** Значение выбранной категории. */
  value?: string;
  /** Вызывается при выборе другой категории. Получает её value. */
  onChange(value: string): void;
  /** Показывает вкладки. При пустом списке категорий вкладки скрыты. */
  showTabs: boolean;
  /** HTML-идентификатор области с карточками, на которую ссылаются вкладки. */
  panelId: string;
};

export function SectionProductsTabs({ categories, value, onChange, showTabs, panelId }: SectionProductsTabsProps) {
  const { layoutType } = useAdaptiveLayout();
  const { t } = siteSectionLocale.useTranslations();

  const handleChange = useCallback(
    (next: string) => {
      if (next !== value) {
        onChange(next);
      }
    },
    [onChange, value],
  );

  if (!showTabs || categories.length === 0) {
    return null;
  }
  const items = categories.map(({ value, label, disabled }) => ({
    'data-test-id': TEST_IDS.categoryTab(value),
    value,
    label,
    disabled,
    'aria-controls': panelId,
  }));

  return (
    <TabsSegmented
      items={items}
      value={value}
      onChange={handleChange}
      size={SIZE.L}
      wrap={layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.DesktopSmall}
      aria-label={t('catalogCategories')}
      data-test-id={PRODUCTS_TEST_IDS.tabs}
    />
  );
}
