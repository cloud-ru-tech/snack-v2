import { useAdaptiveLayout } from '@ds/adaptive';
import { ReactNode } from 'react';

import { CategoryElement, CategoryElementItem } from '../../components';
import { CATALOG_TEST_IDS } from '../../constants';
import { getNestedHeadingTag } from '../../utils';
import { CatalogAction } from '../CatalogAction';
import { CatalogCard } from '../CatalogCard';
import styles from './styles.module.scss';
import { getVisibleCatalogItems } from './utils';

export type CatalogGroupProps = {
  /** Карточки группы, её заголовок, ограничение количества и ссылка или кнопка «Ещё». */
  group: CategoryElement;
  /** HTML-тег заголовка группы. */
  titleTag: ReturnType<typeof getNestedHeadingTag>;
  /** Вызывается при выборе карточки или дополнительной ссылки. Например, чтобы закрыть меню. */
  onClickForClose?(): void;
  /** Отображает карточку вместо стандартной. Получает данные элемента каталога. */
  renderItem?(item: CategoryElementItem): ReactNode;
};

export function CatalogGroup({ group, titleTag: TitleTag, onClickForClose, renderItem }: CatalogGroupProps) {
  const { layoutType } = useAdaptiveLayout();
  const items = getVisibleCatalogItems(group);
  const moreButton = group.moreButton;

  return (
    <div className={styles.group} data-layout-type={layoutType} data-test-id={`${CATALOG_TEST_IDS.group}-${group.id}`}>
      <div className={styles.header} data-with-action={Boolean(moreButton) || undefined}>
        <TitleTag className={styles.title} data-with-action={Boolean(moreButton) || undefined}>
          {group.title}
        </TitleTag>
        {moreButton && (
          <CatalogAction
            {...moreButton}
            className={styles.moreButton}
            data-test-id={moreButton['data-test-id'] ?? `${CATALOG_TEST_IDS.moreButton}-${group.id}`}
            onClickForClose={onClickForClose}
          />
        )}
      </div>
      <div className={styles.grid} data-layout-type={layoutType}>
        {items.map((item, index) => (
          <div className={styles.cell} key={item.id ?? `${item.href ?? item.title}-${index}`}>
            {renderItem ? renderItem(item) : <CatalogCard item={item} onClickForClose={onClickForClose} />}
          </div>
        ))}
      </div>
    </div>
  );
}
