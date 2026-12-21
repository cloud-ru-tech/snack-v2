import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Carousel } from '@ds/carousel';
import { useLayoutEffect, WithSupportProps } from '@ds/utils';
import { useRef, useState } from 'react';

import { TEST_IDS } from '../../constants';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { CAROUSEL_GAP, getShowItems } from './constants';
import { ExpertCard } from './ExpertCard';
import { SectionExpert } from './types';

export type SectionExpertsProps = WithSupportProps<
  Pick<SectionBasicProps, 'container' | 'background' | 'containerBackground'> & {
    /** HTML-атрибут `id` секции — якорь для навигации по странице. */
    id?: string;
    /** Заголовок секции. */
    title: string;
    /** CSS-класс корня. */
    className?: string;
    /** Карточки экспертов. */
    items: SectionExpert[];
  }
>;

export function SectionExperts({ id, title, className, items, ...rest }: SectionExpertsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [showItems, setShowItems] = useState(1);
  const { layoutType } = useAdaptiveLayout();
  const isDesktop = layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.DesktopSmall;

  useLayoutEffect(() => {
    const node = trackRef.current;

    if (!node) {
      return;
    }

    const update = () => {
      const next = getShowItems(node.getBoundingClientRect().width);

      setShowItems(current => (current === next ? current : next));
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(node);

    return () => observer.disconnect();
  }, [items.length]);

  return (
    <SectionBasic
      id={id}
      title={title}
      className={className}
      {...rest}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.experts}
    >
      {items.length > 0 && (
        <div ref={trackRef}>
          <Carousel
            data-test-id={TEST_IDS.sectionExpertsCarousel}
            showItems={showItems}
            gap={`${CAROUSEL_GAP}px`}
            layoutPresets={{ [LAYOUT_TYPE.Tablet]: { arrows: false } }}
            arrows={isDesktop}
            pagination={items.length > showItems}
          >
            {items.map((item, index) => (
              <ExpertCard
                key={`${item.name}-${item.surname}-${index}`}
                {...item}
                data-test-id={`${TEST_IDS.expert}-${index}`}
              />
            ))}
          </Carousel>
        </div>
      )}
    </SectionBasic>
  );
}
