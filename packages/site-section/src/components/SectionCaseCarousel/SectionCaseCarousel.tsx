import { useAdaptiveLayout } from '@ds/adaptive';
import { Carousel } from '@ds/carousel';
import { SECTION_TITLE_TAG } from '@ds/site-section-title';
import { Skeleton } from '@ds/skeleton';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { useEffect, useState } from 'react';

import { SECTION_BACKGROUND_FILL, SECTION_CONTAINER_BACKGROUND_TYPE } from '../../constants';
import { getNestedHeadingTag, isDesktopLayout } from '../../utils';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { CAROUSEL_GAP, CASE_CAROUSEL_TEST_IDS as TEST_IDS, VISIBLE_CARDS } from './constants';
import { CaseCard, CaseCarouselWrapper } from './helperComponents';
import styles from './styles.module.scss';
import { SectionCaseCarouselItem } from './types';

const CARD_THEME = { colorScheme: COLOR_SCHEME.Light };
const TRANSPARENT_CONTAINER = {
  type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg,
  fill: SECTION_BACKGROUND_FILL.Transparent,
} as const;

export type SectionCaseCarouselProps = WithSupportProps<
  Pick<
    SectionBasicProps,
    'title' | 'titleTag' | 'container' | 'background' | 'containerBackground' | 'id' | 'className'
  > & {
    /** Кейсы в порядке показа. После загрузки пустой список скрывает секцию. */
    items: SectionCaseCarouselItem[];
    /** Показывает скелетоны до загрузки первых кейсов. При обновлении сохраняет карточки на экране. */
    loading?: boolean;
  }
>;

/** Карусель кейсов клиентов со ссылками на страницы проектов. */
export function SectionCaseCarousel({
  items,
  loading = false,
  title,
  titleTag = SECTION_TITLE_TAG.H2,
  container,
  background,
  containerBackground = TRANSPARENT_CONTAINER,
  id,
  className,
  'data-test-id': dataTestId = TEST_IDS.root,
  ...rest
}: SectionCaseCarouselProps) {
  const { layoutType } = useAdaptiveLayout();
  const showItems = VISIBLE_CARDS[layoutType];
  const [requestedPage, setPage] = useState(0);
  const lastPage = Math.max(0, items.length - showItems);
  const page = Math.min(requestedPage, lastPage);

  useEffect(() => {
    if (requestedPage > lastPage) {
      setPage(lastPage);
    }
  }, [lastPage, requestedPage]);

  if (!items.length && !loading) {
    return null;
  }

  const hasMore = lastPage > 0;
  const cardTitleTag = title ? getNestedHeadingTag(titleTag) : titleTag;

  function renderCard(item: SectionCaseCarouselItem, index: number) {
    const hidden = index < page || index >= page + showItems;
    // React 18 передаёт inert как строку, а React 19 удаляет атрибут при пустой строке.
    const hiddenProps = hidden ? { inert: 'inert', 'aria-hidden': true } : undefined;

    return (
      <div key={item.id} className={styles.slide} {...hiddenProps}>
        <ChildThemeProvider value={CARD_THEME} className={styles.theme}>
          <CaseCard item={item} titleTag={cardTitleTag} />
        </ChildThemeProvider>
      </div>
    );
  }

  return (
    <SectionBasic
      id={id}
      container={container}
      background={background}
      containerBackground={containerBackground}
      className={cn(styles.root, className)}
      title={title}
      titleTag={titleTag}
      {...extractSupportProps(rest)}
      aria-busy={loading || rest['aria-busy']}
      data-test-id={dataTestId}
    >
      {items.length ? (
        <CaseCarouselWrapper>
          <Carousel
            className={styles.carousel}
            state={{ page, onChange: setPage }}
            showItems={showItems}
            swipe={hasMore}
            scrollBy={1}
            gap={CAROUSEL_GAP}
            arrows={hasMore && isDesktopLayout(layoutType)}
            controlsVisibility='always'
            pagination={hasMore}
            infiniteScroll={hasMore}
            data-test-id={TEST_IDS.carousel}
          >
            {items.map(renderCard)}
          </Carousel>
        </CaseCarouselWrapper>
      ) : (
        <div className={styles.skeletons} aria-hidden>
          {Array.from({ length: showItems }, (_, index) => (
            <Skeleton
              key={index}
              loading
              className={styles.skeleton}
              data-layout-type={layoutType}
              data-test-id={TEST_IDS.skeleton}
            />
          ))}
        </div>
      )}
    </SectionBasic>
  );
}
