import { useAdaptiveLayout } from '@ds/adaptive';
import { Tag } from '@ds/tag';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode } from 'react';

import { ProductTariffResource } from '../../components';
import { PRODUCTS_TEST_IDS, TEST_IDS } from '../../constants';
import { ProductResourceScale } from './ProductResourceScale';
import styles from './styles.module.scss';

export type ProductStatsColumnProps = WithSupportProps<{
  /** Готовый текст цены или React-элемент. Например, «1 774,81 ₽»; компонент не форматирует значение. */
  price: ReactNode;
  /** Подпись после цены, например «В месяц с НДС». */
  period?: string;
  /** Уровень нагрузки, например «Средняя нагрузка». Показывается в нейтральном теге. */
  load?: string;
  /** Ресурсы с подписями и шкалами заполнения. Если список пуст, блок ресурсов не показывается. */
  resources?: ProductTariffResource[];
  /** Содержимое под ресурсами, например кнопка выбора тарифа или пояснение. */
  children?: ReactNode;
  /** CSS-класс карточки тарифа. */
  className?: string;
}>;

export function ProductStatsColumn({
  price,
  period,
  load,
  resources = [],
  children,
  className,
  ...rest
}: ProductStatsColumnProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <div
      className={cn(styles.card, className)}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? PRODUCTS_TEST_IDS.tariff}
    >
      <div className={styles.body} data-layout-type={layoutType}>
        <div className={styles.header}>
          <div className={styles.priceRow} data-layout-type={layoutType}>
            <div className={styles.price}>{price}</div>
            {period && <div className={styles.period}>{period}</div>}
          </div>
          {load && (
            <div className={styles.load}>
              <Tag data-test-id={TEST_IDS.productStatsColumnLoadTag} label={load} appearance='neutral' size='s' />
            </div>
          )}
        </div>
        {resources.length > 0 && (
          <div className={styles.resources} data-layout-type={layoutType} data-test-id={PRODUCTS_TEST_IDS.resources}>
            {resources.map((resource, index) => (
              <ProductResourceScale key={`${resource.label}-${index}`} {...resource} />
            ))}
          </div>
        )}
        {children != null && <div className={styles.extra}>{children}</div>}
      </div>
    </div>
  );
}
