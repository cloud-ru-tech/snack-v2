import { useAdaptiveLayout } from '@ds/adaptive';
import { Carousel } from '@ds/carousel';
import { CardRelation, CardRelationProps } from '@ds/site-cards';
import { Skeleton } from '@ds/skeleton';
import { WithSupportProps } from '@ds/utils';
import { useEffect, useState } from 'react';

import { getNestedHeadingTag, isDesktopLayout } from '../../utils';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { CAROUSEL_GAP, RELATIONS_TEST_IDS, VISIBLE_CARDS } from './constants';
import styles from './styles.module.scss';

export type SectionRelationsCarouselItem = CardRelationProps & {
  /** Уникальный идентификатор материала. */
  id: string;
};

export type SectionRelationsCarouselProps = WithSupportProps<
  Pick<
    SectionBasicProps,
    'title' | 'titleTag' | 'container' | 'background' | 'containerBackground' | 'id' | 'className'
  > & {
    /** Материалы в порядке показа. После загрузки пустой массив скрывает секцию. */
    items: SectionRelationsCarouselItem[];
    /** Показывает скелетоны до появления первых материалов. */
    loading?: boolean;
  }
>;

/** Карусель связанных мероприятий, статей и курсов. */
export function SectionRelationsCarousel({
  items,
  loading = false,
  titleTag = 'h2',
  'data-test-id': dataTestId = RELATIONS_TEST_IDS.root,
  ...sectionProps
}: SectionRelationsCarouselProps) {
  const { layoutType } = useAdaptiveLayout();
  const showItems = VISIBLE_CARDS[layoutType];

  const [requestedPage, setPage] = useState(0);
  const lastPage = Math.max(0, items.length - showItems);
  const page = Math.min(requestedPage, lastPage);

  const empty = items.length === 0;

  useEffect(() => {
    if (requestedPage > lastPage) {
      setPage(lastPage);
    }
  }, [lastPage, requestedPage]);

  if (empty && !loading) {
    return null;
  }

  const hasMore = items.length > showItems;
  const desktop = isDesktopLayout(layoutType);
  const cardTitleTag = getNestedHeadingTag(titleTag);

  return (
    <SectionBasic
      {...sectionProps}
      titleTag={titleTag}
      aria-busy={loading || sectionProps['aria-busy']}
      data-test-id={dataTestId}
    >
      {empty ? (
        <div className={styles.skeletons} data-compact={!desktop || undefined} aria-hidden>
          {Array.from({ length: showItems }, (_, index) => (
            <Skeleton key={index} loading className={styles.skeleton} data-test-id={RELATIONS_TEST_IDS.skeleton} />
          ))}
        </div>
      ) : (
        <Carousel
          className={styles.carousel}
          state={{ page, onChange: setPage }}
          showItems={showItems}
          scrollBy={1}
          gap={CAROUSEL_GAP}
          arrows={hasMore && desktop}
          controlsVisibility='always'
          pagination={hasMore}
          infiniteScroll={hasMore}
          data-test-id={RELATIONS_TEST_IDS.carousel}
        >
          {items.map(({ id, ...card }, index) => {
            const hidden = index < page || index >= page + showItems;
            return (
              <div key={id} className={styles.slide} {...(hidden && { inert: '', 'aria-hidden': true })}>
                <CardRelation titleTag={cardTitleTag} {...card} />
              </div>
            );
          })}
        </Carousel>
      )}
    </SectionBasic>
  );
}
