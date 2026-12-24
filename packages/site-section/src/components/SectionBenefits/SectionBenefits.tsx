import { mergePresets, resolveByLayout, useAdaptiveLayout } from '@ds/adaptive';
import { APPEARANCE, Appearance } from '@ds/site-card-feature';
import { RichText } from '@ds/site-rich-text';
import { SIZE, TabsSegmented } from '@ds/site-tabs-segmented';
import { useValueControl, WithSupportProps } from '@ds/utils';
import { ReactNode, useEffect, useId } from 'react';

import { BENEFITS_TEST_IDS } from '../../constants';
import { SectionBenefitsContent } from '../../helperComponents/SectionBenefitsContent';
import { siteSectionLocale } from '../../locale';
import { isDesktopLayout } from '../../utils';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { SECTION_BENEFITS_LAYOUT_PRESETS } from './constants';
import { SectionBenefitsColumns, SectionBenefitsItem, SectionBenefitsLayoutPresets } from './types';

export type SectionBenefitsProps = WithSupportProps<
  Pick<
    SectionBasicProps,
    | 'container'
    | 'background'
    | 'containerBackground'
    | 'title'
    | 'description'
    | 'titleTag'
    | 'id'
    | 'className'
    | 'moreButton'
    | 'buttons'
    | 'titleType'
  > & {
    /** Массив `SectionBenefitsItem[]` в порядке отображения. Каждый элемент содержит id и содержимое CardFeature. */
    items: SectionBenefitsItem[];
    /** Сноска под карточками перед кнопками. Поддерживает HTML. */
    footnote?: string;
    /** Оформление всех карточек. По умолчанию filled с тёмной подложкой. Карточки plain используют тему контейнера. */
    appearance?: Appearance;
    /** Количество колонок на desktop и desktopSmall, по умолчанию 3. Допускаются значения от 1 до 4. */
    columns?: SectionBenefitsColumns;
    /** Количество колонок для отдельных раскладок. На tablet и mobile доступны 1 и 2, по умолчанию 2 и 1 соответственно. */
    layoutPresets?: SectionBenefitsLayoutPresets;
    /** Вкладки над карточками. Каждая содержит label и уникальное value. Без списка вкладки не отображаются. */
    tabBarItems?: SectionBasicProps['tabBarItems'];
    /** Выбранная вкладка. Используется вместе с onTabBarChange, если выбором управляет родительский компонент. */
    tabBarValue?: string;
    /** Вкладка, выбранная при первом показе без tabBarValue. По умолчанию — первая доступная вкладка. */
    defaultTabBarValue?: string;
    /** Получает value при выборе вкладки пользователем или автоматической замене недоступной вкладки. Родитель обновляет items. */
    onTabBarChange?(value: string): void;
    /** Содержимое вместо пустой сетки. По умолчанию — «Ничего не найдено» на выбранном языке. */
    emptyState?: ReactNode;
  }
>;

export function SectionBenefits({
  items,
  footnote,
  appearance = APPEARANCE.Filled,
  columns,
  layoutPresets,
  emptyState,
  tabBarItems,
  tabBarValue: tabBarValueProp,
  defaultTabBarValue,
  onTabBarChange,
  ...props
}: SectionBenefitsProps) {
  const { layoutType } = useAdaptiveLayout();
  const { t } = siteSectionLocale.useTranslations();
  const panelId = useId();

  const { columns: gridColumns } = resolveByLayout<{ columns: SectionBenefitsColumns }>({
    layoutType,
    base: { columns: 3 },
    presets: mergePresets(SECTION_BENEFITS_LAYOUT_PRESETS, layoutPresets),
    explicit: { columns },
  });
  const firstTab = tabBarItems?.find(item => !item.disabled);
  const [tabBarValue, setTabBarValue] = useValueControl<string>({
    value: tabBarValueProp,
    defaultValue: defaultTabBarValue ?? firstTab?.value,
    onChange: onTabBarChange,
  });

  const selectedTab = tabBarItems?.find(item => item.value === tabBarValue && !item.disabled) ?? firstTab;
  const selectedValue = selectedTab?.value;
  useEffect(() => {
    if (tabBarValueProp === undefined && selectedValue !== undefined && selectedValue !== tabBarValue) {
      setTabBarValue(selectedValue);
    }
  }, [tabBarValueProp, selectedValue, tabBarValue, setTabBarValue]);

  const hasTabs = Boolean(tabBarItems?.length);

  return (
    <SectionBasic {...props} data-test-id={props['data-test-id'] ?? BENEFITS_TEST_IDS.root}>
      {hasTabs && (
        <TabsSegmented
          items={tabBarItems?.map(item => ({ ...item, 'aria-controls': panelId })) ?? []}
          value={selectedValue}
          onChange={setTabBarValue}
          size={SIZE.L}
          wrap={isDesktopLayout(layoutType)}
          aria-label={t('benefitsCategories')}
          data-test-id={BENEFITS_TEST_IDS.tabs}
        />
      )}
      <SectionBenefitsContent
        items={items}
        appearance={appearance}
        columns={gridColumns}
        emptyState={emptyState ?? t('catalogEmpty')}
        panelId={panelId}
        tabLabel={hasTabs ? selectedTab?.label || t('benefitsCategories') : undefined}
      />
      {footnote && <RichText content={footnote} data-test-id={BENEFITS_TEST_IDS.footnote} />}
    </SectionBasic>
  );
}
