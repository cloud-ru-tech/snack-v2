import { useAdaptiveLayout } from '@ds/adaptive';
import { CtaAccentCard } from '@ds/site-cta-accent-card';
import { ReactNode } from 'react';

import { SectionProductsCategory, SectionProductsPromo } from '../../components';
import { PRODUCTS_TEST_IDS } from '../../constants';
import { getNestedHeadingTag, isDesktopLayout } from '../../utils';
import { ProductCard } from '../ProductCard';
import { ProductFeaturedCard } from '../ProductFeaturedCard';
import { FIRST_ROW_PRODUCT_COUNT } from './constants';
import styles from './styles.module.scss';

type SectionProductsGridProps = {
  /** Категория, карточки которой нужно показать. */
  category?: SectionProductsCategory;
  /** Акцентная карточка рядом с продуктами. */
  promo?: SectionProductsPromo;
  /** Содержимое вместо списка, если в категории нет продуктов. */
  emptyState: ReactNode;
  /** HTML-идентификатор области с карточками для связи с вкладками. */
  panelId: string;
  /** Связывает область карточек с вкладками через роль tabpanel и aria-label. */
  hasTabs: boolean;
  /** HTML-тег заголовка выделенного продукта, следующий за заголовком секции. */
  featuredTitleTag: ReturnType<typeof getNestedHeadingTag>;
};

function renderProduct(item: SectionProductsCategory['items'][number]) {
  return <ProductCard key={item.id} {...item} />;
}

export function SectionProductsGrid({
  category,
  promo,
  emptyState,
  panelId,
  hasTabs,
  featuredTitleTag,
}: SectionProductsGridProps) {
  const { layoutType } = useAdaptiveLayout();
  const items = category?.items ?? [];
  const featured = category?.featured;
  const hasProducts = items.length > 0 || Boolean(featured);
  const promoBeforeFeatured = isDesktopLayout(layoutType) && Boolean(featured);
  const promoCard = promo && (
    <div className={styles.promo} data-layout-type={layoutType} data-with-featured={Boolean(featured) || undefined}>
      <CtaAccentCard {...promo} data-test-id={promo['data-test-id'] ?? PRODUCTS_TEST_IDS.promo} />
    </div>
  );

  return (
    <div
      id={panelId}
      role={hasTabs && category ? 'tabpanel' : undefined}
      aria-label={hasTabs ? category?.label : undefined}
      tabIndex={hasTabs && category ? 0 : undefined}
      className={styles.grid}
      data-layout-type={layoutType}
      data-test-id={PRODUCTS_TEST_IDS.content}
    >
      {hasProducts ? (
        <>
          {items.slice(0, FIRST_ROW_PRODUCT_COUNT).map(renderProduct)}
          {promoBeforeFeatured && promoCard}
          {featured && (
            <div
              key={category?.value}
              className={styles.featured}
              data-layout-type={layoutType}
              data-with-promo={Boolean(promo) || undefined}
            >
              <ProductFeaturedCard {...featured} titleTag={featuredTitleTag} />
            </div>
          )}
          {items.slice(FIRST_ROW_PRODUCT_COUNT).map(renderProduct)}
        </>
      ) : (
        <div className={styles.empty}>{emptyState}</div>
      )}
      {!promoBeforeFeatured && promoCard}
    </div>
  );
}
