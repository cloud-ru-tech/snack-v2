import { useValueControl, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode, useCallback, useId } from 'react';

import { PRODUCTS_TEST_IDS } from '../../constants';
import { SectionProductsGrid } from '../../helperComponents/SectionProductsGrid';
import { siteSectionLocale } from '../../locale';
import { getNestedHeadingTag } from '../../utils';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { SectionProductsTabs } from './SectionProductsTabs';
import styles from './styles.module.scss';
import { SectionProductsCategory, SectionProductsPromo } from './types';

export type SectionProductsProps = WithSupportProps<
  Pick<
    SectionBasicProps,
    'container' | 'background' | 'containerBackground' | 'title' | 'description' | 'titleTag' | 'id' | 'className'
  > & {
    /** Категории продуктов в порядке отображения вкладок. Каждая категория содержит обычные карточки и может содержать большую. */
    categories: SectionProductsCategory[];
    /** Значение выбранной категории. Передавайте вместе с onChange, если выбором управляет родительский компонент. */
    value?: string;
    /** Категория, выбранная при первом показе, если не задан value. По умолчанию выбирается первая доступная категория. */
    defaultValue?: string;
    /** Вызывается при выборе другой категории. Получает её value. */
    onChange?(value: string): void;
    /** Показывает вкладки категорий. По умолчанию true. */
    showTabs?: boolean;
    /** Акцентная карточка: рядом с большой карточкой продукта на компьютере и под продуктами на планшете и телефоне. */
    promo?: SectionProductsPromo;
    /** Содержимое вместо пустого списка продуктов. Если не задано, показывается текст «Ничего не найдено» на выбранном языке. */
    emptyState?: ReactNode;
  }
>;

export function SectionProducts({
  categories,
  value: valueProp,
  defaultValue,
  onChange,
  showTabs = true,
  promo,
  emptyState,
  titleTag = 'h2',
  ...props
}: SectionProductsProps) {
  const { t } = siteSectionLocale.useTranslations();
  const panelId = useId();
  const firstAvailable = categories.find(category => !category.disabled);
  const [value, setValue] = useValueControl<string | undefined>({
    value: valueProp,
    defaultValue: defaultValue ?? firstAvailable?.value,
  });
  const selectedCategory =
    categories.find(category => category.value === value && !category.disabled) ?? firstAvailable;
  const hasTabs = showTabs && categories.length > 0;

  if (valueProp === undefined && value !== selectedCategory?.value) {
    setValue(selectedCategory?.value);
  }

  const handleChange = useCallback(
    (nextValue: string) => {
      setValue(nextValue);
      onChange?.(nextValue);
    },
    [onChange, setValue],
  );

  return (
    <SectionBasic
      {...props}
      titleTag={titleTag}
      className={cn(styles.section, props.className)}
      data-test-id={props['data-test-id'] ?? PRODUCTS_TEST_IDS.root}
    >
      <SectionProductsTabs
        categories={categories}
        value={selectedCategory?.value}
        onChange={handleChange}
        showTabs={showTabs}
        panelId={panelId}
      />
      <SectionProductsGrid
        category={selectedCategory}
        promo={promo}
        emptyState={emptyState ?? t('catalogEmpty')}
        panelId={panelId}
        hasTabs={hasTabs}
        featuredTitleTag={getNestedHeadingTag(titleTag)}
      />
    </SectionBasic>
  );
}
