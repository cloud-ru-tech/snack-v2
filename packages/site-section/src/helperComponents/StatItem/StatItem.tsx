import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { RichText } from '@ds/site-rich-text';
import { SIZE, Typography, TypographySize, WEIGHT } from '@ds/typography';
import { DataTestIdProps } from '@ds/utils';

import { TEST_IDS } from '../../constants';
import styles from './styles.module.scss';

export type StatItemProps = DataTestIdProps & {
  /** Заголовок пункта — отображаемое число. */
  title: string;
  /** Подзаголовок пункта — единица рядом с числом, например `%`. */
  subtitle?: string;
  /** Описание. */
  description: string;
  /** Раскладка: от неё зависит размер подписи. */
  layoutType: LayoutType;
};

const CAPTION_SIZE: Record<LayoutType, TypographySize> = {
  [LAYOUT_TYPE.Desktop]: SIZE.l,
  [LAYOUT_TYPE.DesktopSmall]: SIZE.l,
  [LAYOUT_TYPE.Tablet]: SIZE.m,
  [LAYOUT_TYPE.Mobile]: SIZE.s,
};

export function StatItem({ title, subtitle, description, layoutType, 'data-test-id': dataTestId }: StatItemProps) {
  return (
    <div className={styles.item} data-test-id={dataTestId}>
      <div className={styles.valueRow}>
        <Typography
          data-test-id={TEST_IDS.statItemTypography}
          as='span'
          variant='display'
          size={SIZE.l}
          weight={WEIGHT.thin}
          className={styles.value}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            data-test-id={TEST_IDS.statItemUnitTypography}
            as='span'
            variant='headline'
            size={SIZE.s}
            weight={WEIGHT.thin}
            className={styles.unit}
          >
            {subtitle}
          </Typography>
        )}
      </div>
      <Typography
        data-test-id={TEST_IDS.statItemDescriptionTypography}
        as='div'
        variant='body'
        size={CAPTION_SIZE[layoutType]}
        weight={WEIGHT.thin}
        className={styles.description}
      >
        <RichText data-test-id={TEST_IDS.statItemRichText} content={description} />
      </Typography>
    </div>
  );
}
