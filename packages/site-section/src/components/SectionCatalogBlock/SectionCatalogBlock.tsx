import { useAdaptiveLayout } from '@ds/adaptive';
import { WithSupportProps } from '@ds/utils';
import { ReactNode, useId } from 'react';

import { CATALOG_TEST_IDS, TEST_IDS } from '../../constants';
import { CatalogAction, SectionCatalogFilter, SectionCatalogList } from '../../helperComponents';
import { siteSectionLocale } from '../../locale';
import { getNestedHeadingTag } from '../../utils';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import styles from './styles.module.scss';
import { CategoryElementItem, ProductCategory, SectionCatalogAction } from './types';

export type SectionCatalogBlockProps = WithSupportProps<
  Pick<
    SectionBasicProps,
    'container' | 'background' | 'containerBackground' | 'title' | 'description' | 'titleTag' | 'id' | 'className'
  > & {
    /** Категории в фильтре, в порядке отображения. */
    categories: ProductCategory[];
    /** Категория, содержимое которой нужно показать. Обновляйте её при выборе в фильтре; секция сама выбор не хранит. */
    selectedCategory?: ProductCategory;
    /** Вызывается при выборе категории в фильтре. Получает её id; в ответ передайте новую selectedCategory. */
    onCategorySelect?(category: string): void;
    /** Показывает фильтр категорий. По умолчанию true. */
    showFilter?: boolean;
    /** Содержимое вместо пустого списка. Если не задано, показывается текст «Ничего не найдено» на выбранном языке. */
    emptyState?: ReactNode;
    /** Дополнительное содержимое под группами карточек. */
    bottomContent?: ReactNode;
    /** Отображает карточку вместо стандартной. Получает данные элемента каталога. */
    renderItem?(item: CategoryElementItem): ReactNode;
    /** Вызывается при выборе карточки или дополнительной ссылки. Например, чтобы закрыть меню. */
    onClickForClose?(): void;
    /** Дополнительные ссылки: под фильтром на компьютере и под списком карточек на планшете и телефоне. */
    footer?: SectionCatalogAction[];
  }
>;

export function SectionCatalogBlock({
  categories,
  selectedCategory,
  onCategorySelect,
  showFilter = true,
  emptyState,
  bottomContent,
  renderItem,
  onClickForClose,
  footer,
  className,
  titleTag = 'h2',
  ...props
}: SectionCatalogBlockProps) {
  const { layoutType } = useAdaptiveLayout();
  const { t } = siteSectionLocale.useTranslations();
  const panelId = useId();
  const hasFilter = showFilter && categories.length > 0;
  const layoutProps = { 'data-layout-type': layoutType, 'data-with-filter': hasFilter || undefined };
  const filterItems = categories.map(({ id, label, disabled }) => ({
    'data-test-id': TEST_IDS.categoryTab(id),
    value: id,
    label,
    disabled,
    'aria-controls': panelId,
  }));

  return (
    <SectionBasic
      {...props}
      titleTag={titleTag}
      className={className}
      data-test-id={props['data-test-id'] ?? CATALOG_TEST_IDS.root}
    >
      <div className={styles.content} {...layoutProps}>
        {hasFilter && (
          <div className={styles.filter} {...layoutProps}>
            <SectionCatalogFilter
              data-test-id={CATALOG_TEST_IDS.filter}
              items={filterItems}
              value={selectedCategory?.id ?? ''}
              onChange={onCategorySelect}
            />
          </div>
        )}
        <div
          id={panelId}
          role={hasFilter ? 'tabpanel' : undefined}
          aria-label={hasFilter ? (selectedCategory?.label ?? t('catalogEmpty')) : undefined}
          tabIndex={hasFilter ? 0 : undefined}
          className={styles.body}
          {...layoutProps}
        >
          <SectionCatalogList
            data-test-id={CATALOG_TEST_IDS.list}
            title={selectedCategory?.label}
            titleTag={getNestedHeadingTag(titleTag)}
            list={selectedCategory?.list ?? []}
            renderItem={renderItem}
            emptyState={emptyState ?? t('catalogEmpty')}
            onClickForClose={onClickForClose}
          >
            {bottomContent}
          </SectionCatalogList>
        </div>
        {footer && footer.length > 0 && (
          <div className={styles.links} {...layoutProps} data-test-id={CATALOG_TEST_IDS.links}>
            {footer.map((link, index) => (
              <CatalogAction key={`${link.label}-${index}`} {...link} onClickForClose={onClickForClose} />
            ))}
          </div>
        )}
      </div>
    </SectionBasic>
  );
}
