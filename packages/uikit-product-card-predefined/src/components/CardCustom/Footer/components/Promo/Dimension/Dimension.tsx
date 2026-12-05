import { Size, useCardContext } from '@ds/card';
import { Typography, VARIANT } from '@ds/typography';

import { TEST_IDS } from '../../../../../../constants';
import { TYPOGRAPHY_SIZE_MAP } from './constants';
import styles from './styles.module.scss';

export type DimensionProps = {
  /** Единица измерения */
  dimension?: string;
  /** Текущее значение */
  currentValue: string;
  /** Старое значение */
  oldValue?: string;
  /** Размер */
  size?: Size;
};

export function Dimension({ dimension, currentValue, oldValue, size: sizeProp }: DimensionProps) {
  const { radius } = useCardContext();
  const size = TYPOGRAPHY_SIZE_MAP[sizeProp ?? radius];

  return (
    <div className={styles.wrapper}>
      {dimension && (
        <Typography
          data-test-id={TEST_IDS.dimensionTypography}
          as='span'
          variant={VARIANT.title}
          size={size}
          className={styles.dimension}
        >
          {dimension}
        </Typography>
      )}
      <div className={styles.valueContainer}>
        <Typography
          data-test-id={TEST_IDS.dimensionCurrentValueTypography}
          as='span'
          variant={VARIANT.title}
          size={size}
          className={styles.currentValue}
        >
          {currentValue}
        </Typography>

        {oldValue && (
          <Typography
            data-test-id={TEST_IDS.dimensionOldValueTypography}
            as='span'
            variant={VARIANT.body}
            size='s'
            className={styles.oldValue}
          >
            {oldValue}
          </Typography>
        )}
      </div>
    </div>
  );
}
