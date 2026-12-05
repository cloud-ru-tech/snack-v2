import { useAdaptiveLayout } from '@ds/adaptive';
import { SECTION_TITLE_TYPE } from '@ds/site-section-title';
import { COLOR_SCHEME } from '@ds/theme';
import cn from 'classnames';

import { CONTAINER, SECTION_BACKGROUND_FILL, SECTION_CONTAINER_BACKGROUND_TYPE } from '../../constants';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { BENEFITS_PROMO_TEST_IDS as TEST_IDS } from './constants';
import { BenefitsCardPromoDecor } from './helperComponents';
import styles from './styles.module.scss';
import { SectionCardsBenefitsPromoItem } from './types';

const CONTAINER_BACKGROUND = {
  type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg,
  fill: SECTION_BACKGROUND_FILL.NeutralBackground,
  theme: { colorScheme: COLOR_SCHEME.Dark },
} as const;

export type SectionCardsBenefitsPromoProps = Omit<SectionBasicProps, 'container' | 'children'> & {
  /** Ширина и отступы секции. По умолчанию new. */
  container?: SectionBasicProps['container'];
  /** HTML-тег заголовков карточек. По умолчанию h3. */
  itemTitleTag?: 'h3' | 'h4' | 'h5' | 'h6';
  /** Карточки в порядке отображения. При пустом списке сетка скрыта. */
  items: SectionCardsBenefitsPromoItem[];
};

export function SectionCardsBenefitsPromo({
  itemTitleTag = 'h3',
  items,
  className,
  moreButton,
  ...sectionProps
}: SectionCardsBenefitsPromoProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <SectionBasic
      container={CONTAINER.New}
      containerBackground={CONTAINER_BACKGROUND}
      titleType={SECTION_TITLE_TYPE.DescriptionUnderTitle}
      {...sectionProps}
      data-test-id={sectionProps['data-test-id'] ?? TEST_IDS.root}
      className={cn(styles.root, className)}
      moreButton={moreButton && { ...moreButton, className: cn(styles.moreButton, moreButton.className) }}
    >
      {items.length > 0 && (
        <div className={styles.cards} data-layout-type={layoutType} data-test-id={TEST_IDS.cards}>
          {items.map((item, index) => (
            <BenefitsCardPromoDecor key={`${item.title}-${index}`} {...item} titleTag={itemTitleTag} />
          ))}
        </div>
      )}
    </SectionBasic>
  );
}
