import { useAdaptiveLayout } from '@ds/adaptive';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';

import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { type CardLeadingProps, SectionLeadingContent } from './components';
import { BACKGROUND_BY_COLOR, CONTAINER_BACKGROUND, LEADING_TEST_IDS as TEST_IDS, SECTION_COLORS } from './constants';
import styles from './styles.module.scss';
import { CardLeadingItem, SectionColor } from './types';

export type SectionLeadingProps = WithSupportProps<
  Pick<
    SectionBasicProps,
    'id' | 'className' | 'container' | 'title' | 'description' | 'titleTag' | 'titleType' | 'moreButton'
  > & {
    /** Фон секции. Нейтральные варианты следуют теме страницы, graphite-accent-default задаёт тёмную тему. По умолчанию neutral-background1-level. */
    backgroundColor?: SectionColor;
    /** HTML-тег заголовков карточек. По умолчанию h3. */
    itemTitleTag?: CardLeadingProps['titleTag'];
    /** Массив `CardLeadingItem[]` в порядке отображения. Секция показывает первые три карточки. При пустом массиве карточки скрыты. */
    items: CardLeadingItem[];
    /** Сноска под карточками, например название источника исследования. */
    footerDescription?: string;
  }
>;

export function SectionLeading({
  id,
  container,
  title,
  description,
  titleTag,
  titleType,
  itemTitleTag = 'h3',
  backgroundColor = SECTION_COLORS.NeutralBackground1Level,
  items,
  footerDescription,
  moreButton,
  className,
  ...rest
}: SectionLeadingProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <SectionBasic
      id={id}
      className={cn(styles.root, className)}
      container={container}
      background={BACKGROUND_BY_COLOR[backgroundColor]}
      containerBackground={CONTAINER_BACKGROUND}
      title={title}
      description={description}
      titleTag={titleTag}
      titleType={titleType}
      moreButton={moreButton}
      data-section-background={backgroundColor}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.root}
    >
      {(items.length > 0 || footerDescription) && (
        <div className={styles.content} data-layout-type={layoutType}>
          <SectionLeadingContent items={items} titleTag={itemTitleTag} />
          {footerDescription && (
            <p className={styles.footnote} data-test-id={TEST_IDS.footnote}>
              {footerDescription}
            </p>
          )}
        </div>
      )}
    </SectionBasic>
  );
}
