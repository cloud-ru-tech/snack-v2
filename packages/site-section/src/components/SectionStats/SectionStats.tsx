import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { RichText } from '@ds/site-rich-text';
import { SIZE, Typography, TypographyProps, WEIGHT } from '@ds/typography';
import { extractSupportProps, WithSupportProps } from '@ds/utils';

import { TEST_IDS } from '../../constants';
import { StatItem } from '../../helperComponents';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { MAX_STAT_ITEMS } from './constants';
import styles from './styles.module.scss';

export type SectionStatsItem = {
  /** Заголовок пункта — отображаемое число. */
  title: string;
  /** Подзаголовок пункта — единица рядом с числом, например `%`. */
  subtitle?: string;
  /** Описание. */
  description: string;
};

export type SectionStatsProps = WithSupportProps<
  Pick<SectionBasicProps, 'container' | 'background' | 'containerBackground'> & {
    /** HTML-атрибут `id` секции — якорь для навигации по странице. */
    id?: string;
    /** Заголовок секции на карточке. */
    title?: string;
    /** Сноска под карточкой. Строки массива выводятся отдельными абзацами. Поддерживает HTML-разметку. */
    description?: string | string[];
    /** Пункты статистики. */
    items: SectionStatsItem[];
    /** CSS-класс корня. */
    className?: string;
  }
>;

const TITLE_PROPS: Record<string, Pick<TypographyProps, 'variant' | 'size'>> = {
  [LAYOUT_TYPE.Desktop]: { variant: 'display', size: SIZE.s },
  [LAYOUT_TYPE.DesktopSmall]: { variant: 'display', size: SIZE.s },
  [LAYOUT_TYPE.Tablet]: { variant: 'headline', size: SIZE.l },
  [LAYOUT_TYPE.Mobile]: { variant: 'headline', size: SIZE.m },
};

export function SectionStats({
  id,
  title,
  description,
  items,
  className,
  container,
  background,
  containerBackground,
  ...rest
}: SectionStatsProps) {
  const { layoutType } = useAdaptiveLayout();
  const visibleItems = items.slice(0, MAX_STAT_ITEMS);
  const titleProps = TITLE_PROPS[layoutType];
  const footnotes = (Array.isArray(description) ? description : [description]).filter(line => line?.trim());

  return (
    <SectionBasic
      id={id}
      className={className}
      container={container}
      background={background}
      containerBackground={containerBackground}
      {...extractSupportProps(rest)}
    >
      <div className={styles.content} data-layout-type={layoutType}>
        <div className={styles.card} data-layout-type={layoutType} data-count={visibleItems.length}>
          {title && (
            <Typography as='h2' weight={WEIGHT.thin} className={styles.title} {...titleProps}>
              {title}
            </Typography>
          )}
          <div className={styles.items}>
            {visibleItems.map((item, index) => (
              <StatItem
                key={index}
                title={item.title}
                subtitle={item.subtitle}
                description={item.description}
                layoutType={layoutType}
                data-test-id={`${TEST_IDS.statItem}-${index}`}
              />
            ))}
          </div>
        </div>
        {footnotes.length > 0 && (
          <div className={styles.footnote} data-attribute='no_search_index' data-test-id={TEST_IDS.statFootnote}>
            {footnotes.map((line, index) => (
              <RichText key={index} content={line} />
            ))}
          </div>
        )}
      </div>
    </SectionBasic>
  );
}
