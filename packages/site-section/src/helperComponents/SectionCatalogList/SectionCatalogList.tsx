import { useAdaptiveLayout } from '@ds/adaptive';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode } from 'react';

import { CategoryElement, CategoryElementItem } from '../../components';
import { CATALOG_TEST_IDS } from '../../constants';
import { getNestedHeadingTag } from '../../utils';
import { CatalogGroup } from '../CatalogGroup';
import styles from './styles.module.scss';

export type SectionCatalogListProps = WithSupportProps<{
  /** Заголовок выбранной категории или результатов поиска. */
  title?: string;
  /** HTML-тег заголовка категории. По умолчанию h3; заголовки групп получают следующий уровень. */
  titleTag?: ReturnType<typeof getNestedHeadingTag>;
  /** Группы карточек. Группы без элементов не выводятся. */
  list: CategoryElement[];
  /** Вызывается при выборе карточки или дополнительной ссылки. Например, чтобы закрыть меню. */
  onClickForClose?(): void;
  /** Отображает карточку вместо стандартной. Получает данные элемента каталога. */
  renderItem?(item: CategoryElementItem): ReactNode;
  /** Содержимое вместо списка, если ни в одной группе нет карточек. */
  emptyState?: ReactNode;
  /** Дополнительное содержимое после групп карточек. */
  children?: ReactNode;
  /** CSS-класс корневого элемента. */
  className?: string;
}>;

export function SectionCatalogList({
  title,
  titleTag: TitleTag = 'h3',
  list,
  onClickForClose,
  renderItem,
  emptyState,
  children,
  className,
  ...rest
}: SectionCatalogListProps) {
  const { layoutType } = useAdaptiveLayout();

  const visibleGroups = list.filter(group => group.items.length > 0);
  const groupTitleTag = getNestedHeadingTag(TitleTag);

  return (
    <div
      className={cn(styles.list, className)}
      data-layout-type={layoutType}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? CATALOG_TEST_IDS.list}
    >
      {title && (
        <div className={styles.categoryHeader} data-layout-type={layoutType}>
          <TitleTag
            className={styles.categoryTitle}
            data-layout-type={layoutType}
            data-test-id={CATALOG_TEST_IDS.categoryTitle}
          >
            {title}
          </TitleTag>
        </div>
      )}
      {visibleGroups.map(group => (
        <CatalogGroup
          key={group.id}
          group={group}
          titleTag={groupTitleTag}
          onClickForClose={onClickForClose}
          renderItem={renderItem}
        />
      ))}
      {visibleGroups.length === 0 && emptyState}
      {children}
    </div>
  );
}
