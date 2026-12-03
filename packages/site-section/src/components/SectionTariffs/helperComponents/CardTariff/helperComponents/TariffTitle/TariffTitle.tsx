import { SkeletonText } from '@ds/skeleton';

import type { CardTariffProps } from '../../CardTariff';
import { TEST_IDS } from '../../constants';
import styles from '../../styles.module.scss';

export type TariffTitleProps = Pick<
  CardTariffProps,
  'title' | 'titleTag' | 'price' | 'oldPrice' | 'period' | 'description' | 'loading'
> & {
  /** Выводит область цены, в том числе до получения её значения. */
  showPrice?: boolean;
};

export function TariffTitle({
  title,
  titleTag: TitleTag,
  price,
  oldPrice,
  period,
  description,
  loading,
  showPrice = price !== undefined,
}: TariffTitleProps) {
  return (
    <div className={styles.header}>
      {showPrice ? (
        <div className={styles.priceWrapper}>
          <SkeletonText
            loading={loading}
            lines={1}
            variant='headline'
            size='s'
            className={styles.priceSkeleton}
            aria-hidden={loading || undefined}
            data-test-id={TEST_IDS.priceSkeleton}
          >
            <div className={styles.priceRow}>
              <span className={styles.price} data-test-id='card-tariff__price'>
                {price}
              </span>
              {oldPrice && <del className={styles.oldPrice}>{oldPrice}</del>}
            </div>
          </SkeletonText>
          {period && <div className={styles.period}>{period}</div>}
        </div>
      ) : (
        title && <TitleTag className={styles.title}>{title}</TitleTag>
      )}
      {description && <div className={styles.description}>{description}</div>}
    </div>
  );
}
